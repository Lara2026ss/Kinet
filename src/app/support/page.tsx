'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';
import {
  Send,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  AlertCircle,
  Terminal,
  BookOpen,
  ArrowRight,
  Wrench,
} from 'lucide-react';

interface TicketReceipt {
  id: string;
  createdAt: string;
  category: string;
  subject: string;
}

export default function SupportPage() {
  const { addToast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState('bug_vulnerability');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<TicketReceipt | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const knownIssues = [
    {
      product: 'ZenithPulse',
      status: 'No verificado',
      resolution:
        'Este repositorio no contiene código fuente ni paquete de distribución de ZenithPulse. No podemos confirmar sus requisitos, versión ni modo de instalación.',
    },
    {
      product: 'Cold-Gas Lab · ZIP 1.0.0',
      status: 'Paquete presente en el repositorio',
      resolution:
        'El ZIP disponible contiene el build web y fuentes. Confirma compatibilidad con tu navegador antes de usarlo; este sitio no certifica el resultado de la simulación.',
    },
  ];

  const faqs = [
    {
      question: '¿Qué comprueba la herramienta SHA-256?',
      answer:
        'Calcula el hash del archivo que selecciones en tu navegador y lo compara con el valor calculado para el ZIP de este repositorio. No es una firma digital ni certifica quién publicó el archivo.',
    },
    {
      question: '¿Hay paquetes públicos de todos los productos?',
      answer:
        'No. El único archivo de producto que encontramos en este repositorio es cold-gas-lab.zip. Los datos de ZenithPulse y MCP Suite requieren confirmación de sus fuentes de distribución.',
    },
    {
      question: '¿El formulario de soporte envía mi reporte?',
      answer:
        'No. Actualmente solo valida los campos y genera un folio temporal; no almacena ni envía el mensaje. No incluyas información confidencial en el formulario.',
    },
    {
      question: '¿El inicio de sesión usa Firebase?',
      answer:
        'No. Aunque el proyecto Firebase tiene Authentication habilitada, los handlers del sitio usan actualmente almacenamiento temporal en memoria. Las cuentas y sesiones no son persistentes y no se verificó el flujo en producción.',
    },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          category,
          subject,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        const firstIssue = data.issues?.[0]?.message || 'Verifica los campos del formulario.';
        setErrorMsg(firstIssue);
        addToast({
          type: 'error',
          title: 'Error de validación',
          description: firstIssue,
        });
        return;
      }

      setReceipt(data.ticket);
      addToast({
        type: 'success',
        title: `Folio temporal ${data.ticket.id}`,
        description: 'Se validaron los campos. El reporte no se guardó ni se envió.',
      });
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setErrorMsg('No se pudo conectar con el endpoint de validación /api/support.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
        <div className="max-w-3xl space-y-4 pb-12 border-b border-border">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span>CENTRO DE SOPORTE TÉCNICO Y RESOLUCIÓN DE PROBLEMAS</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
            Asistencia por Producto, Diagnóstico y Reportes
          </h1>
          <p className="text-base text-text-secondary leading-relaxed">
            Estado de recursos, guía de verificación SHA-256 y límites actuales del formulario de contacto.
          </p>
        </div>

        {/* Help by Product Grid */}
        <section className="py-10 border-b border-border space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-text-primary">
              Soporte y Documentación por Producto
            </h2>
            <Link href="/docs" className="font-mono text-xs text-accent hover:underline inline-flex items-center gap-1">
              <span>Ver todos los manuales</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCTS_CATALOG.map((prod) => (
              <div
                key={prod.id}
                className="p-5 rounded-xl surface-depth-dark border border-border flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-accent font-bold">v{prod.version}</span>
                    <span className="text-text-tertiary">{prod.status}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-text-primary">
                    {prod.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed line-clamp-2">
                    {prod.tagline}
                  </p>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between font-mono text-xs">
                  <Link
                    href={`/docs/${prod.docSlug}`}
                    className="inline-flex items-center gap-1 text-text-primary hover:text-accent transition-colors"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-accent" />
                    <span>Guía Técnica</span>
                  </Link>
                  <Link
                    href={`/products/${prod.slug}`}
                    className="text-text-tertiary hover:text-text-primary transition-colors"
                  >
                    Ficha →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12">
          {/* Left 7 Cols: Validated Support Ticket Form */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-6 sm:p-10 rounded-xl surface-depth-dark border border-border">
              <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
                <h2 className="font-display text-2xl font-bold text-text-primary">
                  Validar datos de un reporte
                </h2>
                <span className="font-mono text-xs text-amber-300">NO SE ENVÍA</span>
              </div>

              {receipt ? (
                <div className="p-6 rounded-xl bg-background border border-emerald-500/40 space-y-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <div>
                      <div className="font-mono text-xs text-emerald-400 uppercase">
                        DATOS VALIDADOS · REPORTE NO ALMACENADO NI ENVIADO
                      </div>
                      <h3 className="font-display text-xl font-bold text-text-primary">
                        Identificador: {receipt.id}
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-surface border border-border font-mono text-xs space-y-1.5 text-text-secondary">
                    <div>
                      ASUNTO: <strong className="text-text-primary">{receipt.subject}</strong>
                    </div>
                    <div>
                      CATEGORÍA: <strong className="text-emerald-400">{receipt.category}</strong>
                    </div>
                    <div>TIMESTAMP: {receipt.createdAt}</div>
                  </div>

                  <Button variant="secondary" onClick={() => setReceipt(null)}>
                    Enviar Otra Consulta Técnica
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {errorMsg && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/40 text-xs font-mono text-red-300 flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input
                      label="Tu Nombre"
                      placeholder="Ej. Mauricio..."
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    <Input
                      label="Correo Electrónico"
                      type="email"
                      placeholder="contacto@dominio.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="support-category"
                      className="block text-xs font-medium text-text-secondary"
                    >
                      Categoría de la Consulta
                    </label>
                    <select
                      id="support-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border text-sm text-text-primary focus:outline-none focus:border-border-bright"
                    >
                      <option value="bug_vulnerability">
                        Reporte de Error o Vulnerabilidad
                      </option>
                      <option value="sha256_verification">
                        Verificación Criptográfica SHA-256 / Descargas
                      </option>
                      <option value="product_architecture">
                        Arquitectura de Producto (ZenithPulse / Cold-Gas / Works / Pretext)
                      </option>
                      <option value="general_inquiry">
                        Consulta General al Creador (ALVRYX)
                      </option>
                    </select>
                  </div>

                  <Input
                    label="Asunto Técnico"
                    placeholder="Ej. Observación sobre espectrograma FFT en ZenithPulse..."
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />

                  <div className="space-y-1.5">
                    <label
                      htmlFor="support-message"
                      className="block text-xs font-medium text-text-secondary"
                    >
                      Detalle Técnico del Mensaje
                    </label>
                    <textarea
                      id="support-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe los pasos para reproducir, el entorno operativo o la consulta técnica (mínimo 10 caracteres)..."
                      required
                      className="w-full px-3.5 py-2.5 rounded-md bg-background border border-border text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:border-border-bright"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    isLoading={isSubmitting}
                    className="w-full"
                    rightIcon={<Send className="w-4 h-4" />}
                  >
                    Enviar Ticket Técnico
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Right 5 Cols: Known Issues, Editorial Ivory FAQ Accordion & Security SLA */}
          <div className="lg:col-span-5 space-y-6">
            {/* Known Issues & Status */}
            <div className="p-6 rounded-xl surface-depth-dark border border-border space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs text-accent font-bold uppercase tracking-wider border-b border-border pb-3">
                <Wrench className="w-4 h-4" />
                <span>PROBLEMAS CONOCIDOS Y ESTADO DE PAQUETES</span>
              </div>
              <div className="space-y-3">
                {knownIssues.map((item) => (
                  <div
                    key={item.product}
                    className="p-3.5 rounded-lg bg-background border border-border space-y-1.5"
                  >
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-text-primary font-bold">{item.product}</span>
                      <span className="text-amber-400 text-[11px]">{item.status}</span>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {item.resolution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-xl bg-surface-ivory text-ink-primary border border-border-stone space-y-4 shadow-editorial-light">
              <div className="font-mono text-xs uppercase tracking-wider text-[#1D4ED8] font-bold border-b border-border-stone pb-3">
                PREGUNTAS FRECUENTES DE INGENIERÍA
              </div>

              <div className="divide-y divide-border-stone">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="py-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between text-left gap-3 text-sm font-semibold text-ink-primary hover:text-[#1D4ED8] transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#1D4ED8] shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="mt-2.5 text-xs text-ink-secondary leading-relaxed">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 rounded-xl surface-depth-dark border border-border space-y-3">
              <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>DIVULGACIÓN RESPONSABLE DE SEGURIDAD</span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                El formulario solo valida los datos y devuelve un folio temporal. No hay almacenamiento ni envío a un equipo de soporte conectado. No incluyas datos sensibles.
              </p>
              <div className="pt-2 flex items-center gap-2 font-mono text-[11px] text-text-tertiary">
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>POST /api/support · VALIDACIÓN TEMPORAL</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
