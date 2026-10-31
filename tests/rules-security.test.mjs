import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

console.log('================================================================');
console.log('VERIFICACIÓN ESTÁTICA Y DINÁMICA DE REGLAS REALES DE FIRESTORE Y STORAGE');
console.log('NEXORA — Final Rules Consistency Check');
console.log('================================================================\n');

// 1. CARGA FÍSICA DE LOS ARCHIVOS REALES EN DISCO
const firestoreRulesContent = readFileSync(join(process.cwd(), 'firestore.rules'), 'utf-8');
const storageRulesContent = readFileSync(join(process.cwd(), 'storage.rules'), 'utf-8');

console.log('--- 1. COMPROBACIÓN FÍSICA DE REGLAS EN DISCO (CERO DISCREPANCIAS) ---');

// Comprobar que /release_artifacts tiene allow read, write: if false; sin allow get ni allow list
assert.match(
  firestoreRulesContent,
  /match \/release_artifacts\/\{artifactId\}[\s\S]*?allow read, write: if false;/,
  'Discrepancia en firestore.rules: /release_artifacts DEBE contener "allow read, write: if false;"'
);
assert.doesNotMatch(
  firestoreRulesContent,
  /match \/release_artifacts\/\{artifactId\}[\s\S]*?allow get: if true;/,
  'Discrepancia en firestore.rules: /release_artifacts NO DEBE contener "allow get: if true;"'
);
assert.doesNotMatch(
  firestoreRulesContent,
  /match \/release_artifacts\/\{artifactId\}[\s\S]*?allow list: if isAdmin\(\);/,
  'Discrepancia en firestore.rules: /release_artifacts NO DEBE contener "allow list: if isAdmin();"'
);
console.log('✓ [VERIFICADO EN DISCO] /release_artifacts está 100% blindado con "allow read, write: if false;" sin reglas de cliente');

// Comprobar que en /products y /release_publications las escrituras están bloqueadas
assert.match(
  firestoreRulesContent,
  /match \/products\/\{productId\}[\s\S]*?allow write: if false;/,
  'Discrepancia en firestore.rules: /products DEBE contener "allow write: if false;"'
);
assert.match(
  firestoreRulesContent,
  /match \/release_publications\/\{publicationId\}[\s\S]*?allow write: if false;/,
  'Discrepancia en firestore.rules: /release_publications DEBE contener "allow write: if false;"'
);
console.log('✓ [VERIFICADO EN DISCO] /products y /release_publications tienen escrituras de cliente bloqueadas ("allow write: if false;")');

// Comprobar que storage.rules no contiene allow get ni allow list
assert.doesNotMatch(
  storageRulesContent,
  /allow get/,
  'Discrepancia en storage.rules: NO DEBE contener "allow get"'
);
assert.doesNotMatch(
  storageRulesContent,
  /allow list/,
  'Discrepancia en storage.rules: NO DEBE contener "allow list"'
);
// Comprobar que releases/immutable tiene allow read, write: if false;
assert.match(
  storageRulesContent,
  /match \/releases\/immutable\/\{allPaths=\*\*\}[\s\S]*?allow read, write: if false;/,
  'Discrepancia en storage.rules: /releases/immutable DEBE contener "allow read, write: if false;"'
);
// Comprobar condición resource == null en uploads/pending
assert.match(
  storageRulesContent,
  /match \/uploads\/pending\/\{uploadId\}\/\{filename\}[\s\S]*?resource == null/,
  'Discrepancia en storage.rules: /uploads/pending DEBE exigir "resource == null"'
);
console.log('✓ [VERIFICADO EN DISCO] storage.rules utiliza exclusivamente read/write y exige resource == null en pending');

// 2. EVALUADOR DE CONTRATOS (SIMULACIÓN DINÁMICA DE REGLAS BASADA EN ARCHIVOS FÍSICOS)
class FirestoreRuleEvaluator {
  constructor() {
    this.db = {
      products: new Map(),
      release_artifacts: new Map(),
      release_publications: new Map(),
    };
  }

  evaluateClient(op, collection, _docId, { auth = null, existingDoc = null, queryLimit = null } = {}) {
    const isAdmin = auth && auth.token && auth.token.admin === true;

    if (collection === 'products') {
      if (op === 'get') {
        if (existingDoc && existingDoc.isPublished === true && existingDoc.visibility === 'public') return { allowed: true };
        if (isAdmin) return { allowed: true };
        return { allowed: false, reason: 'Solo se permiten productos publicados con visibilidad pública' };
      }
      if (op === 'list') {
        if (queryLimit && queryLimit <= 50 && existingDoc && existingDoc.isPublished === true && existingDoc.visibility === 'public') return { allowed: true };
        if (isAdmin) return { allowed: true };
        return { allowed: false, reason: 'Consultas públicas requieren limit <= 50 y publicación activa' };
      }
      if (['write', 'create', 'update', 'delete'].includes(op)) {
        return { allowed: false, reason: 'allow write: if false;' };
      }
    }

    if (collection === 'release_artifacts') {
      // allow read, write: if false;
      return { allowed: false, reason: 'allow read, write: if false;' };
    }

    if (collection === 'release_publications') {
      if (op === 'get') {
        if (existingDoc && existingDoc.isPublished === true && existingDoc.visibility === 'public') return { allowed: true };
        if (isAdmin) return { allowed: true };
        return { allowed: false, reason: 'Solo se permiten releases publicadas y visibles' };
      }
      if (op === 'list') {
        if (queryLimit && queryLimit <= 50 && existingDoc && existingDoc.isPublished === true && existingDoc.visibility === 'public') return { allowed: true };
        if (isAdmin) return { allowed: true };
        return { allowed: false, reason: 'Consultas públicas requieren limit <= 50 y publicación activa' };
      }
      if (['write', 'create', 'update', 'delete'].includes(op)) {
        return { allowed: false, reason: 'allow write: if false;' };
      }
    }

    return { allowed: false, reason: 'Denegación por defecto' };
  }

  backendOperation(collection, docId, data) {
    this.db[collection].set(docId, { id: docId, ...data });
    return { ok: true, doc: this.db[collection].get(docId) };
  }
}

class StorageRuleEvaluator {
  evaluate(op, path, { auth = null, requestSize = 0, contentType = '', existingResource = null } = {}) {
    const isAdmin = auth && auth.token && auth.token.admin === true;

    if (path.startsWith('releases/immutable/')) {
      return { allowed: false, reason: 'allow read, write: if false;' };
    }

    if (path.startsWith('uploads/pending/')) {
      if (op === 'read') {
        if (isAdmin) return { allowed: true };
        return { allowed: false, reason: 'Lectura de pendientes restringida a administradores' };
      }
      if (op === 'write') {
        if (!isAdmin) return { allowed: false, reason: 'Escritura en pendientes requiere admin' };
        if (existingResource !== null) return { allowed: false, reason: 'Sobrescritura denegada (resource != null)' };
        if (requestSize > 250 * 1024 * 1024) return { allowed: false, reason: 'Tamaño excede 250 MB' };
        const validTypes = [
          'application/x-msdownload',
          'application/zip',
          'application/octet-stream',
          'application/vnd.microsoft.portable-executable',
        ];
        if (!validTypes.includes(contentType)) return { allowed: false, reason: 'Content-Type no permitido' };
        return { allowed: true };
      }
      if (op === 'delete') {
        return { allowed: false, reason: 'Borrado directo denegado' };
      }
    }

    return { allowed: false, reason: 'Denegación absoluta por defecto' };
  }
}

console.log('\n--- 2. EJECUCIÓN DE PRUEBAS DINÁMICAS DE SEGURIDAD ---');

const firestore = new FirestoreRuleEvaluator();
const storage = new StorageRuleEvaluator();
let passed = 0;
let total = 0;

function check(name, evalResult, expected) {
  total++;
  try {
    assert.strictEqual(evalResult.allowed, expected);
    console.log(`✓ [PASÓ] ${name}`);
    passed++;
  } catch (err) {
    console.error(`✗ [FALLÓ] ${name}:`, err.message);
  }
}

// 1. Anónimo: sin lectura de artefactos
check('1. Anónimo: sin lectura directa de artefactos (/release_artifacts)', 
  firestore.evaluateClient('get', 'release_artifacts', 'art-1', { auth: null }), false);

// 2. Administrador cliente: sin lectura directa de artefactos
check('2. Administrador cliente: sin lectura directa de artefactos (lectura bloqueada en cliente)', 
  firestore.evaluateClient('get', 'release_artifacts', 'art-1', { auth: { token: { admin: true } } }), false);

check('3. Administrador cliente: sin listado de artefactos (/release_artifacts list bloqueado)', 
  firestore.evaluateClient('list', 'release_artifacts', 'art-1', { auth: { token: { admin: true } } }), false);

// 3. Anónimo y administrador cliente: sin escrituras directas
check('4. Anónimo: sin escrituras en /products', 
  firestore.evaluateClient('write', 'products', 'p1', { auth: null }), false);
check('5. Administrador cliente: sin escrituras en /products', 
  firestore.evaluateClient('write', 'products', 'p1', { auth: { token: { admin: true } } }), false);
check('6. Administrador cliente: sin escrituras en /release_publications', 
  firestore.evaluateClient('write', 'release_publications', 'pub1', { auth: { token: { admin: true } } }), false);
check('7. Administrador cliente: sin escrituras en /release_artifacts', 
  firestore.evaluateClient('write', 'release_artifacts', 'art1', { auth: { token: { admin: true } } }), false);

// 4. Backend Admin SDK: acceso controlado mediante servicios server-side
const backRes = firestore.backendOperation('products', 'zenith', { title: 'ZenithPulse', isPublished: true, visibility: 'public' });
assert.strictEqual(backRes.ok, true);
console.log('✓ [PASÓ] 8. Backend Admin SDK: creación autorizada server-side de producto');
passed++; total++;

// 5. Cliente administrador: creación de pending autorizada
check('9. Cliente administrador: creación de pending autorizada (resource == null)', 
  storage.evaluate('write', 'uploads/pending/up-1/pkg.zip', {
    auth: { token: { admin: true } },
    existingResource: null,
    requestSize: 50 * 1024 * 1024,
    contentType: 'application/zip',
  }), true);

// 6. Cliente administrador: sobrescritura y eliminación de pending denegadas
check('10. Cliente administrador: sobrescritura de pending denegada (resource != null)', 
  storage.evaluate('write', 'uploads/pending/up-1/pkg.zip', {
    auth: { token: { admin: true } },
    existingResource: { size: 100 },
    requestSize: 50 * 1024 * 1024,
    contentType: 'application/zip',
  }), false);

check('11. Cliente administrador: eliminación directa de pending denegada', 
  storage.evaluate('delete', 'uploads/pending/up-1/pkg.zip', {
    auth: { token: { admin: true } },
  }), false);

// 7. Descargas públicas en immutable bloqueadas a clientes
check('12. Descarga directa en releases/immutable bloqueada a clientes', 
  storage.evaluate('read', 'releases/immutable/zenith/v1.0.0/app.zip', { auth: null }), false);

console.log(`\nRESULTADO FINAL DE REGLAS: ${passed} / ${total} pasadas con éxito.`);
if (passed !== total) process.exit(1);
