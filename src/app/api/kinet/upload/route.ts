import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { attachKinetUidCookie, getKinetUserId } from '@/lib/server/kinetSession';
import { UPLOADS_DIR } from '@/lib/server/kinetStore';

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

const ALLOWED_EXT_BY_MIME: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/gif': 'gif',
  'application/pdf': 'pdf',
  'application/json': 'json',
  'text/csv': 'csv',
  'text/plain': 'txt',
};

export async function POST(req: Request) {
  const { uid, isNew } = await getKinetUserId();
  try {
    const form = await req.formData();
    const file = form.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json(
        { ok: false, error: 'No se recibió ningún archivo.' },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'El archivo debe pesar entre 1 byte y 4 MB.' },
        { status: 400 }
      );
    }

    const mime = file.type || 'application/octet-stream';
    const ext = ALLOWED_EXT_BY_MIME[mime];
    if (!ext) {
      return NextResponse.json(
        { ok: false, error: 'Formato no permitido. Usa PNG, JPG, WEBP, GIF, PDF, JSON, CSV o TXT.' },
        { status: 400 }
      );
    }

    if (!fs.existsSync(UPLOADS_DIR)) {
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    }

    const safeName = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}.${ext}`;
    const dest = path.join(UPLOADS_DIR, safeName);
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(dest, buffer);

    const res = NextResponse.json({
      ok: true,
      id: `att-${crypto.randomBytes(4).toString('hex')}`,
      url: `/api/kinet/media/${safeName}`,
      name: file.name.slice(0, 120),
      sizeKb: Math.max(1, Math.round(file.size / 1024)),
      mime,
    });
    if (isNew) attachKinetUidCookie(res, uid);
    return res;
  } catch {
    return NextResponse.json(
      { ok: false, error: 'No se pudo procesar la subida del archivo.' },
      { status: 500 }
    );
  }
}
