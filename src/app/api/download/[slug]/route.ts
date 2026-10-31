import { NextRequest, NextResponse } from 'next/server';
import fs from 'node:fs';
import path from 'node:path';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;

  if (slug === 'cold-gas-lab') {
    const candidates = [
      path.resolve(process.cwd(), 'public', 'downloads', 'cold-gas-lab.zip'),
      path.resolve('public', 'downloads', 'cold-gas-lab.zip'),
      path.resolve('..', 'COLD-GAS-LAB.zip'),
      path.resolve('COLD-GAS-LAB.zip'),
    ];
    const zipPath = candidates.find((p) => fs.existsSync(p));
    if (zipPath) {
      const stat = fs.statSync(zipPath);
      const stream = fs.createReadStream(zipPath);

      // Convert Node readable stream to Web ReadableStream
      const webStream = new ReadableStream({
        start(controller) {
          stream.on('data', (chunk) => controller.enqueue(chunk));
          stream.on('end', () => controller.close());
          stream.on('error', (err) => controller.error(err));
        },
      });

      return new NextResponse(webStream, {
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': 'attachment; filename="cold-gas-lab-v1.2.0.zip"',
          'Content-Length': stat.size.toString(),
          'X-SHA256-Checksum': '4DCF87E1B1D1D2C9794ACF1C67936E7B0EB2DF01DF5322FBF3B59D0EDF8EA5AE',
          'Cache-Control': 'no-store',
        },
      });
    }
  }

  if (slug === 'zenithpulse') {
    return NextResponse.json(
      {
        error: 'DOWNLOAD_RESTRICTED_BETA',
        message:
          'La descarga de ZenithPulse está restringida mientras se encuentra en compilación interna de depuración (Debug). Se publicará oficialmente una vez compilado el paquete Release self-contained.',
      },
      { status: 403 }
    );
  }

  return NextResponse.json(
    {
      error: 'PRODUCT_NOT_FOUND',
      message: `No se encontró un artefacto descargable para el producto: ${slug}`,
    },
    { status: 404 }
  );
}
