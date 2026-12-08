'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useAuth } from '@/components/auth/AuthContext';
import { ArrowUpRight } from 'lucide-react';

type ProcessStatus = { registeredUsersInProcess: number; catalogProducts: number; catalogProjects: number; processUptimeSeconds: number; nodeVersion: string; rssMemoryMiB: number; environment: string };

export default function AdminPage() {
  const { user, loading } = useAuth();
  const [status, setStatus] = useState<ProcessStatus | null>(null);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!user || user.role !== 'admin') return;
    setFetching(true);
    fetch('/api/admin/metrics', { cache: 'no-store' }).then(async (res) => {
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.message || 'No fue posible leer el estado del proceso.');
      setStatus(data.metrics);
    }).catch((err: unknown) => setError(err instanceof Error ? err.message : 'No fue posible leer el estado.')).finally(() => setFetching(false));
  }, [user]);

  return <div className="site-shell"><Navbar /><main className="account-page">
    {loading ? <p>Comprobando sesión…</p> : !user || user.role !== 'admin' ? <><span className="section-index">ALVRYX / ADMINISTRACIÓN</span><h1>Acceso<br /><em>restringido.</em></h1><p>El endpoint exige una sesión con rol de administrador. El sistema de autenticación actual es temporal y no está conectado a Firebase.</p><Link className="product-secondary-action" href="/login">Ir al inicio de sesión <ArrowUpRight size={15} /></Link></> : <>
      <span className="section-index">ALVRYX / ESTADO DEL PROCESO</span><h1>Lectura<br /><em>del servidor.</em></h1><p>Valores de la instancia que respondió a esta petición. No representan una vista de clúster ni un servicio de monitoreo persistente.</p>
      {fetching && <p>Consultando endpoint protegido…</p>}{error && <p role="alert">{error}</p>}
      {status && <dl className="account-facts"><div><dt>Usuarios en memoria de esta instancia</dt><dd>{status.registeredUsersInProcess}</dd></div><div><dt>Registros en catálogo</dt><dd>{status.catalogProducts} productos · {status.catalogProjects} proyectos</dd></div><div><dt>Tiempo activo del proceso</dt><dd>{Math.round(status.processUptimeSeconds)} s</dd></div><div><dt>Runtime</dt><dd>Node {status.nodeVersion} · {status.environment}</dd></div><div><dt>Memoria RSS</dt><dd>{status.rssMemoryMiB} MiB</dd></div></dl>}
      <p>Las cuentas y sesiones se almacenan en memoria del proceso; estos datos se reinician con el proceso y no son un registro de auditoría.</p>
    </>}
  </main><Footer /></div>;
}
