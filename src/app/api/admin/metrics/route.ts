import { NextResponse } from 'next/server';
import { getCurrentSession, getAllUsersAdmin } from '@/lib/server/auth';
import { PRODUCTS_CATALOG, PROJECTS_CATALOG } from '@/data/ecosystemData';

export async function GET() {
  const current = await getCurrentSession();

  // Verificación estricta de rol de administrador en el servidor
  if (!current || current.user.role !== 'admin') {
    return NextResponse.json(
      {
        ok: false,
        error: 'FORBIDDEN_ADMIN_ACCESS_REQUIRED',
        message: 'Acceso restringido a operadores con rol de Administrador de Alvryx Systems.',
      },
      { status: 403 }
    );
  }

  const users = getAllUsersAdmin();

  return NextResponse.json({
    ok: true,
    metrics: {
      totalRegisteredUsers: users.length,
      activeProducts: PRODUCTS_CATALOG.length,
      activeProjects: PROJECTS_CATALOG.length,
      serverUptimeSec: process.uptime(),
      nodeVersion: process.version,
      memoryUsageMb: Math.round(process.memoryUsage().rss / 1024 / 1024),
      environment: process.env.NODE_ENV || 'production',
      clusterNode: 'node-alvryx-primary-01',
    },
    users: users.map((u) => ({
      id: u.id,
      email: u.email,
      name: u.name,
      role: u.role,
      createdAt: u.createdAt,
      keysCount: u.apiKeys.length,
    })),
  });
}
