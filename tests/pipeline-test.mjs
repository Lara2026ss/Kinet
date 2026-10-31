import assert from 'node:assert';

console.log('--- INICIANDO TEST DEL PIPELINE DE ARTEFACTOS, PUBLICACIONES Y DESCARGA FIRMADA (BLOQUEADORES 2 Y 3) ---');

class MockFirestore {
  constructor() {
    this.collections = {
      release_artifacts: new Map(),
      release_publications: new Map(),
      products: new Map(),
    };
  }

  // Simulación del bloqueo estricto de clientes en /release_artifacts
  clientCreateArtifact(_artifactId, _data) {
    throw new Error('PERMISSION_DENIED: Clientes no pueden crear ni modificar release_artifacts');
  }

  // Creación autorizada exclusiva del backend mediante Admin SDK
  adminCreateArtifact(artifactId, data) {
    this.collections.release_artifacts.set(artifactId, { ...data, id: artifactId });
    return true;
  }

  adminCreatePublication(publicationId, data) {
    this.collections.release_publications.set(publicationId, { ...data, id: publicationId });
    return true;
  }

  adminWithdrawPublication(publicationId, reason = 'Vulnerabilidad crítica mitigada') {
    const pub = this.collections.release_publications.get(publicationId);
    if (!pub) throw new Error('Publicación no encontrada');
    pub.isPublished = false;
    pub.visibility = 'private';
    pub.withdrawnAt = new Date().toISOString();
    pub.withdrawalReason = reason;
    return true;
  }

  getPublication(publicationId) {
    return this.collections.release_publications.get(publicationId) || null;
  }

  getArtifact(artifactId) {
    return this.collections.release_artifacts.get(artifactId) || null;
  }
}

// Simulación del generador de URLs firmadas GCS V4
function mockGenerateSignedDownloadUrl(db, { productId, publicationId }) {
  const pub = db.getPublication(publicationId);
  if (!pub) {
    return { ok: false, error: 'Publicación no encontrada', statusCode: 404 };
  }

  // Comprobar publicación y visibilidad pública activa
  if (!pub.isPublished || pub.visibility !== 'public' || pub.productId !== productId) {
    return { 
      ok: false, 
      error: 'La release no está disponible para descarga pública o ha sido retirada', 
      statusCode: 403 
    };
  }

  const artifact = db.getArtifact(pub.artifactId);
  if (!artifact) {
    return { ok: false, error: 'Artefacto inmutable asociado no encontrado', statusCode: 500 };
  }

  const expiresEpoch = Date.now() + 15 * 60 * 1000; // 15 minutos
  const mockSignedUrl = `https://storage.googleapis.com/alero-company-works.firebasestorage.app/${artifact.storagePath}?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Date=20261030T194000Z&X-Goog-Expires=900&X-Goog-Signed=mockSignatureHash`;

  return {
    ok: true,
    signedUrl: mockSignedUrl,
    expiresEpoch,
    expiresAt: new Date(expiresEpoch).toISOString(),
    sha256: artifact.sha256,
    statusCode: 200,
  };
}

// Validador de consumo de URL firmada emitida (comportamiento de Google Cloud Storage)
function mockValidateEmittedSignedUrl(signedUrl, requestTimestamp, expiresEpoch) {
  // Comprueba si la ventana de expiración criptográfica (900 s) ya caducó
  if (requestTimestamp > expiresEpoch) {
    return { ok: false, statusCode: 400, error: 'Request has expired (X-Goog-Expires window passed)' };
  }
  return { ok: true, statusCode: 200, message: 'URL firmada válida y vigente en GCS' };
}

async function runPipelineTests() {
  const db = new MockFirestore();
  let passed = 0;
  let total = 0;

  function test(name, fn) {
    total++;
    try {
      fn();
      console.log(`✓ [PASÓ] ${name}`);
      passed++;
    } catch (err) {
      console.error(`✗ [FALLÓ] ${name}:`, err.message);
    }
  }

  // Prueba 1: Bloqueo de cliente en /release_artifacts
  test('1. Bloqueo de cliente al intentar crear un artefacto en /release_artifacts', () => {
    assert.throws(
      () => db.clientCreateArtifact('fake-art-id', { sha256: 'FAKE_HASH' }),
      /PERMISSION_DENIED/
    );
  });

  // Prueba 2: Backend crea artefacto inmutable legítimo
  test('2. Backend crea artefacto inmutable legítimo tras validación de hash', () => {
    const success = db.adminCreateArtifact('art-zenith-001', {
      productId: 'zenithpulse',
      version: '1.0.0-beta.1',
      storagePath: 'releases/immutable/zenithpulse/v1.0.0-beta.1/ZenithPulse-win64.zip',
      sha256: '1A6298867FEBA14CE661EEF0C05BBC669757590F85E85B519B7EE8DF33BE9ADA',
      fileSizeBytes: 522752,
      architecture: 'x64',
    });
    assert.strictEqual(success, true);
    assert.strictEqual(db.getArtifact('art-zenith-001').sha256, '1A6298867FEBA14CE661EEF0C05BBC669757590F85E85B519B7EE8DF33BE9ADA');
  });

  // Prueba 3: Publicación en canal beta
  test('3. Backend crea publicación en canal beta con visibilidad pública', () => {
    const success = db.adminCreatePublication('pub-zenith-001', {
      artifactId: 'art-zenith-001',
      productId: 'zenithpulse',
      channel: 'beta',
      isPublished: true,
      visibility: 'public',
      releaseNotesMarkdown: 'Versión preliminar para Windows 10/11 x64',
    });
    assert.strictEqual(success, true);
  });

  // Variable para almacenar la URL emitida previamente
  let previouslyEmittedUrl = null;
  let urlExpiryEpoch = 0;

  // Prueba 4: Generación de URL firmada GCS V4 (15 minutos)
  test('4. Consumidor solicita descarga y recibe URL firmada GCS V4 con vigencia de 15 min', () => {
    const res = mockGenerateSignedDownloadUrl(db, { productId: 'zenithpulse', publicationId: 'pub-zenith-001' });
    assert.strictEqual(res.ok, true);
    assert.strictEqual(res.statusCode, 200);
    assert.match(res.signedUrl, /X-Goog-Algorithm=GOOG4-RSA-SHA256/);
    assert.strictEqual(res.sha256, '1A6298867FEBA14CE661EEF0C05BBC669757590F85E85B519B7EE8DF33BE9ADA');
    previouslyEmittedUrl = res.signedUrl;
    urlExpiryEpoch = res.expiresEpoch;
  });

  // Prueba 5: Retirada de release en backend
  test('5. Retirada de release en backend preserva el artefacto histórico inmutable', () => {
    db.adminWithdrawPublication('pub-zenith-001', 'Retirada de evaluación programada');
    const artifact = db.getArtifact('art-zenith-001');
    assert.notStrictEqual(artifact, null);
    const pub = db.getPublication('pub-zenith-001');
    assert.strictEqual(pub.isPublished, false);
    assert.strictEqual(pub.visibility, 'private');
    assert.notStrictEqual(pub.withdrawnAt, null);
  });

  // Prueba 6: Retirada bloquea INMEDIATAMENTE la emisión de NUEVAS URLs firmadas
  test('6. Retirada bloquea inmediatamente la emisión de NUEVAS URLs firmadas (HTTP 403)', () => {
    const res = mockGenerateSignedDownloadUrl(db, { productId: 'zenithpulse', publicationId: 'pub-zenith-001' });
    assert.strictEqual(res.ok, false);
    assert.strictEqual(res.statusCode, 403);
    assert.match(res.error, /retirada/);
  });

  // Prueba 7: La URL previamente emitida sigue siendo válida en GCS dentro de su ventana de 15 min
  test('7. Documentación/Verificación GCS: URL previamente emitida sigue siendo válida durante su ventana activa de 15 min', () => {
    const nowWithinWindow = urlExpiryEpoch - 5 * 60 * 1000; // 5 minutos antes de expirar
    const gcsResult = mockValidateEmittedSignedUrl(previouslyEmittedUrl, nowWithinWindow, urlExpiryEpoch);
    assert.strictEqual(gcsResult.ok, true);
    assert.strictEqual(gcsResult.statusCode, 200);
  });

  // Prueba 8: La URL previamente emitida expira tras superar los 15 minutos (900s)
  test('8. URL previamente emitida caduca automáticamente tras transcurrir los 15 minutos en GCS', () => {
    const nowAfterWindow = urlExpiryEpoch + 1000; // 1 segundo después de expirar
    const gcsResult = mockValidateEmittedSignedUrl(previouslyEmittedUrl, nowAfterWindow, urlExpiryEpoch);
    assert.strictEqual(gcsResult.ok, false);
    assert.strictEqual(gcsResult.statusCode, 400);
    assert.match(gcsResult.error, /expired/);
  });

  console.log(`\nRESULTADO DEL PIPELINE DE DESCARGAS Y FIRMA: ${passed} / ${total} pasadas con éxito.`);
  if (passed !== total) process.exit(1);
}

runPipelineTests();
