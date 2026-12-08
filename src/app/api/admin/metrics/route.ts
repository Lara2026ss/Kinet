import { NextResponse } from 'next/server';
import { getCurrentSession, getAllUsersAdmin } from '@/lib/server/auth';
import { PRODUCTS_CATALOG, PROJECTS_CATALOG } from '@/data/ecosystemData';

export async function GET() {
  const current = await getCurrentSession();
  if (!current || current.user.role !== 'admin') {
    return NextResponse.json({ ok: false, error: 'FORBIDDEN_ADMIN_ACCESS_REQUIRED', message: 'Se requiere una sesión con rol de administrador.' }, { status: 403 });
  }

  return NextResponse.json({
    ok: true,
    metrics: {
      registeredUsersInProcess: getAllUsersAdmin().length,
      catalogProducts: PRODUCTS_CATALOG.length,
      catalogProjects: PROJECTS_CATALOG.length,
      processUptimeSeconds: process.uptime(),
      nodeVersion: process.version,
      rssMemoryMiB: Math.round(process.memoryUsage().rss / 1024 / 1024),
      environment: process.env.NODE_ENV || 'unknown',
    },
  }, { headers: { 'Cache-Control': 'no-store' } });
}
