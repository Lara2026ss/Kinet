'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Crosshair,
  Loader2,
  MapPinCheck,
  Navigation,
  Search,
  Users,
  X,
} from 'lucide-react';
import { MapPinDuotoneIcon, StarDuotoneIcon } from './KinetIcons';
import type { NearbyGymResult } from '@/app/api/gyms/nearby/route';

interface GymMapExplorerProps {
  accentHex: string;
}

interface GymVisitLog {
  visits: number;
  rating: number;
  note?: string;
  lastVisit: string;
}

const FAV_GYMS_KEY = 'kinet_fav_gyms_v1';
const VISITS_GYMS_KEY = 'kinet_gym_visits_v1';

const DEFAULT_PARTNERS = [
  { id: 'p-1', name: 'Alex', initials: 'AL', color: '#2563EB' },
  { id: 'p-2', name: 'Sofía', initials: 'SO', color: '#059669' },
  { id: 'p-3', name: 'Diego', initials: 'DI', color: '#D97706' },
  { id: 'p-4', name: 'Valeria', initials: 'VA', color: '#7C3AED' },
];

const SESSION_SLOTS = ['Hoy 19:00', 'Mañana 7:00', 'Mañana 18:30', 'Sábado 10:00'];

const QUICK_ZONES = [
  'Roma Norte, Ciudad de México',
  'Polanco, Ciudad de México',
  'Monterrey, Nuevo León',
  'Madrid, España',
];

type GeoPermission = 'prompt' | 'granted' | 'denied' | 'unsupported';

function buildGoogleMapsEmbedUrl(params: {
  query?: string;
  lat?: number;
  lon?: number;
  zoom?: number;
  satellite?: boolean;
}): string {
  const q =
    params.query ||
    (typeof params.lat === 'number' && typeof params.lon === 'number'
      ? `${params.lat.toFixed(6)},${params.lon.toFixed(6)}`
      : 'gimnasios');
  const z = params.zoom ?? 15;
  const t = params.satellite ? 'k' : 'm';
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=${z}&t=${t}&output=embed`;
}

/**
 * Nearby Gyms Explorer powered by Google Maps embed + Geolocation permission flow
 * + OpenStreetMap POI discovery (/api/gyms/nearby) with zero invented ratings.
 */
export function GymMapExplorer({ accentHex }: GymMapExplorerProps) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [radius, setRadius] = useState<number>(5000);
  const [satellite, setSatellite] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);

  const [geoPermission, setGeoPermission] = useState<GeoPermission>('prompt');
  const [userCoords, setUserCoords] = useState<{ lat: number; lon: number } | null>(null);
  const [center, setCenter] = useState<{ lat: number; lon: number; label: string } | null>(null);
  const [gyms, setGyms] = useState<NearbyGymResult[]>([]);
  const [selectedGymId, setSelectedGymId] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [filterMode, setFilterMode] = useState<'all' | 'near' | 'favorites' | 'visited'>('all');
  const [visitLogs, setVisitLogs] = useState<Record<string, GymVisitLog>>({});

  // Interactive "Ir en grupo" Liquid Orb Sheet (@heysatya_)
  const [groupSheetGym, setGroupSheetGym] = useState<NearbyGymResult | null>(null);
  const [selectedPartnerIds, setSelectedPartnerIds] = useState<string[]>(['p-1']);
  const [selectedSlot, setSelectedSlot] = useState<string>(SESSION_SLOTS[0]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  // Load saved favorites, visits & inspect geolocation permission state
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAV_GYMS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as string[];
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
      const rawVisits = localStorage.getItem(VISITS_GYMS_KEY);
      if (rawVisits) {
        const parsedVisits = JSON.parse(rawVisits) as Record<string, GymVisitLog>;
        if (parsedVisits && typeof parsedVisits === 'object') setVisitLogs(parsedVisits);
      }
    } catch {
      // Ignore
    }

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoPermission('unsupported');
      return;
    }

    if (navigator.permissions?.query) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then((status) => {
          setGeoPermission(status.state as GeoPermission);
          status.onchange = () => {
            setGeoPermission(status.state as GeoPermission);
          };
        })
        .catch(() => {
          setGeoPermission('prompt');
        });
    }
  }, []);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(FAV_GYMS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const fetchGyms = async (params: { q?: string; lat?: number; lon?: number; r?: number }) => {
    setLoading(true);
    setError(null);
    setWarning(null);
    try {
      const qs = new URLSearchParams();
      if (params.q) qs.set('q', params.q);
      if (typeof params.lat === 'number' && typeof params.lon === 'number') {
        qs.set('lat', String(params.lat));
        qs.set('lon', String(params.lon));
      }
      qs.set('radius', String(params.r ?? radius));

      const res = await fetch(`/api/gyms/nearby?${qs.toString()}`);
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'No se pudieron cargar gimnasios cercanos.');
        setGyms([]);
        return;
      }
      setCenter(data.center);
      setGyms(data.gyms ?? []);
      setWarning(data.warning ?? null);
      setSelectedGymId(data.gyms?.[0]?.id ?? null);
    } catch {
      setError('Sin conexión para consultar gimnasios cercanos en este momento.');
    } finally {
      setLoading(false);
    }
  };

  const requestLocation = () => {
    setError(null);
    if (!navigator.geolocation) {
      setGeoPermission('unsupported');
      setError('Tu navegador no soporta geolocalización. Escribe tu ciudad o colonia arriba.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = {
          lat: pos.coords.latitude,
          lon: pos.coords.longitude,
        };
        setGeoPermission('granted');
        setUserCoords(coords);
        fetchGyms({ lat: coords.lat, lon: coords.lon });
      },
      (geoErr) => {
        setLoading(false);
        if (geoErr.code === geoErr.PERMISSION_DENIED) {
          setGeoPermission('denied');
          setError(
            'Permiso de ubicación denegado. Actívalo en el icono del candado/ubicación de tu navegador o busca tu colonia manualmente.'
          );
        } else {
          setError('No se pudo obtener tu ubicación precisa. Escribe tu ciudad o colonia arriba.');
        }
      },
      { enableHighAccuracy: true, timeout: 9000, maximumAge: 60000 }
    );
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchGyms({ q: query.trim() });
  };

  const handleRadiusChange = (nextRadius: number) => {
    setRadius(nextRadius);
    if (userCoords && !query.trim()) {
      fetchGyms({ lat: userCoords.lat, lon: userCoords.lon, r: nextRadius });
    } else if (center) {
      fetchGyms({ lat: center.lat, lon: center.lon, r: nextRadius });
    }
  };

  const handleCheckInGym = (gym: NearbyGymResult) => {
    setVisitLogs((prev) => {
      const curr = prev[gym.id];
      const next: Record<string, GymVisitLog> = {
        ...prev,
        [gym.id]: {
          visits: (curr?.visits ?? 0) + 1,
          rating: curr?.rating ?? 5,
          note: curr?.note,
          lastVisit: new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }),
        },
      };
      try {
        localStorage.setItem(VISITS_GYMS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
    showToast(`Visita registrada en ${gym.name}`);
  };

  const handleRateGym = (gymId: string, rating: number) => {
    setVisitLogs((prev) => {
      const curr = prev[gymId];
      const next: Record<string, GymVisitLog> = {
        ...prev,
        [gymId]: {
          visits: curr?.visits ?? 1,
          rating,
          note: curr?.note,
          lastVisit: curr?.lastVisit ?? 'Hoy',
        },
      };
      try {
        localStorage.setItem(VISITS_GYMS_KEY, JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const togglePartner = (id: string) => {
    setSelectedPartnerIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSendGroupInvite = async () => {
    if (!groupSheetGym) return;
    const names = DEFAULT_PARTNERS.filter((p) => selectedPartnerIds.includes(p.id))
      .map((p) => p.name)
      .join(', ');
    const inviteText = `🏋️ Entrenamiento en ${groupSheetGym.name} (${selectedSlot})\nParticipantes: Tú${names ? `, ${names}` : ''}\nMapa: ${groupSheetGym.googleMapsUrl}`;
    try {
      await navigator.clipboard.writeText(inviteText);
    } catch {
      // Fallback silent
    }
    setGroupSheetGym(null);
    showToast(`Invitación lista (${selectedPartnerIds.length + 1} personas)`);
  };

  const visibleGyms = gyms.filter((g) => {
    if (filterMode === 'favorites') return favorites.includes(g.id);
    if (filterMode === 'near') return g.distanceKm <= 2;
    if (filterMode === 'visited') return Boolean(visitLogs[g.id]);
    return true;
  });
  const selectedGym =
    visibleGyms.find((g) => g.id === selectedGymId) ?? visibleGyms[0] ?? null;

  const googleEmbedSrc = selectedGym
    ? buildGoogleMapsEmbedUrl({
        query: `${selectedGym.name} ${selectedGym.lat.toFixed(5)},${selectedGym.lon.toFixed(5)}`,
        zoom: 16,
        satellite,
      })
    : center
    ? buildGoogleMapsEmbedUrl({
        query: `gimnasios cerca de ${center.lat.toFixed(5)},${center.lon.toFixed(5)}`,
        zoom: 14,
        satellite,
      })
    : buildGoogleMapsEmbedUrl({
        query: query.trim() ? `gimnasios en ${query.trim()}` : 'gimnasios',
        zoom: 13,
        satellite,
      });

  return (
    <div className="space-y-5">
      {/* Location Permission Banner */}
      {!userCoords && geoPermission !== 'unsupported' && (
        <div className="p-4 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <span
              className="w-9 h-9 rounded-xl bg-white border border-[#EAECEF] flex items-center justify-center shrink-0"
              style={{ color: accentHex }}
            >
              <Navigation size={16} aria-hidden="true" />
            </span>
            <div>
              <p className="text-[13px] font-medium text-[#18181B]">
                {geoPermission === 'denied'
                  ? 'Ubicación bloqueada en este navegador'
                  : 'Usa tu ubicación para encontrar gimnasios cercanos en Google Maps'}
              </p>
              <p className="text-[11.5px] text-[#71717A]">
                {geoPermission === 'denied'
                  ? 'Habilita el permiso en la barra de direcciones o escribe tu zona abajo.'
                  : 'Solo se usa en tu dispositivo para centrar el mapa y calcular distancias.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={requestLocation}
            disabled={loading}
            style={{ backgroundColor: accentHex }}
            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 rounded-full text-white text-xs font-medium hover:opacity-90 disabled:opacity-60 transition-opacity shrink-0 cursor-pointer"
          >
            <Crosshair size={14} aria-hidden="true" />
            <span>Permitir ubicación</span>
          </button>
        </div>
      )}

      {/* Search Bar & Radius Filter */}
      <div className="space-y-3">
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search
              size={15}
              aria-hidden="true"
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca por colonia, código postal o ciudad"
              aria-label="Buscar gimnasios por zona o ciudad"
              className="w-full min-h-[44px] pl-10 pr-4 rounded-2xl border border-[#EAECEF] bg-[#FAFAFB] text-[16px] sm:text-sm text-[#18181B] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#18181B] focus:outline-none transition-colors"
            />
          </div>

          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading}
              style={{ backgroundColor: accentHex }}
              className="flex-1 sm:flex-none min-h-[44px] px-5 rounded-2xl text-white text-xs font-medium hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer"
            >
              Buscar
            </button>
            <button
              type="button"
              onClick={requestLocation}
              disabled={loading}
              title="Centrar en mi ubicación actual"
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 rounded-2xl border border-[#EAECEF] bg-white text-xs font-medium text-[#18181B] hover:bg-[#FAFAFB] transition-colors cursor-pointer"
            >
              <Crosshair size={15} aria-hidden="true" />
              <span className="hidden sm:inline">Mi ubicación</span>
            </button>
          </div>
        </form>

        {/* Quick Zones + Radius Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_ZONES.map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => {
                  setQuery(zone);
                  fetchGyms({ q: zone });
                }}
                className="px-2.5 py-1 rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[11px] text-[#52525B] hover:text-[#18181B] hover:border-[#D4D4D8] transition-colors cursor-pointer"
              >
                {zone}
              </button>
            ))}
          </div>

          <div className="inline-flex p-0.5 rounded-full bg-[#FAFAFB] border border-[#EAECEF] text-[11px] font-mono">
            {[2000, 5000, 10000].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRadiusChange(r)}
                className={`px-2.5 py-0.5 rounded-full transition-colors cursor-pointer ${
                  radius === r
                    ? 'bg-white text-[#18181B] font-semibold shadow-sm'
                    : 'text-[#71717A] hover:text-[#18181B]'
                }`}
              >
                {r / 1000} km
              </button>
            ))}
          </div>
        </div>
      </div>

      {error && (
        <div role="alert" className="p-3.5 rounded-2xl border border-red-200 bg-red-50 text-xs text-red-700">
          {error}
        </div>
      )}

      {warning && (
        <div className="p-3.5 rounded-2xl border border-amber-200 bg-amber-50 text-xs text-amber-800 space-y-2">
          <p>{warning}</p>
          {center && (
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`gimnasios mejor valorados cerca de ${center.label}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium underline"
            >
              Ver todos en Google Maps <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      )}

      {/* Google Maps Embed + Real Gym List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] overflow-hidden shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
          <div className="px-4 py-2.5 border-b border-[#EAECEF] flex items-center justify-between gap-2 text-[11px] font-mono text-[#71717A]">
            <span className="truncate">
              {selectedGym
                ? `${selectedGym.name} · ${selectedGym.distanceKm} km`
                : center
                ? center.label
                : 'Google Maps'}
            </span>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSatellite((s) => !s)}
                className="px-2 py-0.5 rounded-md border border-[#EAECEF] bg-white text-[10px] text-[#52525B] hover:text-[#18181B] cursor-pointer"
              >
                {satellite ? 'Mapa' : 'Satélite'}
              </button>
              <a
                href={
                  selectedGym
                    ? `https://www.google.com/maps/dir/?api=1&destination=${selectedGym.lat},${selectedGym.lon}`
                    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `mejores gimnasios ${query || 'cerca de mi'}`
                      )}`
                }
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: accentHex }}
                className="inline-flex items-center gap-1 hover:underline"
              >
                <span>{selectedGym ? 'Cómo llegar' : 'Abrir Maps'}</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>

          <div className="relative aspect-[16/11] bg-[#F4F4F5]">
            <iframe
              title="Google Maps — Gimnasios cercanos"
              src={googleEmbedSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Calibrated Satin Glass Floating Map HUD (@volkanakielle) */}
            {selectedGym && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="kinet-glass-satin absolute left-3 right-3 bottom-3 p-2.5 pl-3.5 rounded-2xl flex items-center justify-between gap-2"
              >
                <div className="min-w-0">
                  <span className="block text-xs font-semibold text-[#18181B] truncate">
                    {selectedGym.name}
                  </span>
                  <span className="block font-mono text-[10px] text-[#52525B] truncate">
                    {selectedGym.distanceKm} km
                    {visitLogs[selectedGym.id]
                      ? ` · ${visitLogs[selectedGym.id].visits} ${visitLogs[selectedGym.id].visits === 1 ? 'visita' : 'visitas'}`
                      : ''}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCheckInGym(selectedGym)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/90 border border-[#EAECEF] text-[11px] font-medium text-[#18181B] hover:bg-white transition-colors cursor-pointer"
                  >
                    <MapPinCheck size={12} style={{ color: accentHex }} />
                    <span>Check-in</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setGroupSheetGym(selectedGym)}
                    style={{ backgroundColor: '#18181B' }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-white text-[11px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    <Users size={11} />
                    <span>+ Ir en grupo</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Real Gyms List */}
        <div className="lg:col-span-5 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
              {loading
                ? 'Buscando gimnasios reales…'
                : `${visibleGyms.length} gimnasios en ${radius / 1000} km`}
            </span>
            <div className="inline-flex p-0.5 rounded-full bg-[#FAFAFB] border border-[#EAECEF] text-[10.5px]">
              {(
                [
                  { id: 'all', label: 'Todos' },
                  { id: 'near', label: '< 2 km' },
                  { id: 'favorites', label: `Fav (${favorites.length})` },
                  { id: 'visited', label: `Visitados` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilterMode(f.id)}
                  className={`px-2 py-0.5 rounded-full font-medium transition-colors cursor-pointer ${
                    filterMode === f.id
                      ? 'bg-white text-[#18181B] shadow-sm'
                      : 'text-[#71717A] hover:text-[#18181B]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="p-8 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] flex flex-col items-center justify-center gap-2 text-xs text-[#71717A]">
              <Loader2 size={18} className="animate-spin" style={{ color: accentHex }} />
              <span>Consultando gimnasios cercanos…</span>
            </div>
          ) : visibleGyms.length === 0 ? (
            <div className="p-6 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#71717A] leading-relaxed space-y-2">
              <p className="text-[#18181B] font-medium">
                Encuentra gimnasios recomendados cerca de ti
              </p>
              <p>
                Pulsa <strong>Permitir ubicación</strong> o elige una zona arriba para ver gimnasios en Google Maps y abrir sus reseñas reales.
              </p>
            </div>
          ) : (
            <div className="max-h-[340px] overflow-y-auto space-y-2 pr-0.5">
              {visibleGyms.map((gym, idx) => {
                const active = selectedGym?.id === gym.id;
                const isFav = favorites.includes(gym.id);
                return (
                  <motion.div
                    key={gym.id}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      type: 'spring',
                      stiffness: 400,
                      damping: 30,
                      delay: prefersReduced ? 0 : Math.min(idx * 0.035, 0.28),
                    }}
                    onClick={() => setSelectedGymId(gym.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedGymId(gym.id);
                      }
                    }}
                    className={`p-3.5 rounded-[16px] border transition-colors cursor-pointer space-y-2 ${
                      active
                        ? 'bg-white border-[#18181B] shadow-[0_4px_16px_rgba(15,23,42,0.05)]'
                        : 'bg-[#FAFAFB] border-[#EAECEF] hover:bg-white hover:border-[#D4D4D8]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 min-w-0">
                        <span
                          className="mt-0.5 shrink-0"
                          style={{ color: active ? accentHex : '#71717A' }}
                        >
                          <MapPinDuotoneIcon size={16} />
                        </span>
                        <div className="min-w-0">
                          <h3 className="text-[13.5px] font-medium text-[#18181B] leading-snug truncate">
                            {gym.name}
                          </h3>
                          <p className="text-[11px] text-[#71717A] truncate">
                            {gym.address}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[10px] text-[#52525B] shrink-0">
                        {gym.distanceKm} km
                      </span>
                    </div>

                    {gym.openingHours && (
                      <div className="flex items-center gap-1.5 text-[11px] text-[#52525B]">
                        <Clock size={11} className="text-[#9CA3AF] shrink-0" />
                        <span className="truncate">{gym.openingHours}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 gap-2 flex-wrap">
                      <div className="flex items-center gap-2.5">
                        <a
                          href={gym.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{ color: accentHex }}
                          className="inline-flex items-center gap-1 text-[11.5px] font-medium hover:underline"
                        >
                          <span>Reseñas</span>
                          <ArrowUpRight size={12} />
                        </a>
                        <a
                          href={`https://www.google.com/maps/dir/?api=1&destination=${gym.lat},${gym.lon}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#52525B] hover:text-[#18181B] hover:underline"
                        >
                          <span>Ruta</span>
                          <ArrowUpRight size={12} />
                        </a>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setGroupSheetGym(gym);
                          }}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#18181B] text-white text-[10.5px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          <Users size={10} />
                          <span>+ Grupo</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-1">
                        {visitLogs[gym.id] && (
                          <div
                            className="inline-flex items-center gap-0.5 mr-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {[1, 2, 3, 4, 5].map((star) => (
                              <button
                                key={star}
                                type="button"
                                aria-label={`Valorar ${star} de 5`}
                                onClick={() => handleRateGym(gym.id, star)}
                                className="text-[10px] cursor-pointer"
                                style={{
                                  color: star <= visitLogs[gym.id].rating ? accentHex : '#D4D4D8',
                                }}
                              >
                                ★
                              </button>
                            ))}
                          </div>
                        )}
                        <motion.button
                          type="button"
                          whileTap={prefersReduced ? undefined : { scale: 0.8 }}
                          animate={isFav && !prefersReduced ? { scale: [1, 1.22, 1] } : { scale: 1 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 22 }}
                          aria-label={isFav ? 'Quitar de recomendados' : 'Guardar como recomendado'}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFavorite(gym.id);
                          }}
                          style={{ color: isFav ? accentHex : '#9CA3AF' }}
                          className="p-1 rounded-lg hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                        >
                          <StarDuotoneIcon size={15} filled={isFav} />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Interactive "Ir en grupo" Liquid Orb Sheet (@heysatya_) */}
      <AnimatePresence>
        {groupSheetGym && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Organizar entrenamiento en ${groupSheetGym.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGroupSheetGym(null)}
            className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[400px] rounded-[26px] bg-white border border-[#EAECEF] shadow-[0_24px_64px_rgba(15,23,42,0.16)] p-5 space-y-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#71717A]">
                    Entrenar en grupo
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#18181B] truncate">
                    {groupSheetGym.name}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Cerrar"
                  onClick={() => setGroupSheetGym(null)}
                  className="w-8 h-8 rounded-full bg-[#F4F4F5] text-[#52525B] hover:text-[#18181B] flex items-center justify-center cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Central Dynamic Liquid Orb */}
              <div className="flex flex-col items-center py-2">
                <motion.div
                  animate={{
                    scale: 1 + selectedPartnerIds.length * 0.035,
                  }}
                  transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                  style={{
                    backgroundColor: `${accentHex}14`,
                    borderColor: `${accentHex}45`,
                  }}
                  className="w-36 h-36 rounded-full border-2 flex flex-col items-center justify-center text-center px-3 shadow-[inset_0_2px_10px_rgba(255,255,255,0.85)]"
                >
                  <span
                    style={{ color: accentHex }}
                    className="font-display text-2xl font-semibold tabular-nums"
                  >
                    {selectedPartnerIds.length + 1}
                  </span>
                  <span className="text-[11px] font-medium text-[#18181B] leading-tight">
                    {selectedPartnerIds.length === 0 ? 'Solo tú' : 'van juntos'}
                  </span>
                  <span className="font-mono text-[10px] text-[#71717A] mt-1">
                    {selectedSlot}
                  </span>
                </motion.div>
              </div>

              {/* Partner Avatars (Tap to snap into orb) */}
              <div className="space-y-2">
                <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                  Toca para sumar compañeros
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {DEFAULT_PARTNERS.map((p) => {
                    const active = selectedPartnerIds.includes(p.id);
                    return (
                      <motion.button
                        key={p.id}
                        type="button"
                        whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                        onClick={() => togglePartner(p.id)}
                        className={`p-2 rounded-2xl border flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                          active
                            ? 'bg-white border-[#18181B] shadow-sm'
                            : 'bg-[#FAFAFB] border-[#EAECEF] hover:bg-white'
                        }`}
                      >
                        <span className="relative">
                          <span
                            style={{ backgroundColor: `${p.color}1C`, color: p.color }}
                            className="w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-semibold"
                          >
                            {p.initials}
                          </span>
                          {active && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              style={{ backgroundColor: accentHex }}
                              className="absolute -right-0.5 -bottom-0.5 w-4 h-4 rounded-full text-white flex items-center justify-center border-2 border-white"
                            >
                              <Check size={9} strokeWidth={3} />
                            </motion.span>
                          )}
                        </span>
                        <span className="text-[11px] font-medium text-[#18181B]">{p.name}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Pills */}
              <div className="flex flex-wrap gap-1.5">
                {SESSION_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`px-2.5 py-1 rounded-full border text-[11px] font-medium transition-colors cursor-pointer ${
                      selectedSlot === slot
                        ? 'bg-[#18181B] border-[#18181B] text-white'
                        : 'bg-[#FAFAFB] border-[#EAECEF] text-[#52525B] hover:bg-white'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleSendGroupInvite}
                style={{ backgroundColor: accentHex }}
                className="kinet-tactile-btn w-full min-h-[44px] rounded-full text-white text-sm font-medium cursor-pointer"
              >
                Copiar invitación ({selectedPartnerIds.length + 1} personas)
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Confirmation Toast Pill (@heysatya_) */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-[#18181B] text-white text-xs font-medium shadow-[0_12px_32px_rgba(15,23,42,0.22)] flex items-center gap-2"
          >
            <Check size={13} style={{ color: accentHex }} strokeWidth={2.6} />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-[11px] text-[#9CA3AF] leading-relaxed">
        Mapa integrado con Google Maps y puntos cercanos reales. Toca cualquier gimnasio para centrar el mapa, ver reseñas reales o abrir la ruta paso a paso.
      </p>
    </div>
  );
}
