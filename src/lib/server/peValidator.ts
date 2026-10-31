import { Readable, PassThrough } from 'node:stream';

export interface PEValidationResult {
  valid: boolean;
  machineType?: 'AMD64' | 'ARM64' | 'I386' | 'UNKNOWN';
  error?: string;
}

/**
 * Inspecciona un stream ejecutable de Windows de forma NO DESTRUCTIVA.
 * Retorna el resultado de la inspección y un nuevo Readable clonado/bifurcado
 * que contiene el 100% de los datos originales intactos para el pipeline de subida y hash.
 */
export async function inspectExecutableStreamNonDestructive(
  sourceStream: Readable,
  requireX64: boolean = true
): Promise<{ result: PEValidationResult; stream: Readable }> {
  const HEADER_PEEK_SIZE = 4096; // 4 KB para leer DOS Header, DOS Stub y PE/COFF Header
  const chunks: Buffer[] = [];
  let bytesRead = 0;

  // Creamos un PassThrough para bifurcar sin destruir el stream original
  const passThrough = new PassThrough();

  return new Promise((resolve, reject) => {
    let peekFinished = false;
    let peekBuffer: Buffer = Buffer.alloc(0);

    const onData = (chunk: Buffer) => {
      passThrough.write(chunk);
      if (!peekFinished) {
        chunks.push(chunk);
        bytesRead += chunk.length;
        if (bytesRead >= HEADER_PEEK_SIZE) {
          peekFinished = true;
          peekBuffer = Buffer.concat(chunks);
        }
      }
    };

    const onEnd = () => {
      passThrough.end();
      if (!peekFinished) {
        peekBuffer = Buffer.concat(chunks);
      }
      const validation = validatePEHeaderBuffer(peekBuffer, requireX64);
      resolve({ result: validation, stream: passThrough });
    };

    const onError = (err: Error) => {
      passThrough.destroy(err);
      reject(err);
    };

    sourceStream.on('data', onData);
    sourceStream.on('end', onEnd);
    sourceStream.on('error', onError);
  });
}

/**
 * Valida minuciosamente un buffer de cabecera PE sin suposiciones ni tolerancias inseguras.
 */
export function validatePEHeaderBuffer(buffer: Buffer, requireX64: boolean = true): PEValidationResult {
  // 1. Archivo demasiado pequeño para contener cabeceras mínimas DOS + PE (mínimo 64 bytes DOS + 24 bytes PE = 88 bytes)
  if (buffer.length < 88) {
    return { valid: false, error: 'Archivo demasiado pequeño para contener cabeceras ejecutables de Windows (longitud < 88 bytes)' };
  }

  // 2. Comprobar firma DOS MZ ('4D 5A')
  if (buffer[0] !== 0x4D || buffer[1] !== 0x5A) {
    return { valid: false, error: 'Firma DOS inválida: no comienza con la cabecera MZ (0x4D 0x5A)' };
  }

  // 3. Obtener el offset del PE Header desde e_lfanew en el offset 0x3C (Little Endian DWORD)
  const peOffset = buffer.readUInt32LE(0x3C);

  // Validar límites de seguridad para peOffset (evitar offsets negativos o fuera del buffer inspeccionado)
  if (peOffset < 0x40 || peOffset > 0x10000000) {
    return { valid: false, error: `Offset de cabecera PE inválido o fuera de rango de seguridad: 0x${peOffset.toString(16)}` };
  }

  // Verificar que el buffer contenga al menos la firma PE (4 bytes) + cabecera COFF (20 bytes) = 24 bytes
  if (buffer.length < peOffset + 24) {
    return { valid: false, error: `Cabecera PE truncada: se requiere leer hasta el byte ${peOffset + 24}, pero solo hay ${buffer.length} bytes` };
  }

  // 4. Comprobar la firma PE: 'PE\0\0' (0x50 0x45 0x00 0x00)
  const peSignature = buffer.toString('ascii', peOffset, peOffset + 4);
  if (peSignature !== 'PE\0\0') {
    return { valid: false, error: `Firma PE corrupta o ausente en el offset 0x${peOffset.toString(16)} (se esperaba 'PE\\0\\0', se encontró '${peSignature}')` };
  }

  // 5. Leer MachineType en el offset peOffset + 4 (WORD de 2 bytes Little Endian en COFF File Header)
  const machineType = buffer.readUInt16LE(peOffset + 4);

  // Mapeo exhaustivo de arquitecturas estándar de Windows PE
  let detectedArch: 'AMD64' | 'ARM64' | 'I386' | 'UNKNOWN' = 'UNKNOWN';
  if (machineType === 0x8664) {
    detectedArch = 'AMD64'; // IMAGE_FILE_MACHINE_AMD64 (x64)
  } else if (machineType === 0xAA64) {
    detectedArch = 'ARM64'; // IMAGE_FILE_MACHINE_ARM64
  } else if (machineType === 0x014C) {
    detectedArch = 'I386';  // IMAGE_FILE_MACHINE_I386 (x86 32-bit)
  }

  if (requireX64 && detectedArch !== 'AMD64') {
    return {
      valid: false,
      machineType: detectedArch,
      error: `Arquitectura incompatible: se detectó 0x${machineType.toString(16)} (${detectedArch}), pero se exige x64 (IMAGE_FILE_MACHINE_AMD64: 0x8664)`,
    };
  }

  return {
    valid: true,
    machineType: detectedArch,
  };
}
