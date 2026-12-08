import { NextRequest, NextResponse } from 'next/server';

interface PhotonFeature {
  geometry?: { coordinates?: [number, number] };
  properties?: {
    osm_id?: number;
    osm_type?: string;
    osm_key?: string;
    osm_value?: string;
    name?: string;
    street?: string;
    housenumber?: string;
    district?: string;
    city?: string;
    state?: string;
  };
}

interface NominatimPlace {
  place_id: number;
  osm_id?: number;
  osm_type?: string;
  lat: string;
  lon: string;
  name?: string;
  display_name: string;
  class?: string;
  type?: string;
}

export interface NearbyGymResult {
  id: string;
  name: string;
  lat: number;
  lon: number;
  distanceKm: number;
  address: string;
  openingHours: string | null;
  website: string | null;
  phone: string | null;
  googleMapsUrl: string;
  osmUrl: string;
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function fetchWithTimeout(url: string, init: RequestInit, ms: number): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q')?.trim() || '';
  const rawLat = searchParams.get('lat');
  const rawLon = searchParams.get('lon');
  const rawRadius = Number(searchParams.get('radius') || '6000');
  const maxKm = Math.min(Math.max(Number.isFinite(rawRadius) ? rawRadius / 1000 : 6, 2), 15);

  let lat = rawLat ? Number(rawLat) : NaN;
  let lon = rawLon ? Number(rawLon) : NaN;
  let resolvedPlace = '';

  const userAgent = 'KinetGymFinder/1.1 (https://alvryx.local)';

  try {
    // 1. Geocode text query via Nominatim when lat/lon not provided
    if ((!Number.isFinite(lat) || !Number.isFinite(lon)) && query) {
      const nomUrl = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(query)}`;
      const nomRes = await fetchWithTimeout(
        nomUrl,
        { headers: { 'User-Agent': userAgent, Accept: 'application/json' }, cache: 'no-store' },
        7000
      );
      if (!nomRes.ok) {
        return NextResponse.json(
          { ok: false, error: 'No se pudo resolver esa ubicación en OpenStreetMap.' },
          { status: 502 }
        );
      }
      const places = (await nomRes.json()) as NominatimPlace[];
      if (!places.length) {
        return NextResponse.json(
          { ok: false, error: `No encontramos resultados para "${query}". Prueba con ciudad o colonia.` },
          { status: 404 }
        );
      }
      lat = Number(places[0].lat);
      lon = Number(places[0].lon);
      resolvedPlace = places[0].display_name;
    }

    if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
      return NextResponse.json(
        { ok: false, error: 'Indica una ciudad/zona o activa tu ubicación.' },
        { status: 400 }
      );
    }

    // 2. Query real nearby gyms fast via Photon (Komoot OSM POI) + Nominatim bounded viewbox in parallel
    const dLat = maxKm / 111;
    const dLon = maxKm / (111 * Math.max(Math.cos((lat * Math.PI) / 180), 0.25));
    const viewbox = `${(lon - dLon).toFixed(5)},${(lat + dLat).toFixed(5)},${(lon + dLon).toFixed(5)},${(lat - dLat).toFixed(5)}`;

    const photonUrls = [
      `https://photon.komoot.io/api/?q=gym&lat=${lat}&lon=${lon}&limit=20&osm_tag=leisure:fitness_centre`,
      `https://photon.komoot.io/api/?q=gimnasio&lat=${lat}&lon=${lon}&limit=15`,
      `https://photon.komoot.io/api/?q=fitness&lat=${lat}&lon=${lon}&limit=15&osm_tag=leisure:fitness_centre`,
    ];

    const nomPoiUrl = `https://nominatim.openstreetmap.org/search?format=json&q=fitness&viewbox=${viewbox}&bounded=1&limit=20`;

    const [photonResults, nomPoiResult] = await Promise.all([
      Promise.allSettled(
        photonUrls.map(async (url) => {
          const r = await fetchWithTimeout(
            url,
            { headers: { 'User-Agent': userAgent, Accept: 'application/json' }, cache: 'no-store' },
            5500
          );
          if (!r.ok) return [] as PhotonFeature[];
          const data = (await r.json()) as { features?: PhotonFeature[] };
          return data.features ?? [];
        })
      ),
      (async () => {
        try {
          const r = await fetchWithTimeout(
            nomPoiUrl,
            { headers: { 'User-Agent': userAgent, Accept: 'application/json' }, cache: 'no-store' },
            5500
          );
          if (!r.ok) return [] as NominatimPlace[];
          return (await r.json()) as NominatimPlace[];
        } catch {
          return [] as NominatimPlace[];
        }
      })(),
    ]);

    const seen = new Set<string>();
    const gyms: NearbyGymResult[] = [];

    const addGym = (item: {
      id: string;
      name: string;
      lat: number;
      lon: number;
      address: string;
    }) => {
      const cleanName = item.name.trim();
      if (!cleanName) return;
      const dist = haversineKm(lat, lon, item.lat, item.lon);
      if (dist > maxKm) return;

      const dedupeKey = `${cleanName.toLowerCase()}-${item.lat.toFixed(3)}-${item.lon.toFixed(3)}`;
      if (seen.has(dedupeKey)) return;
      seen.add(dedupeKey);

      const mapsQuery = `${cleanName} ${item.address}`.trim();
      gyms.push({
        id: item.id,
        name: cleanName,
        lat: item.lat,
        lon: item.lon,
        distanceKm: Number(dist.toFixed(2)),
        address: item.address || 'Ubicación verificada en mapa',
        openingHours: null,
        website: null,
        phone: null,
        googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
        osmUrl: `https://www.openstreetmap.org/?mlat=${item.lat}&mlon=${item.lon}#map=17/${item.lat}/${item.lon}`,
      });
    };

    for (const settled of photonResults) {
      if (settled.status !== 'fulfilled') continue;
      for (const feat of settled.value) {
        const coords = feat.geometry?.coordinates;
        const p = feat.properties;
        if (!coords || !p?.name) continue;
        const [fLon, fLat] = coords;
        const isGymTag =
          p.osm_value === 'fitness_centre' ||
          p.osm_value === 'sports_centre' ||
          p.osm_value === 'gym' ||
          /gym|gimnasio|fitness|crossfit|sport|box/i.test(p.name);
        if (!isGymTag) continue;

        const addrParts = [p.street, p.housenumber, p.district, p.city].filter(Boolean);
        addGym({
          id: `ph-${p.osm_type ?? 'n'}-${p.osm_id ?? `${fLat}-${fLon}`}`,
          name: p.name,
          lat: fLat,
          lon: fLon,
          address: addrParts.join(' ') || p.state || 'Ubicación verificada en mapa',
        });
      }
    }

    for (const pl of nomPoiResult) {
      const pLat = Number(pl.lat);
      const pLon = Number(pl.lon);
      if (!Number.isFinite(pLat) || !Number.isFinite(pLon)) continue;
      const derivedName = pl.name?.trim() || pl.display_name.split(',')[0]?.trim() || '';
      if (!derivedName) continue;
      const addressTail = pl.display_name
        .split(',')
        .slice(1, 4)
        .map((s) => s.trim())
        .filter(Boolean)
        .join(', ');
      addGym({
        id: `nom-${pl.place_id}`,
        name: derivedName,
        lat: pLat,
        lon: pLon,
        address: addressTail || 'Ubicación verificada en mapa',
      });
    }

    gyms.sort((a, b) => a.distanceKm - b.distanceKm);

    return NextResponse.json({
      ok: true,
      center: {
        lat,
        lon,
        label: resolvedPlace || `${lat.toFixed(4)}, ${lon.toFixed(4)}`,
      },
      gyms: gyms.slice(0, 20),
      warning:
        gyms.length === 0
          ? 'No aparecieron gimnasios etiquetados en esta zona exacta en OpenStreetMap. Puedes abrir las recomendaciones directas en Google Maps.'
          : undefined,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Error al consultar gimnasios cercanos. Intenta de nuevo en unos segundos.' },
      { status: 500 }
    );
  }
}
