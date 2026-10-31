import { getStorage } from 'firebase-admin/storage';
import { getFirestore } from 'firebase-admin/firestore';

export interface SignedDownloadRequest {
  productId: string;
  publicationId: string;
}

export interface SignedDownloadResponse {
  ok: boolean;
  signedUrl?: string;
  expiresAt?: string;
  error?: string;
  statusCode: number;
}

/**
 * Genera una URL firmada V4 de corta duración (15 minutos) para descargar
 * un artefacto de software legítimo y publicado.
 * 
 * Regla de Oro de Seguridad:
 * Ningún cliente puede solicitar una URL firmada de un artefacto que no esté
 * formalmente activo en /release_publications con isPublished === true y visibility === 'public'.
 */
export async function generateSecureReleaseDownloadUrl(
  req: SignedDownloadRequest
): Promise<SignedDownloadResponse> {
  const db = getFirestore();
  const pubRef = db.collection('release_publications').doc(req.publicationId);
  const pubDoc = await pubRef.get();

  if (!pubDoc.exists) {
    return { ok: false, error: 'La publicación de release solicitada no existe', statusCode: 404 };
  }

  const pubData = pubDoc.data()!;

  // 1. Verificación estricta de publicación y visibilidad
  if (!pubData.isPublished || pubData.visibility !== 'public' || pubData.productId !== req.productId) {
    return { ok: false, error: 'La release no está disponible para descarga pública o ha sido retirada', statusCode: 403 };
  }

  // 2. Obtener los metadatos inmutables del artefacto
  const artifactRef = db.collection('release_artifacts').doc(pubData.artifactId);
  const artifactDoc = await artifactRef.get();

  if (!artifactDoc.exists) {
    return { ok: false, error: 'Artefacto inmutable asociado no encontrado en la base de datos', statusCode: 500 };
  }

  const artifactData = artifactDoc.data()!;
  const storagePath = artifactData.storagePath; // e.g. 'releases/immutable/zenithpulse/v1.0.0/ZenithPulse-v1.0.0-win64.zip'

  // 3. Generar URL firmada GCS V4 de 15 minutos mediante Firebase Admin SDK
  try {
    const bucket = getStorage().bucket();
    const file = bucket.file(storagePath);

    const [exists] = await file.exists();
    if (!exists) {
      return { ok: false, error: 'El archivo binario no existe en el almacenamiento seguro de la nube', statusCode: 404 };
    }

    const expiresEpoch = Date.now() + 15 * 60 * 1000; // 15 minutos de vigencia
    const [signedUrl] = await file.getSignedUrl({
      version: 'v4',
      action: 'read',
      expires: expiresEpoch,
      responseDisposition: `attachment; filename="${storagePath.split('/').pop()}"`,
    });

    return {
      ok: true,
      signedUrl,
      expiresAt: new Date(expiresEpoch).toISOString(),
      statusCode: 200,
    };
  } catch (err: any) {
    return {
      ok: false,
      error: `Error interno al firmar la URL de descarga: ${err?.message || 'Firma fallida'}`,
      statusCode: 500,
    };
  }
}
