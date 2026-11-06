'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PRODUCTS_CATALOG } from '@/data/ecosystemData';
import { Tabs } from '@/components/ui/Tabs';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';
import {
  Download,
  ShieldCheck,
  Lock,
  Copy,
  Check,
  Terminal,
  FileCheck2,
  Upload,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';

export default function DownloadsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [inputHash, setInputHash] = useState<string>('');
  const [selectedRefSlug, setSelectedRefSlug] = useState<string>('cold-gas-lab');
  const [computedFileName, setComputedFileName] = useState<string>('');
  const [isHashingFile, setIsHashingFile] = useState<boolean>(false);
  const { addToast } = useToast();

  const binaryArtifacts = PRODUCTS_CATALOG.filter((p) => Boolean(p.sha256));
  const cloudServices = PRODUCTS_CATALOG.filter((p) => !p.sha256 && Boolean(p.externalUrl));

  const filteredArtifacts = binaryArtifacts.filter((p) => {
    if (selectedPlatform === 'all') return true;
    if (selectedPlatform === 'win') return p.category === 'Desktop';
    if (selectedPlatform === 'web') return p.category === 'Web & Simulation';
    return true;
  });

  const referenceProduct =
    binaryArtifacts.find((p) => p.slug === selectedRefSlug) || binaryArtifacts[0];

  const normalizedInput = inputHash.trim().toUpperCase();
  const normalizedTarget = (referenceProduct?.sha256 || '').trim().toUpperCase();
  const hasComparison = normalizedInput.length > 0;
  const isHashMatch = hasComparison && normalizedInput === normalizedTarget;

  const handleCopy = (id: string, hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopiedId(id);
    addToast({
      type: 'success',
      title: 'Hash SHA-256 copiado',
      description: `${hash.slice(0, 24)}... copiado al portapapeles.`,
    });
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSimulateOfficialCheck = () => {
    if (!referenceProduct?.sha256) return;
    setComputedFileName(`${referenceProduct.slug}-v${referenceProduct.version} (Simulación Oficial)`);
    setInputHash(referenceProduct.sha256);
    addToast({
      type: 'info',
      title: 'Checksum cargado en el verificador',
      description: `Comparando firma FIPS 180-4 de ${referenceProduct.title}.`,
    });
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsHashingFile(true);
    setComputedFileName(`${file.name} (${(file.size / 1024).toFixed(1)} KB)`);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('')
        .toUpperCase();
      setInputHash(hashHex);

      const matchedProd = binaryArtifacts.find(
        (p) => p.sha256?.toUpperCase() === hashHex
      );
      if (matchedProd) {
        setSelectedRefSlug(matchedProd.slug);
      }
    } catch {
      addToast({
        type: 'error',
        title: 'Error al calcular SHA-256',
        description: 'No se pudo procesar el archivo local con Web Crypto API.',
      });
    } finally {
      setIsHashingFile(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-text-primary">
      <Navbar />

      <main id="main-content" className="flex-1">
        {/* SECTION 1 (OBSIDIAN): ARTIFACT DISTRIBUTION LEDGER */}
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 border-x border-border">
          <div className="max-w-3xl space-y-4 pb-10 border-b border-border">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-text-secondary">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>DOWNLOADS · CENTRO DE DISTRIBUCIÓN Y VERIFICACIÓN</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-text-primary">
              Descargas con Integridad Criptográfica Certificada
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              Centro oficial de distribución y verificación de binarios de <strong className="text-text-primary">ALVRYX</strong>. Cada paquete publica su versión, arquitectura, requisitos, fecha, notas de versión y suma SHA-256 oficial.
            </p>
          </div>

          <div className="py-8 flex flex-wrap items-center justify-between gap-4 border-b border-border">
            <Tabs
              tabs={[
                { id: 'all', label: 'Todos los Artefactos Binarios', badge: binaryArtifacts.length },
                { id: 'win', label: 'Windows x64 (PE / WinUI 3)', badge: 1 },
                { id: 'web', label: 'Paquetes Web Portables (ZIP)', badge: 1 },
              ]}
              activeId={selectedPlatform}
              onChange={setSelectedPlatform}
            />
            <a
              href="#verifier"
              className="font-mono text-xs text-domain-coldgas hover:underline transition-colors"
            >
              Ir al Verificador Local SHA-256 ↓
            </a>
          </div>

          <div className="space-y-6 py-10">
            {filteredArtifacts.map((item) => {
              const domainColor = item.slug === 'zenithpulse' ? '#E58E3C' : '#38BDF8';
              return (
                <div
                  key={item.id}
                  className="p-6 sm:p-9 rounded-xl border border-border surface-depth-dark grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-8 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-display text-2xl font-bold text-text-primary">
                        {item.title}
                      </h2>
                      <Badge variant={item.downloadAvailable ? 'emerald' : 'amber'}>
                        {item.downloadAvailable ? 'Descarga Directa' : 'Beta Resguardada'}
                      </Badge>
                      <span
                        className="px-2 py-0.5 rounded bg-background border border-border font-mono text-xs"
                        style={{ color: domainColor }}
                      >
                        v{item.version}
                      </span>
                    </div>

                    <p className="text-sm text-text-secondary leading-relaxed max-w-2xl">
                      {item.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono text-text-tertiary pt-1">
                      <div className="p-3 rounded-lg bg-background/70 border border-border">
                        <span className="block text-[10px] uppercase text-text-tertiary">PLATAFORMA &amp; ARQUITECTURA</span>
                        <strong className="text-text-primary mt-0.5 block">{item.architecture}</strong>
                      </div>
                      <div className="p-3 rounded-lg bg-background/70 border border-border">
                        <span className="block text-[10px] uppercase text-text-tertiary">TAMAÑO &amp; FECHA DE PUBLICACIÓN</span>
                        <strong className="text-text-primary mt-0.5 block">
                          {item.sizeFormatted} · {item.releaseDate}
                        </strong>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-lg bg-background/70 border border-border space-y-1.5">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-text-tertiary block">
                        REQUISITOS &amp; NOTAS DE VERSIÓN (v{item.version})
                      </span>
                      <ul className="space-y-1 text-xs text-text-secondary">
                        {item.requirements.slice(0, 2).map((req, idx) => (
                          <li key={idx}>· {req}</li>
                        ))}
                      </ul>
                    </div>

                    {item.sha256 && (
                      <div className="p-4 rounded-lg bg-background border border-border space-y-2">
                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono text-[11px] uppercase tracking-wider flex items-center gap-1.5 font-semibold"
                            style={{ color: domainColor }}
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            <span>SHA-256 CHECKSUM OFICIAL</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.sha256!)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-surface border border-border hover:border-border-bright text-xs font-mono text-text-primary transition-colors"
                          >
                            {copiedId === item.id ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-400" />
                                <span className="text-emerald-400">Copiado</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-text-tertiary" />
                                <span>Copiar Suma</span>
                              </>
                            )}
                          </button>
                        </div>
                        <code className="block font-mono text-xs text-text-secondary break-all select-all">
                          {item.sha256}
                        </code>
                      </div>
                    )}

                    {!item.downloadAvailable && item.downloadStateNotice && (
                      <div className="p-3.5 rounded-lg bg-amber-500/5 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-200/90">
                        <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                        <span>{item.downloadStateNotice}</span>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end justify-center w-full">
                    {item.downloadAvailable ? (
                      <a href={`/api/download/${item.slug}`} className="w-full sm:w-auto lg:w-full">
                        <Button
                          variant="primary"
                          size="lg"
                          className="w-full justify-center"
                          leftIcon={<Download className="w-4 h-4" />}
                        >
                          Descargar Paquete ({item.sizeFormatted})
                        </Button>
                      </a>
                    ) : (
                      <Button
                        variant="secondary"
                        size="lg"
                        disabled
                        className="w-full justify-center"
                        leftIcon={<Lock className="w-4 h-4 text-amber-400" />}
                      >
                        Descarga Resguardada
                      </Button>
                    )}

                    <Link href={`/products/${item.slug}`} className="w-full sm:w-auto lg:w-full">
                      <Button variant="outline" size="md" className="w-full justify-center">
                        Ver Dossier Técnico
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {cloudServices.length > 0 && (
            <div className="p-6 rounded-xl bg-surface border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                  <span>SERVICIO EN NUBE ACTIVO (NO REQUIERE DESCARGA BINARIA)</span>
                </div>
                <h3 className="font-display text-xl font-bold text-text-primary">
                  {cloudServices[0].title} — {cloudServices[0].tagline}
                </h3>
                <p className="text-xs text-text-secondary">
                  Este sistema se ejecuta directamente sobre infraestructura Render Cloud con monitoreo 24/7.
                </p>
              </div>
              <a
                href={cloudServices[0].externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                <Button variant="secondary" rightIcon={<ExternalLink className="w-4 h-4 text-emerald-400" />}>
                  Abrir Instancia Cloud
                </Button>
              </a>
            </div>
          )}
        </div>

        {/* SECTION 2 (ARCHITECTURAL IVORY #F4F1EA): LOCAL WEB CRYPTO SHA-256 VERIFIER STATION */}
        <section
          id="verifier"
          className="w-full bg-surface-ivory text-ink-primary border-t border-border-stone"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 border-x border-border-stone space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-border-stone">
              <div className="space-y-2 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-ink-primary text-surface-ivory font-mono text-xs uppercase tracking-[0.15em]">
                  <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>ESTACIÓN DE AUDITORÍA LOCAL · WEB CRYPTO API (FIPS 180-4)</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink-primary tracking-tight">
                  Verificador Criptográfico SHA-256 en Navegador
                </h2>
                <p className="text-sm text-ink-secondary">
                  Selecciona un archivo descargado en tu equipo (el cálculo ocurre 100% en tu navegador sin subir bytes a ningún servidor) o pega un hash para compararlo contra el manifiesto oficial.
                </p>
              </div>

              <Button
                variant="dark"
                size="sm"
                onClick={handleSimulateOfficialCheck}
                leftIcon={<ShieldCheck className="w-3.5 h-3.5 text-accent" />}
              >
                Probar con Checksum Oficial
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left 7 Cols: File Drop & Hash Comparison */}
              <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-surface-alabaster border border-border-stone space-y-6 shadow-editorial-light">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="ref-artifact-select"
                      className="block font-mono text-xs text-ink-secondary uppercase font-semibold"
                    >
                      1. Artefacto Oficial de Referencia
                    </label>
                    <select
                      id="ref-artifact-select"
                      value={selectedRefSlug}
                      onChange={(e) => setSelectedRefSlug(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md bg-surface-ivory border border-border-stone font-mono text-xs text-ink-primary focus:outline-none focus:border-ink-primary"
                    >
                      {binaryArtifacts.map((b) => (
                        <option key={b.slug} value={b.slug}>
                          {b.title} (v{b.version})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block font-mono text-xs text-ink-secondary uppercase font-semibold">
                      2. Calcular desde Archivo Local
                    </span>
                    <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-ink-primary text-surface-ivory hover:bg-ink-secondary font-mono text-xs cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5 text-accent" />
                      <span>
                        {isHashingFile ? 'Calculando SHA-256...' : 'Seleccionar Archivo Local'}
                      </span>
                      <input
                        type="file"
                        onChange={handleFileSelect}
                        className="sr-only"
                        aria-label="Seleccionar archivo local para calcular SHA-256"
                      />
                    </label>
                  </div>
                </div>

                {computedFileName && (
                  <div className="px-3.5 py-2 rounded bg-surface-stone font-mono text-xs text-ink-primary">
                    Archivo analizado: <strong>{computedFileName}</strong>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="sha256-input"
                    className="block font-mono text-xs text-ink-secondary uppercase font-semibold"
                  >
                    3. Suma SHA-256 Calculada o Introducida Manualmente
                  </label>
                  <input
                    id="sha256-input"
                    type="text"
                    value={inputHash}
                    onChange={(e) => setInputHash(e.target.value)}
                    placeholder="Pega aquí los 64 caracteres hexadecimales SHA-256 o sube un archivo..."
                    className="w-full px-3.5 py-2.5 rounded-md bg-surface-ivory border border-border-stone font-mono text-xs text-ink-primary placeholder:text-ink-tertiary focus:outline-none focus:border-ink-primary"
                  />
                </div>

                <div className="p-4 rounded-lg bg-surface-ivory border border-border-stone font-mono text-xs space-y-1.5">
                  <div className="text-ink-tertiary">
                    HASH OFICIAL ESPERADO ({referenceProduct?.title}):
                  </div>
                  <div className="text-ink-primary break-all font-semibold">
                    {referenceProduct?.sha256}
                  </div>
                </div>

                {hasComparison && (
                  <div
                    role="status"
                    className={`p-4 rounded-lg border flex items-start gap-3 font-mono text-xs ${
                      isHashMatch
                        ? 'bg-emerald-950 text-emerald-200 border-emerald-600'
                        : 'bg-red-950 text-red-200 border-red-600'
                    }`}
                  >
                    {isHashMatch ? (
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong className="block uppercase">
                        {isHashMatch
                          ? 'VERIFICACIÓN EXITOSA: FIRMA SHA-256 IDÉNTICA AL MANIFIESTO OFICIAL'
                          : 'DISCREPANCIA DETECTADA: EL HASH NO COINCIDE CON EL ARTEFACTO SELECCIONADO'}
                      </strong>
                      <span className="opacity-90 mt-1 block">
                        {isHashMatch
                          ? 'El paquete binario conserva su integridad criptográfica bit a bit.'
                          : 'Comprueba que has seleccionado el producto correcto o vuelve a descargar el paquete.'}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right 5 Cols: PowerShell & Terminal Reference */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-[#090B0F] text-[#F4F2ED] border border-[#090B0F] flex flex-col justify-between space-y-6 shadow-architectural">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-wider">
                    <Terminal className="w-4 h-4" />
                    <span>VERIFICACIÓN EN TERMINAL NATIVA</span>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    También puedes auditar cualquier paquete directamente desde Windows PowerShell o sistemas UNIX sin depender del navegador:
                  </p>

                  <div className="space-y-2">
                    <div className="font-mono text-[10px] text-text-tertiary uppercase">
                      WINDOWS POWERSHELL
                    </div>
                    <pre className="p-3 rounded bg-background border border-border font-mono text-[11px] text-emerald-400 overflow-x-auto">
                      <code>Get-FileHash .\cold-gas-lab-v1.2.0.zip -Algorithm SHA256</code>
                    </pre>
                  </div>

                  <div className="space-y-2">
                    <div className="font-mono text-[10px] text-text-tertiary uppercase">
                      LINUX / MACOS
                    </div>
                    <pre className="p-3 rounded bg-background border border-border font-mono text-[11px] text-domain-coldgas overflow-x-auto">
                      <code>shasum -a 256 cold-gas-lab-v1.2.0.zip</code>
                    </pre>
                  </div>
                </div>

                <Link
                  href="/docs/verificacion-sha256"
                  className="inline-flex items-center justify-between pt-4 border-t border-border font-mono text-xs text-text-secondary hover:text-text-primary"
                >
                  <span>Leer Protocolo Completo FIPS 180-4</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
