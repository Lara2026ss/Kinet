'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { EcosystemIcon } from '@/components/ui/EcosystemIcons';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('architecture');
  const [priority, setPriority] = useState('normal');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          category: department,
          priority,
          subject,
          message,
        }),
      });

      if (res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.ticketId) {
          setTicketId(data.ticketId);
        }
        setSubmitted(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 border-x border-border">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 mb-10 border-b border-border">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded border border-accent/30 bg-accent/10 font-mono text-xs uppercase text-accent mb-3">
              <EcosystemIcon name="enterprise" size={14} accentColor="#2563EB" />
              <span>ALVRYX · CANAL DIRECTO DE INGENIERÍA Y CONTACTO</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Contacto de Ingeniería &amp; Alianzas
            </h1>
            <p className="mt-2 text-xs sm:text-base text-text-secondary leading-relaxed">
              Usa este formulario para validar una consulta. La versión actual no almacena ni envía los datos a un destinatario.
            </p>
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-surface-base font-mono text-[11px] space-y-1 shrink-0">
            <div className="text-amber-300 font-bold">VALIDACIÓN TEMPORAL · SIN ENVÍO</div>
            <div className="text-text-tertiary">El servidor devuelve un folio temporal; no crea un ticket persistente.</div>
          </div>
        </div>

        {submitted ? (
          <div className="p-8 sm:p-10 rounded-2xl border border-emerald-500/30 bg-surface-base text-center max-w-2xl mx-auto space-y-4">
            <div className="w-12 h-12 mx-auto rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <EcosystemIcon name="check" size={24} color="#10B981" />
            </div>
            <div className="inline-block px-3 py-1 rounded bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs text-emerald-400">
              FORMULARIO VALIDADO · FOLIO TEMPORAL {ticketId}
            </div>
            <h2 className="font-display text-2xl font-bold text-text-primary">Formulario validado</h2>
            <p className="text-xs sm:text-sm text-text-secondary max-w-md mx-auto leading-relaxed">
              Los datos fueron validados, pero no se almacenaron ni se enviaron. No se enviará respuesta a <strong>{email}</strong>. No incluyas información sensible.
            </p>
            <div className="pt-4 flex flex-wrap justify-center gap-3">
              <Link
                href="/dashboard"
                className="py-2.5 px-5 rounded-lg bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
              >
                Ir al Dashboard
              </Link>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setSubject('');
                  setMessage('');
                }}
                className="py-2.5 px-5 rounded-lg border border-border bg-surface-elevated text-text-secondary hover:text-text-primary text-xs font-mono"
              >
                Enviar otra consulta
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl border border-border bg-surface-base">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-text-secondary uppercase mb-1.5">
                      Nombre o Entidad
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Tu nombre o empresa"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-text-secondary uppercase mb-1.5">
                      Correo electrónico
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ingenieria@empresa.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-department" className="block text-xs font-mono text-text-secondary uppercase mb-1.5">
                      Unidad Técnica de Destino
                    </label>
                    <select
                      id="contact-department"
                      name="department"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary focus:outline-none focus:border-accent"
                    >
                      <option value="architecture">Arquitectura y software</option>
                      <option value="security_crypto">Seguridad o corrección del sitio</option>
                      <option value="cloud_licensing">Publicación y distribución</option>
                      <option value="webgl_simulation">Cold-Gas Lab</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-priority" className="block text-xs font-mono text-text-secondary uppercase mb-1.5">
                      Nivel de urgencia indicado
                    </label>
                    <select
                      id="contact-priority"
                      name="priority"
                      value={priority}
                      onChange={(e) => setPriority(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary focus:outline-none focus:border-accent"
                    >
                      <option value="normal">Normal</option>
                      <option value="high">Alta</option>
                      <option value="critical">Urgente</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-mono text-text-secondary uppercase mb-1.5">
                    Asunto Técnico
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Consulta de arquitectura, licencia o integración"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-text-secondary uppercase mb-1.5">
                    Especificación o Mensaje Detallado
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe los requerimientos técnicos, versiones involucradas o el contexto de tu proyecto..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-surface-elevated text-xs text-text-primary focus:outline-none focus:border-accent resize-none font-sans"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-text-tertiary">
                    El formulario solo valida los campos y genera un folio temporal; no transmite ni guarda el mensaje.
                  </span>
                  <button
                    type="submit"
                    disabled={loading}
                    className="py-2.5 px-6 rounded-lg bg-text-primary text-background text-xs font-semibold hover:bg-accent hover:text-white transition-colors disabled:opacity-50"
                  >
                    {loading ? 'Validando campos…' : 'Validar formulario'}
                  </button>
                </div>
              </form>
            </div>

            {/* Estado del canal de contacto */}
            <div className="lg:col-span-4 space-y-4 text-xs font-sans">
              <div className="p-5 rounded-xl border border-border bg-surface-base">
                <div className="font-mono text-[10px] uppercase text-accent font-bold mb-2">Canal disponible</div>
                <div className="text-text-secondary leading-relaxed">El formulario solo realiza validación temporal. No hay correo receptor configurado en esta implementación.</div>
              </div>

              <div className="p-5 rounded-xl border border-border bg-surface-base">
                <div className="font-mono text-[10px] uppercase text-accent font-bold mb-2">Infraestructura Nube</div>
                <div className="font-mono text-sm text-text-primary font-semibold">Alvryx Works</div>
                <div className="text-text-tertiary text-[11px] mt-1">Servicio listado en Render; dominio y funciones no confirmados.</div>
              </div>

              <div className="p-5 rounded-xl border border-border bg-surface-base">
                <div className="font-mono text-[10px] uppercase text-accent font-bold mb-2">Seguridad &amp; CVEs</div>
                <div className="text-text-secondary leading-relaxed">
                  Para revisar las preguntas frecuentes y los límites actuales, consulta el{' '}
                  <Link href="/support" className="text-accent hover:underline font-medium">
                    Centro de Soporte Técnico →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
