import { NextResponse } from 'next/server';
import { z } from 'zod';
import { randomUUID } from 'node:crypto';

const SupportTicketSchema = z.object({
  name: z.string().trim().min(2, 'El nombre debe contener al menos 2 caracteres').max(80),
  email: z.string().trim().email('Dirección de correo electrónico inválida').max(120),
  category: z.enum([
    'bug_vulnerability',
    'sha256_verification',
    'product_architecture',
    'general_inquiry',
    'architecture',
    'security_crypto',
    'cloud_licensing',
    'webgl_simulation',
  ]),
  priority: z.enum(['normal', 'high', 'critical']).optional(),
  subject: z.string().trim().min(4, 'El asunto debe contener al menos 4 caracteres').max(140),
  message: z.string().trim().min(10, 'El mensaje debe detallar la consulta (mín. 10 caracteres)').max(4000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = SupportTicketSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: 'VALIDATION_FAILED',
          issues: parsed.error.issues.map((i) => ({
            field: i.path.join('.'),
            message: i.message,
          })),
        },
        { status: 400 }
      );
    }

    const ticketId = `ALV-${randomUUID().slice(0, 8).toUpperCase()}`;
    const createdAt = new Date().toISOString();

    return NextResponse.json(
      {
        ok: true,
        ticketId,
        ticket: {
          id: ticketId,
          createdAt,
          category: parsed.data.category,
          subject: parsed.data.subject,
          status: 'VALIDATED_NOT_STORED_OR_SENT',
        },
      },
      {
        status: 201,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: 'INVALID_JSON_PAYLOAD',
      },
      { status: 400 }
    );
  }
}
