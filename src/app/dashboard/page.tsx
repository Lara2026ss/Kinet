'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/components/auth/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ArrowUpRight, LogOut } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading, logout } = useAuth();

  async function signOut() {
    await logout();
    router.push('/login');
  }

  if (loading) return <div className="site-shell"><Navbar /><main className="account-page"><p>Cargando estado de sesión…</p></main><Footer /></div>;
  if (!user) return <div className="site-shell"><Navbar /><main className="account-page"><span className="section-index">CUENTA · ACCESO</span><h1>Tu espacio<br /><em>de cuenta.</em></h1><p>El flujo de acceso de este sitio usa estado temporal en memoria y no guarda cuentas o sesiones de forma persistente.</p><div className="account-actions"><Link className="product-primary-action" href="/login">Iniciar sesión <ArrowUpRight size={15} /></Link><Link className="product-secondary-action" href="/register">Crear cuenta temporal</Link></div><Link className="text-link" href="/products">Explorar productos <ArrowUpRight size={15} /></Link></main><Footer /></div>;

  return <div className="site-shell"><Navbar /><main className="account-page">
    <span className="section-index">ALVRYX / ESPACIO DE CUENTA</span><h1>Hola,<br /><em>{user.name || user.email.split('@')[0]}.</em></h1>
    <p>Esta sesión depende del proceso del servidor y puede perderse al reiniciar o cambiar de instancia. No almacenes información importante ni reutilices una contraseña.</p>
    <dl className="account-facts"><div><dt>Correo</dt><dd>{user.email}</dd></div><div><dt>Rol de aplicación</dt><dd>{user.role}</dd></div><div><dt>Persistencia</dt><dd>No persistente</dd></div><div><dt>Firebase Auth</dt><dd>No conectado</dd></div></dl>
    <div className="account-actions"><Link className="product-secondary-action" href="/products">Ver catálogo <ArrowUpRight size={15} /></Link><Link className="product-secondary-action" href="/account">Estado de cuenta</Link><button className="product-secondary-action" type="button" onClick={signOut}><LogOut size={15} /> Cerrar sesión</button></div>
  </main><Footer /></div>;
}
