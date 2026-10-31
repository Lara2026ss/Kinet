import { Readable } from 'node:stream';
import { validatePEHeaderBuffer, inspectExecutableStreamNonDestructive } from '../src/lib/server/peValidator.ts';
import assert from 'node:assert';

console.log('--- INICIANDO SUITE DE PRUEBAS DE SEGURIDAD PE & STREAMS (BLOQUEADOR 4) ---');

// Función auxiliar para construir buffers PE de prueba con precisión binaria
function createMockPEBuffer(options = {}) {
  const {
    dosMagic = [0x4D, 0x5A], // 'MZ'
    peOffset = 0x80,
    peSig = 'PE\0\0',
    machine = 0x8664, // AMD64
    totalSize = 512,
  } = options;

  const buf = Buffer.alloc(totalSize);

  // 1. DOS Header
  buf[0] = dosMagic[0];
  buf[1] = dosMagic[1];

  // 2. e_lfanew en 0x3C
  if (peOffset !== null) {
    buf.writeUInt32LE(peOffset, 0x3C);
  }

  // 3. PE Signature
  if (peSig && peOffset !== null && peOffset + 4 <= totalSize) {
    buf.write(peSig, peOffset, 'ascii');
  }

  // 4. COFF MachineType en peOffset + 4
  if (machine && peOffset !== null && peOffset + 6 <= totalSize) {
    buf.writeUInt16LE(machine, peOffset + 4);
  }

  return buf;
}

async function runTests() {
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

  async function testAsync(name, fn) {
    total++;
    try {
      await fn();
      console.log(`✓ [PASÓ] ${name}`);
      passed++;
    } catch (err) {
      console.error(`✗ [FALLÓ] ${name}:`, err.message);
    }
  }

  // Test 1: Archivo válido Windows x64
  test('1. Validar ejecutable Windows x64 (AMD64 0x8664) legítimo', () => {
    const validBuf = createMockPEBuffer();
    const res = validatePEHeaderBuffer(validBuf, true);
    assert.strictEqual(res.valid, true);
    assert.strictEqual(res.machineType, 'AMD64');
  });

  // Test 2: Archivo truncado
  test('2. Rechazar archivo truncado menor a 88 bytes', () => {
    const truncatedBuf = Buffer.alloc(60);
    truncatedBuf[0] = 0x4D; truncatedBuf[1] = 0x5A;
    const res = validatePEHeaderBuffer(truncatedBuf, true);
    assert.strictEqual(res.valid, false);
    assert.match(res.error, /demasiado pequeño/);
  });

  // Test 3: Firma DOS corrupta
  test('3. Rechazar archivo sin firma MZ válida', () => {
    const invalidDos = createMockPEBuffer({ dosMagic: [0x58, 0x58] }); // 'XX'
    const res = validatePEHeaderBuffer(invalidDos, true);
    assert.strictEqual(res.valid, false);
    assert.match(res.error, /Firma DOS inválida/);
  });

  // Test 4: Offset PE corrupto / fuera de rango
  test('4. Rechazar offset PE fuera de límites de seguridad (peOffset < 0x40)', () => {
    const invalidOffset = createMockPEBuffer({ peOffset: 0x20 });
    const res = validatePEHeaderBuffer(invalidOffset, true);
    assert.strictEqual(res.valid, false);
    assert.match(res.error, /Offset de cabecera PE inválido/);
  });

  // Test 5: Arquitectura incompatible (x86 32-bit cuando se exige x64)
  test('5. Rechazar ejecutable x86 32-bit (0x014C) cuando requireX64 es true', () => {
    const x86Buf = createMockPEBuffer({ machine: 0x014C });
    const res = validatePEHeaderBuffer(x86Buf, true);
    assert.strictEqual(res.valid, false);
    assert.strictEqual(res.machineType, 'I386');
    assert.match(res.error, /Arquitectura incompatible/);
  });

  // Test 6: Verificación de stream no destructivo
  await testAsync('6. Comprobar que inspectExecutableStreamNonDestructive no destruye ni consume el stream', async () => {
    const originalContent = createMockPEBuffer({ totalSize: 2048 });
    // Agregar bytes de prueba al final para verificar paridad exacta
    originalContent.write('DATOS_DE_PRUEBA_FINALES_DE_STREAM', 1000);

    const sourceStream = Readable.from(originalContent);
    const { result, stream: clonedStream } = await inspectExecutableStreamNonDestructive(sourceStream, true);

    assert.strictEqual(result.valid, true);
    assert.strictEqual(result.machineType, 'AMD64');

    // Leer el stream clonado y verificar que coincide byte por byte
    const consumedChunks = [];
    for await (const chunk of clonedStream) {
      consumedChunks.push(chunk);
    }
    const finalBuffer = Buffer.concat(consumedChunks);

    assert.strictEqual(finalBuffer.length, originalContent.length);
    assert.deepStrictEqual(finalBuffer, originalContent);
  });

  console.log(`\nRESULTADO DE PRUEBAS PE & STREAMS: ${passed} / ${total} pasadas con éxito.`);
  if (passed !== total) process.exit(1);
}

runTests();
