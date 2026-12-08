'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  ChevronsUpDown,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import { KinetLogo } from './KinetLogo';
import { FinishSessionBar } from './FinishSessionBar';
import { RestTimerControl } from './RestTimerControl';
import { ACCENT_PRESETS, type SavedSessionRecord } from './SessionInspector';
import {
  CalcDuotoneIcon,
  CommunityDuotoneIcon,
  MapPinDuotoneIcon,
  NoteDuotoneIcon,
  PlatesDuotoneIcon,
  ProgressDuotoneIcon,
  SidebarToggleIcon,
  StopwatchDuotoneIcon,
  UserDuotoneIcon,
  WorkoutDuotoneIcon,
} from './KinetIcons';
import {
  KinetOptionsMenu,
  type TemplateKey,
  type WeightUnit,
} from './KinetOptionsMenu';
import type { OnboardingResult } from './KinetOnboarding';
import {
  DEFAULT_USER_PROFILE,
  generateDynamicRoutine,
  type GeneratedExercise,
  type GeneratedRoutineTab,
  type KinetUserProfile,
} from './routineGenerator';
import { KinetCalculators } from './KinetCalculators';
import { KinetCommunityView } from './KinetCommunityView';
import { KinetProfileView } from './KinetProfileView';
import { KinetProgressMap } from './KinetProgressMap';

// Heavy iframe view (Google Maps): fetched on demand/hover and completely unmounted when inactive.
const GymMapExplorer = dynamic(
  () => import('./GymMapExplorer').then((m) => m.GymMapExplorer),
  {
    ssr: false,
    loading: () => (
      <div className="space-y-4 animate-pulse">
        <div className="h-[340px] rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB]" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="h-24 rounded-[16px] border border-[#EAECEF] bg-[#FAFAFB]" />
          <div className="h-24 rounded-[16px] border border-[#EAECEF] bg-[#FAFAFB]" />
        </div>
      </div>
    ),
  }
);

const SessionInspector = dynamic(
  () => import('./SessionInspector').then((m) => m.SessionInspector),
  { ssr: false }
);

const KinetOnboarding = dynamic(
  () => import('./KinetOnboarding').then((m) => m.KinetOnboarding),
  { ssr: false }
);

type MainView = 'session' | 'progress' | 'explore' | 'loads' | 'community' | 'profile';

const STORAGE_ROUTINES = 'kinet_routines_v3';
const STORAGE_PROFILE = 'kinet_profile_v1';
const STORAGE_TEMPLATE = 'kinet_template_v1';
const STORAGE_UNIT = 'kinet_unit_v1';
const STORAGE_HISTORY = 'kinet_history_v1';
const STORAGE_ACCENT = 'kinet_accent_v1';
const STORAGE_PHOTO = 'kinet_checkin_photo_v1';
const STORAGE_PHOTO_META = 'kinet_checkin_meta_v1';
const STORAGE_ONBOARDED = 'kinet_onboarded_v1';
const STORAGE_REST_PRESET = 'kinet_rest_preset_v1';

const SPRING_SPLIT = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 30,
  mass: 0.8,
};

const SPRING_PILL = {
  type: 'spring' as const,
  stiffness: 480,
  damping: 34,
};

const VIEW_TITLES: Record<MainView, string> = {
  session: 'Sesión',
  progress: 'Progreso',
  explore: 'Explorar',
  loads: 'Cargas',
  community: 'Comunidad',
  profile: 'Perfil',
};

const GOAL_SHORT: Record<KinetUserProfile['goal'], string> = {
  hypertrophy: 'Músculo',
  strength: 'Fuerza',
  endurance: 'Definición',
  health: 'Salud',
};

function playTimerChime() {
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([120, 60, 120]);
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.14);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.36);
  } catch {
    // Ignore audio restrictions
  }
}

function downloadBlob(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function KinetApp() {
  const prefersReduced = useReducedMotion();
  const transition = prefersReduced ? { duration: 0.01 } : SPRING_SPLIT;

  const initialGenerated = useMemo(() => generateDynamicRoutine(DEFAULT_USER_PROFILE, 'kg'), []);

  const [mainView, setMainView] = useState<MainView>('session');
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(true);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);

  const [profile, setProfile] = useState<KinetUserProfile>(DEFAULT_USER_PROFILE);
  const [templateKey, setTemplateKey] = useState<TemplateKey>('ppl');
  const [tabs, setTabs] = useState<GeneratedRoutineTab[]>(initialGenerated.tabs);
  const [routineKey, setRoutineKey] = useState<string>(initialGenerated.tabs[0].key);
  const [unit, setUnit] = useState<WeightUnit>('kg');

  const [history, setHistory] = useState<SavedSessionRecord[]>([]);
  const [accentId, setAccentId] = useState<string>('vermilion');
  const [checkInPhoto, setCheckInPhoto] = useState<string | null>(null);
  const [checkInMeta, setCheckInMeta] = useState<string | null>(null);
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState(false);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorDocked, setInspectorDocked] = useState(false);

  const [addingExercise, setAddingExercise] = useState(false);
  const [newExerciseName, setNewExerciseName] = useState('');

  const [restPreset, setRestPreset] = useState<number>(90);
  const [restLeft, setRestLeft] = useState<number>(0);
  const [restPaused, setRestPaused] = useState<boolean>(false);
  const [autoStartRest, setAutoStartRest] = useState<boolean>(true);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Above-table quick tools state
  const [sessionElapsed, setSessionElapsed] = useState<number>(0);
  const [sessionTimerRunning, setSessionTimerRunning] = useState<boolean>(false);
  const [expandAll, setExpandAll] = useState<boolean>(false);
  const [showNoteBar, setShowNoteBar] = useState<boolean>(false);
  const [dayNotes, setDayNotes] = useState<Record<string, string>>({});
  const [energyLevel, setEnergyLevel] = useState<'baja' | 'normal' | 'alta' | 'tope'>('alta');
  const [showVolumePopover, setShowVolumePopover] = useState<boolean>(false);
  const [hoveredExSegment, setHoveredExSegment] = useState<string | null>(null);
  const [ratingOpen, setRatingOpen] = useState<boolean>(false);
  const [sessionRating, setSessionRating] = useState<number>(4);
  const [ratingSaved, setRatingSaved] = useState<boolean>(false);

  const activeAccent = useMemo(
    () => ACCENT_PRESETS.find((p) => p.id === accentId) ?? ACCENT_PRESETS[0],
    [accentId]
  );

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  useEffect(() => {
    try {
      const rawProfile = localStorage.getItem(STORAGE_PROFILE);
      if (rawProfile) {
        const parsedProf = JSON.parse(rawProfile) as Partial<KinetUserProfile>;
        setProfile((prev) => ({ ...prev, ...parsedProf }));
      }
      const rawTabs = localStorage.getItem(STORAGE_ROUTINES);
      if (rawTabs) {
        const parsed = JSON.parse(rawTabs) as GeneratedRoutineTab[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTabs(parsed);
          setRoutineKey(parsed[0].key);
        }
      }
      const rawTpl = localStorage.getItem(STORAGE_TEMPLATE) as TemplateKey | null;
      if (rawTpl) setTemplateKey(rawTpl);

      const rawUnit = localStorage.getItem(STORAGE_UNIT) as WeightUnit | null;
      if (rawUnit === 'kg' || rawUnit === 'lb') setUnit(rawUnit);

      const rawRest = Number(localStorage.getItem(STORAGE_REST_PRESET));
      if (Number.isFinite(rawRest) && rawRest >= 10 && rawRest <= 1800) {
        setRestPreset(rawRest);
      }

      const rawHistory = localStorage.getItem(STORAGE_HISTORY);
      if (rawHistory) {
        const parsedHist = JSON.parse(rawHistory) as SavedSessionRecord[];
        if (Array.isArray(parsedHist)) setHistory(parsedHist);
      }
      const rawAccent = localStorage.getItem(STORAGE_ACCENT);
      if (rawAccent && ACCENT_PRESETS.some((p) => p.id === rawAccent)) {
        setAccentId(rawAccent);
      }
      const rawPhoto = localStorage.getItem(STORAGE_PHOTO);
      const rawMeta = localStorage.getItem(STORAGE_PHOTO_META);
      if (rawPhoto) setCheckInPhoto(rawPhoto);
      if (rawMeta) setCheckInMeta(rawMeta);

      const onboarded = localStorage.getItem(STORAGE_ONBOARDED);
      if (!onboarded) {
        setShowOnboarding(true);
      }

      const rawNotes = localStorage.getItem('kinet_day_notes_v1');
      if (rawNotes) {
        const parsedNotes = JSON.parse(rawNotes) as Record<string, string>;
        if (parsedNotes && typeof parsedNotes === 'object') setDayNotes(parsedNotes);
      }

      // Sync real server profile (including Google OAuth photo/email if connected)
      fetch('/api/kinet/session')
        .then((r) => r.json())
        .then((data) => {
          if (data?.ok && data.profile) {
            setProfile((prev) => ({
              ...prev,
              ...data.profile,
              avatarUrl: data.profile.avatarUrl ?? prev.avatarUrl,
            }));
          }
        })
        .catch(() => {
          // Ignore network error
        });

      const params = new URLSearchParams(window.location.search);
      if (params.get('google_connected') === '1') {
        setNotice('Cuenta de Google conectada');
        window.history.replaceState({}, '', '/');
      } else if (params.get('google_setup') === 'required') {
        setMainView('profile');
        setNotice('Agrega GOOGLE_CLIENT_ID en .env.local');
        window.history.replaceState({}, '', '/');
      }
    } catch {
      // Ignore storage access errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_PROFILE, JSON.stringify(profile));
      localStorage.setItem(STORAGE_ROUTINES, JSON.stringify(tabs));
      localStorage.setItem(STORAGE_TEMPLATE, templateKey);
      localStorage.setItem(STORAGE_UNIT, unit);
      localStorage.setItem(STORAGE_HISTORY, JSON.stringify(history));
      localStorage.setItem(STORAGE_ACCENT, accentId);
      localStorage.setItem(STORAGE_REST_PRESET, String(restPreset));
      localStorage.setItem('kinet_day_notes_v1', JSON.stringify(dayNotes));
    } catch {
      // Ignore quota errors
    }
  }, [profile, tabs, templateKey, unit, history, accentId, restPreset, dayNotes, hydrated]);

  useEffect(() => {
    if (!sessionTimerRunning) return;
    const id = window.setInterval(() => {
      setSessionElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [sessionTimerRunning]);

  useEffect(() => {
    if (restLeft <= 0 || restPaused) return;
    const id = window.setInterval(() => {
      setRestLeft((prev) => {
        if (prev <= 1) {
          if (soundEnabled) playTimerChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [restLeft, restPaused, soundEnabled]);

  const currentTab = tabs.find((t) => t.key === routineKey) ?? tabs[0];
  const exercises = useMemo(() => currentTab?.exercises ?? [], [currentTab]);
  const activeIndex = activeId ? exercises.findIndex((ex) => ex.id === activeId) : -1;

  const stats = useMemo(() => {
    let totalSets = 0;
    let completedSets = 0;
    let volume = 0;
    for (const ex of exercises) {
      for (const s of ex.sets) {
        totalSets += 1;
        if (s.done) {
          completedSets += 1;
          const w = parseFloat(s.weight) || 0;
          const r = parseInt(s.reps, 10) || 0;
          volume += w * r;
        }
      }
    }
    const percent = totalSets > 0 ? Math.round((completedSets / totalSets) * 100) : 0;
    return { totalSets, completedSets, volume: Math.round(volume), percent };
  }, [exercises]);

  const calculatorExercises = useMemo(
    () =>
      exercises.map((ex) => ({
        id: ex.id,
        name: ex.name,
        topWeight: ex.sets[0]?.weight ?? '0',
      })),
    [exercises]
  );

  const currentSessionSummary = useMemo(() => {
    const lines = [
      `Sesión ${currentTab.label} (${stats.completedSets}/${stats.totalSets} series · ${stats.volume.toLocaleString('es-ES')} ${unit})`,
      ...exercises.slice(0, 4).map((ex) => {
        const s = ex.sets[0];
        return `• ${ex.name}: ${s?.weight || 0}${unit} × ${s?.reps || 0}`;
      }),
    ];
    return lines.join('\n');
  }, [currentTab.label, stats, unit, exercises]);

  const updateCurrentExercises = (updater: (list: GeneratedExercise[]) => GeneratedExercise[]) => {
    setTabs((prev) =>
      prev.map((tab) =>
        tab.key === currentTab.key ? { ...tab, exercises: updater(tab.exercises) } : tab
      )
    );
  };

  const updateExercise = (exId: string, updater: (ex: GeneratedExercise) => GeneratedExercise) => {
    updateCurrentExercises((list) => list.map((ex) => (ex.id === exId ? updater(ex) : ex)));
  };

  const toggleSetDone = (exId: string, setId: string) => {
    const targetEx = exercises.find((ex) => ex.id === exId);
    const targetSet = targetEx?.sets.find((s) => s.id === setId);
    const willComplete = targetSet ? !targetSet.done : false;

    updateExercise(exId, (ex) => ({
      ...ex,
      sets: ex.sets.map((s) => (s.id === setId ? { ...s, done: !s.done } : s)),
    }));

    if (willComplete && autoStartRest) {
      setRestPaused(false);
      setRestLeft(restPreset);
    }
  };

  const updateSetField = (
    exId: string,
    setId: string,
    field: 'weight' | 'reps',
    value: string
  ) => {
    const clean = value.replace(/[^0-9.]/g, '');
    updateExercise(exId, (ex) => ({
      ...ex,
      sets: ex.sets.map((s) => (s.id === setId ? { ...s, [field]: clean } : s)),
    }));
  };

  const handleApplyWeightFromLoads = (exerciseId: string, weight: string) => {
    updateExercise(exerciseId, (ex) => ({
      ...ex,
      sets: ex.sets.map((s) => (s.done ? s : { ...s, weight })),
    }));
    flashNotice(`Peso actualizado a ${weight} ${unit}`);
  };

  const addSet = (exId: string) => {
    updateExercise(exId, (ex) => {
      const last = ex.sets[ex.sets.length - 1];
      return {
        ...ex,
        sets: [
          ...ex.sets,
          {
            id: `${exId}-${Date.now()}`,
            weight: last?.weight ?? '0',
            reps: last?.reps ?? '10',
            done: false,
          },
        ],
      };
    });
  };

  const removeSet = (exId: string, setId: string) => {
    updateExercise(exId, (ex) => ({
      ...ex,
      sets: ex.sets.length > 1 ? ex.sets.filter((s) => s.id !== setId) : ex.sets,
    }));
  };

  const removeExercise = (exId: string) => {
    updateCurrentExercises((list) => list.filter((ex) => ex.id !== exId));
    if (activeId === exId) setActiveId(null);
  };

  const moveExercise = (exId: string, direction: -1 | 1) => {
    updateCurrentExercises((list) => {
      const idx = list.findIndex((ex) => ex.id === exId);
      const nextIdx = idx + direction;
      if (idx < 0 || nextIdx < 0 || nextIdx >= list.length) return list;
      const copy = [...list];
      const [moved] = copy.splice(idx, 1);
      copy.splice(nextIdx, 0, moved);
      return copy;
    });
  };

  const handleGeneratePlanFromProfile = (prof: KinetUserProfile) => {
    const built = generateDynamicRoutine(prof, unit);
    setTabs(built.tabs);
    setRoutineKey(built.tabs[0].key);
    setRestPreset(built.recommendedRest);
    setActiveId(null);
    flashNotice(`Plan de ${built.tabs.length} días listo`);
  };

  const applyTemplate = (key: TemplateKey, silent = false) => {
    const mappedProfile: KinetUserProfile = {
      ...profile,
      daysPerWeek: key === 'upper_lower' ? 4 : key === 'full_body' ? 2 : 3,
      goal: key === 'strength_5x5' ? 'strength' : 'hypertrophy',
    };
    const built = generateDynamicRoutine(mappedProfile, unit);
    setTemplateKey(key);
    setProfile(mappedProfile);
    setTabs(built.tabs);
    setRoutineKey(built.tabs[0].key);
    setRestPreset(built.recommendedRest);
    setActiveId(null);
    setMainView('session');
    if (!silent) flashNotice('Plan actualizado');
  };

  const handleAddRoutineDay = () => {
    const nextNum = tabs.length + 1;
    const newKey = `day-${Date.now()}`;
    const newTab: GeneratedRoutineTab = {
      key: newKey,
      label: `Día ${nextNum}`,
      exercises: [
        {
          id: `${newKey}-ex1`,
          name: 'Ejercicio principal',
          lastRecord: 'Primera sesión',
          sets: [
            { id: `${newKey}-1`, weight: unit === 'kg' ? '40' : '90', reps: '10', done: false },
            { id: `${newKey}-2`, weight: unit === 'kg' ? '40' : '90', reps: '10', done: false },
            { id: `${newKey}-3`, weight: unit === 'kg' ? '40' : '90', reps: '10', done: false },
          ],
        },
      ],
    };
    setTabs((prev) => [...prev, newTab]);
    setRoutineKey(newKey);
    setMainView('session');
    setActiveId(`${newKey}-ex1`);
    flashNotice(`Añadido ${newTab.label}`);
  };

  const handleAddExercise = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newExerciseName.trim();
    if (!trimmed) return;
    const id = `ex-${Date.now()}`;
    const w = unit === 'kg' ? '20' : '45';
    const newItem: GeneratedExercise = {
      id,
      name: trimmed,
      lastRecord: 'Primera sesión',
      sets: [
        { id: `${id}-1`, weight: w, reps: '10', done: false },
        { id: `${id}-2`, weight: w, reps: '10', done: false },
        { id: `${id}-3`, weight: w, reps: '10', done: false },
      ],
    };
    updateCurrentExercises((list) => [...list, newItem]);
    setNewExerciseName('');
    setAddingExercise(false);
    setActiveId(id);
  };

  const resetSession = () => {
    updateCurrentExercises((list) =>
      list.map((ex) => ({
        ...ex,
        sets: ex.sets.map((s) => ({ ...s, done: false })),
      }))
    );
    setRestLeft(0);
    setRestPaused(false);
  };

  const handleToggleUnit = (nextUnit: WeightUnit, silent = false) => {
    if (nextUnit === unit) return;
    const factor = nextUnit === 'lb' ? 2.20462 : 1 / 2.20462;
    setTabs((prev) =>
      prev.map((tab) => ({
        ...tab,
        exercises: tab.exercises.map((ex) => ({
          ...ex,
          sets: ex.sets.map((s) => {
            const num = parseFloat(s.weight);
            if (!Number.isFinite(num) || num <= 0) return s;
            const converted = Math.round(num * factor * 2) / 2;
            return { ...s, weight: String(converted) };
          }),
        })),
      }))
    );
    setUnit(nextUnit);
    if (!silent) flashNotice(`Unidades en ${nextUnit.toUpperCase()}`);
  };

  const handleCompleteOnboarding = (result: OnboardingResult) => {
    try {
      localStorage.setItem(
        STORAGE_ONBOARDED,
        JSON.stringify({
          source: result.source,
          goal: result.goal,
          startView: result.startView,
          at: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore
    }

    const cleanHandle =
      '@' +
      (result.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '')
        .slice(0, 14) || 'atleta');

    const updatedProfile: KinetUserProfile = {
      ...profile,
      name: result.name,
      handle: profile.handle === '@atleta' ? cleanHandle : profile.handle,
      goal: result.goal,
      level: result.level,
      daysPerWeek: result.daysPerWeek,
      equipment: result.equipment,
      discoverySource: result.source,
    };

    const generated = generateDynamicRoutine(updatedProfile, result.unit);
    setProfile(updatedProfile);
    setTabs(generated.tabs);
    setRoutineKey(generated.tabs[0]?.key ?? 'push');
    setActiveId(null);
    setUnit(result.unit);
    setRestPreset(result.restSeconds);
    setMainView(result.startView);
    setShowOnboarding(false);
    flashNotice(`Inicio listo para ${result.name.split(' ')[0]}`);
  };

  const handleSkipOnboarding = () => {
    try {
      localStorage.setItem(STORAGE_ONBOARDED, JSON.stringify({ skipped: true }));
    } catch {
      // Ignore
    }
    setShowOnboarding(false);
  };

  const handleExportCsv = () => {
    const rows = ['Rutina,Ejercicio,Serie,Peso,Unidad,Reps,Completada'];
    for (const tab of tabs) {
      for (const ex of tab.exercises) {
        ex.sets.forEach((s, idx) => {
          rows.push(
            `"${tab.label}","${ex.name}",${idx + 1},${s.weight || 0},${unit},${s.reps || 0},${s.done ? 'Si' : 'No'}`
          );
        });
      }
    }
    downloadBlob(
      `kinet-rutina-${new Date().toISOString().slice(0, 10)}.csv`,
      rows.join('\n'),
      'text/csv;charset=utf-8'
    );
    flashNotice('CSV descargado');
  };

  const handleExportJson = () => {
    const payload = {
      app: 'Kinet',
      exportedAt: new Date().toISOString(),
      profile,
      unit,
      templateKey,
      tabs,
      history,
    };
    downloadBlob(
      `kinet-respaldo-${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(payload, null, 2),
      'application/json'
    );
    flashNotice('Respaldo JSON descargado');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(currentSessionSummary);
      flashNotice('Resumen copiado');
    } catch {
      flashNotice('No se pudo copiar automáticamente');
    }
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as {
          profile?: KinetUserProfile;
          tabs?: GeneratedRoutineTab[];
          history?: SavedSessionRecord[];
          unit?: WeightUnit;
        };
        if (parsed.profile) setProfile((prev) => ({ ...prev, ...parsed.profile }));
        if (Array.isArray(parsed.tabs) && parsed.tabs.length > 0) {
          setTabs(parsed.tabs);
          setRoutineKey(parsed.tabs[0].key);
        }
        if (Array.isArray(parsed.history)) setHistory(parsed.history);
        if (parsed.unit === 'kg' || parsed.unit === 'lb') setUnit(parsed.unit);
        flashNotice('Respaldo importado');
      } catch {
        flashNotice('Archivo JSON inválido');
      }
    };
    reader.readAsText(file);
  };

  const handleFinishSession = () => {
    const completedExercises = exercises
      .filter((ex) => ex.sets.some((s) => s.done))
      .map((ex) => ex.name);

    const record: SavedSessionRecord = {
      id: `sess-${Date.now()}`,
      dateIso: new Date().toISOString(),
      routineLabel: currentTab.label,
      completedSets: stats.completedSets,
      volume: stats.volume,
      exercisesSummary: completedExercises,
    };

    setHistory((prev) => [record, ...prev]);

    updateCurrentExercises((list) =>
      list.map((ex) => {
        const doneSets = ex.sets.filter((s) => s.done);
        let nextRecord = ex.lastRecord;
        if (doneSets.length > 0) {
          const top = doneSets.reduce((best, curr) => {
            const bw = parseFloat(best.weight) || 0;
            const cw = parseFloat(curr.weight) || 0;
            return cw >= bw ? curr : best;
          }, doneSets[0]);
          const wNum = parseFloat(top.weight) || 0;
          nextRecord = wNum > 0 ? `${top.weight} ${unit} × ${top.reps}` : `BW × ${top.reps}`;
        }
        return {
          ...ex,
          lastRecord: nextRecord,
          sets: ex.sets.map((s) => ({ ...s, done: false })),
        };
      })
    );

    setRestLeft(0);
    setRestPaused(false);
    setActiveId(null);
  };

  const handleSavePhoto = (dataUrl: string, meta: string) => {
    setCheckInPhoto(dataUrl);
    setCheckInMeta(meta);
    try {
      localStorage.setItem(STORAGE_PHOTO, dataUrl);
      localStorage.setItem(STORAGE_PHOTO_META, meta);
    } catch {
      // Ignore
    }
  };

  const handleClearPhoto = () => {
    setCheckInPhoto(null);
    setCheckInMeta(null);
    try {
      localStorage.removeItem(STORAGE_PHOTO);
      localStorage.removeItem(STORAGE_PHOTO_META);
    } catch {
      // Ignore
    }
  };

  const navItems: {
    id: MainView;
    label: string;
    Icon: React.ComponentType<{ size?: number; className?: string }>;
  }[] = [
    { id: 'session', label: 'Sesión', Icon: WorkoutDuotoneIcon },
    { id: 'progress', label: 'Progreso', Icon: ProgressDuotoneIcon },
    { id: 'explore', label: 'Explorar', Icon: MapPinDuotoneIcon },
    { id: 'loads', label: 'Cargas', Icon: CalcDuotoneIcon },
    { id: 'community', label: 'Comunidad', Icon: CommunityDuotoneIcon },
    { id: 'profile', label: 'Perfil', Icon: UserDuotoneIcon },
  ];

  const userInitials = (profile.name || 'K')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const contentMaxWidth =
    mainView === 'explore' || mainView === 'community' || mainView === 'progress'
      ? 'max-w-[820px]'
      : 'max-w-[560px]';

  const renderSidebarNav = (isMobile = false) => (
    <div className="h-full flex flex-col justify-between p-3 pt-[68px]">
      <nav aria-label="Navegación principal" className="kinet-vnav-list">
        {navItems.map(({ id, label, Icon }) => {
          const active = mainView === id;
          return (
            <button
              key={id}
              type="button"
              aria-current={active ? 'page' : undefined}
              onMouseEnter={() => {
                if (id === 'explore') void import('./GymMapExplorer');
              }}
              onFocus={() => {
                if (id === 'explore') void import('./GymMapExplorer');
              }}
              onClick={() => {
                setMainView(id);
                if (isMobile) setMobileNavOpen(false);
              }}
              className={`kinet-vnav-item relative w-full flex items-center gap-3 min-h-[40px] px-3 rounded-xl text-[13.5px] font-medium transition-colors cursor-pointer ${
                active ? 'text-[#18181B]' : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={isMobile ? 'kinet-sidebar-pill-mobile' : 'kinet-sidebar-pill'}
                  transition={{ type: 'spring', stiffness: 520, damping: 36 }}
                  className="absolute inset-0 rounded-xl bg-white shadow-[0_1px_4px_rgba(15,23,42,0.06)] border border-[#EAECEF]"
                />
              )}
              <span
                className="kinet-nav-icon relative z-10"
                style={{ color: active ? activeAccent.hex : '#71717A' }}
              >
                <Icon size={20} />
              </span>
              <span className="relative z-10 truncate">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Sidebar Bottom: User Card + Quiet Brand Credit */}
      <div className="space-y-3 pt-4 border-t border-[#EAECEF]">
        <button
          type="button"
          onClick={() => {
            setMainView('profile');
            if (isMobile) setMobileNavOpen(false);
          }}
          className="w-full p-2 rounded-2xl border border-[#EAECEF] bg-white hover:border-[#D4D4D8] flex items-center gap-2.5 text-left transition-colors cursor-pointer"
        >
          <span className="w-8 h-8 rounded-xl overflow-hidden bg-[#F4F4F5] border border-[#EAECEF] flex items-center justify-center shrink-0 text-xs font-semibold text-[#18181B]">
            {profile.avatarUrl ? (
              <img src={profile.avatarUrl} alt={profile.name} className="w-full h-full object-cover" />
            ) : (
              userInitials
            )}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-[12.5px] font-medium text-[#18181B] truncate leading-tight">
              {profile.name || 'Atleta Kinet'}
            </span>
            <span className="block text-[10.5px] font-mono text-[#71717A] truncate mt-0.5">
              {GOAL_SHORT[profile.goal]} · {profile.daysPerWeek}d/sem
            </span>
          </span>
        </button>

        <div className="flex items-center justify-between px-1 text-[10px] font-mono text-[#A1A1AA]">
          <Link href="/welcome" className="hover:text-[#18181B] transition-colors">
            Portada
          </Link>
          <span>by ALVRYX</span>
        </div>
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={
          {
            '--kinet-accent': activeAccent.hex,
            '--kinet-accent-soft': activeAccent.soft,
          } as React.CSSProperties
        }
        className="relative min-h-[100svh] bg-white text-[#18181B] flex"
      >
        {/* Fixed-Coordinate Pinned Sidebar Toggle (@diegohaz/2124186265461707055) — never shifts position */}
        <button
          type="button"
          onClick={() => {
            if (window.innerWidth < 1024) {
              setMobileNavOpen((o) => !o);
            } else {
              setSidebarOpen((o) => !o);
            }
          }}
          aria-label="Mostrar u ocultar barra lateral"
          aria-expanded={sidebarOpen}
          className="fixed left-3.5 top-[max(14px,env(safe-area-inset-top))] z-40 w-9 h-9 rounded-xl border border-[#EAECEF] bg-white/95 text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] flex items-center justify-center shadow-[0_1px_4px_rgba(15,23,42,0.04)] transition-colors cursor-pointer"
        >
          <SidebarToggleIcon size={18} />
        </button>

        {/* Desktop Collapsible Left Sidebar (255ms smooth ease, zero layout jump on toggle) */}
        <motion.aside
          aria-label="Barra lateral de Kinet"
          initial={false}
          animate={{ width: sidebarOpen ? 228 : 0, opacity: sidebarOpen ? 1 : 0 }}
          transition={{ duration: 0.255, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block shrink-0 overflow-hidden border-r border-[#EAECEF] bg-[#FAFAFB]"
        >
          <div className="w-[228px] h-full min-h-[100svh] relative">
            <div className="absolute left-14 top-4">
              <KinetLogo size={26} showWordmark accentColor={activeAccent.hex} />
            </div>
            {renderSidebarNav(false)}
          </div>
        </motion.aside>

        {/* Mobile Drawer Sidebar */}
        <AnimatePresence>
          {mobileNavOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMobileNavOpen(false)}
                className="fixed inset-0 bg-black/20 backdrop-blur-[2px]"
              />
              <motion.aside
                initial={{ x: -260 }}
                animate={{ x: 0 }}
                exit={{ x: -260 }}
                transition={{ duration: 0.255, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 w-[252px] h-[100dvh] bg-[#FAFAFB] border-r border-[#EAECEF] shadow-xl"
              >
                <div className="absolute left-4 top-4 right-3 flex items-center justify-between">
                  <KinetLogo size={26} showWordmark accentColor={activeAccent.hex} />
                  <button
                    type="button"
                    aria-label="Cerrar menú"
                    onClick={() => setMobileNavOpen(false)}
                    className="w-8 h-8 rounded-lg border border-[#EAECEF] bg-white text-[#52525B] flex items-center justify-center cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                </div>
                {renderSidebarNav(true)}
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Aligned Top Bar */}
          <header className="w-full h-[64px] px-4 sm:px-8 border-b border-[#F1F3F5] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 pl-11 lg:pl-0">
              <div className={`flex items-center gap-3 ${sidebarOpen ? 'lg:hidden' : 'lg:flex lg:pl-11'}`}>
                <KinetLogo size={26} showWordmark={false} accentColor={activeAccent.hex} />
              </div>
              <h1 className="font-display text-[17px] font-semibold tracking-[-0.025em] text-[#18181B]">
                {VIEW_TITLES[mainView]}
              </h1>
              <AnimatePresence>
                {notice && (
                  <motion.span
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="hidden sm:inline-block text-[11px] font-mono text-[#52525B] bg-[#FAFAFB] border border-[#EAECEF] px-2.5 py-0.5 rounded-full"
                  >
                    {notice}
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-1.5">
              <RestTimerControl
                restPreset={restPreset}
                restLeft={restLeft}
                isPaused={restPaused}
                autoStart={autoStartRest}
                accentHex={activeAccent.hex}
                onStart={(sec) => {
                  setRestPaused(false);
                  setRestLeft(sec ?? restPreset);
                }}
                onTogglePause={() => setRestPaused((p) => !p)}
                onReset={() => {
                  setRestLeft(0);
                  setRestPaused(false);
                }}
                onAddSeconds={(delta) => setRestLeft((t) => Math.max(0, t + delta))}
                onSetPreset={(sec) => setRestPreset(sec)}
                onToggleAutoStart={() => setAutoStartRest((v) => !v)}
              />

              <KinetOptionsMenu
                unit={unit}
                onToggleUnit={handleToggleUnit}
                restPreset={restPreset}
                onSetRestPreset={setRestPreset}
                soundEnabled={soundEnabled}
                onToggleSound={() => setSoundEnabled((s) => !s)}
                activeTemplate={templateKey}
                onApplyTemplate={applyTemplate}
                onAddRoutineDay={handleAddRoutineDay}
                onExportCsv={handleExportCsv}
                onExportJson={handleExportJson}
                onCopySummary={handleCopySummary}
                onPrintPdf={() => window.print()}
                onImportJson={handleImportJson}
                onOpenInspector={() => setInspectorOpen((o) => !o)}
                onOpenProfile={() => setMainView('profile')}
                onReopenOnboarding={() => setShowOnboarding(true)}
                isGoogleConnected={profile.provider === 'google'}
                userEmail={profile.email}
                accentHex={activeAccent.hex}
              />
            </div>
          </header>

          {/* Instant micro-bar pulse on view switch */}
          <div className="h-[2px] w-full overflow-hidden bg-transparent -mt-[2px] pointer-events-none">
            <motion.div
              key={`bar-${mainView}`}
              initial={prefersReduced ? false : { scaleX: 0.15, opacity: 0.9 }}
              animate={{ scaleX: 1, opacity: 0 }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'left center', backgroundColor: activeAccent.hex }}
              className="h-full w-full"
            />
          </div>

          {/* Dynamic View Container — instant mount on click, inactive views completely unmounted */}
          <main id="main-content" className="flex-1 px-5 sm:px-8 py-6 sm:py-8">
            <div className={`${contentMaxWidth} mx-auto transition-[max-width] duration-200`}>
              {mainView === 'progress' && (
                <motion.div
                  key="view-progress"
                  initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.994 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 34, mass: 0.7 }}
                >
                  <KinetProgressMap
                    routineLabel={currentTab.label}
                    exercises={exercises}
                    history={history}
                    unit={unit}
                    accentHex={activeAccent.hex}
                    completedSets={stats.completedSets}
                    totalSets={stats.totalSets}
                    volume={stats.volume}
                  />
                </motion.div>
              )}

              {mainView === 'explore' && (
                <motion.div
                  key="view-explore"
                  initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.994 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 34, mass: 0.7 }}
                >
                  <GymMapExplorer accentHex={activeAccent.hex} />
                </motion.div>
              )}

              {mainView === 'loads' && (
                <motion.div
                  key="view-loads"
                  initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.994 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 34, mass: 0.7 }}
                >
                  <KinetCalculators
                    unit={unit}
                    accentHex={activeAccent.hex}
                    exercises={calculatorExercises}
                    onApplyWeightToExercise={handleApplyWeightFromLoads}
                  />
                </motion.div>
              )}

              {mainView === 'community' && (
                <motion.div
                  key="view-community"
                  initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.994 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 34, mass: 0.7 }}
                >
                  <KinetCommunityView
                    profile={profile}
                    accentHex={activeAccent.hex}
                    currentSessionSummary={currentSessionSummary}
                  />
                </motion.div>
              )}

              {mainView === 'profile' && (
                <motion.div
                  key="view-profile"
                  initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.994 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 34, mass: 0.7 }}
                >
                  <KinetProfileView
                    profile={profile}
                    unit={unit}
                    accentHex={activeAccent.hex}
                    onUpdateProfile={setProfile}
                    onGeneratePlan={handleGeneratePlanFromProfile}
                  />
                </motion.div>
              )}

              {mainView === 'session' && (
                <motion.div
                  key="view-session"
                  initial={prefersReduced ? false : { opacity: 0, y: 6, scale: 0.994 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 480, damping: 34, mass: 0.7 }}
                  className="space-y-5"
                >
                    {/* Dynamic Personalized Greeting & Focus Strip (Warm Diffused Gradient Typography) */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5 pb-1">
                      <div className="min-w-0">
                        <p className="font-display text-[19px] sm:text-[21px] font-semibold tracking-[-0.03em] leading-tight truncate">
                          <span className="kinet-gradient-greeting">
                            {profile.name && profile.name !== 'Atleta Kinet'
                              ? `Hola, ${profile.name}`
                              : 'Hola, Atleta'}
                          </span>
                          <span className="font-sans text-[12px] text-[#9CA3AF] font-normal ml-2">
                            {profile.goal === 'strength'
                              ? 'Enfoque Fuerza'
                              : profile.goal === 'endurance'
                              ? 'Enfoque Resistencia'
                              : profile.goal === 'health'
                              ? 'Salud y equilibrio'
                              : 'Hipertrofia'}{' '}
                            · {profile.daysPerWeek}d/sem
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {profile.goal === 'strength' ? (
                          <button
                            type="button"
                            onClick={() => setMainView('loads')}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAFAFB] border border-[#EAECEF] text-[11px] font-medium text-[#52525B] hover:text-[#18181B] hover:bg-white transition-colors cursor-pointer"
                          >
                            <PlatesDuotoneIcon size={14} />
                            <span>Calcular discos / 1RM</span>
                          </button>
                        ) : profile.equipment === 'full_gym' ? (
                          <button
                            type="button"
                            onClick={() => setMainView('explore')}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FAFAFB] border border-[#EAECEF] text-[11px] font-medium text-[#52525B] hover:text-[#18181B] hover:bg-white transition-colors cursor-pointer"
                          >
                            <MapPinDuotoneIcon size={14} />
                            <span>Gimnasios cerca</span>
                          </button>
                        ) : null}
                        <button
                          type="button"
                          onClick={() => setShowOnboarding(true)}
                          className="px-2.5 py-1 rounded-full text-[11px] text-[#71717A] hover:text-[#18181B] hover:bg-[#FAFAFB] transition-colors cursor-pointer"
                        >
                          Ajustar inicio
                        </button>
                      </div>
                    </div>

                    {/* Routine Tabs + Quick Functions Toolbar + Continuous Progress Line */}
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <div className="flex items-center gap-1.5 max-w-full overflow-x-auto">
                          <div
                            role="tablist"
                            aria-label="Rutinas de entrenamiento"
                            className="kinet-tab-row inline-flex items-center p-1 rounded-full bg-[#FAFAFB] border border-[#EAECEF]"
                          >
                            {tabs.map((tab) => {
                              const selected = currentTab.key === tab.key;
                              return (
                                <button
                                  key={tab.key}
                                  type="button"
                                  role="tab"
                                  aria-selected={selected}
                                  onClick={() => {
                                    setRoutineKey(tab.key);
                                    setActiveId(null);
                                  }}
                                  className={`kinet-tab-btn relative min-h-[34px] px-3.5 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                                    selected ? 'text-[#18181B]' : 'text-[#71717A] hover:text-[#18181B]'
                                  }`}
                                >
                                  {selected && (
                                    <motion.span
                                      layoutId="kinet-routine-pill"
                                      transition={SPRING_PILL}
                                      className="absolute inset-0 rounded-full bg-white shadow-[0_1px_4px_rgba(15,23,42,0.08)]"
                                    />
                                  )}
                                  <span className="relative z-10">{tab.label}</span>
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={handleAddRoutineDay}
                            aria-label="Añadir día de rutina"
                            title="Añadir día"
                            className="w-[34px] h-[34px] rounded-full border border-[#EAECEF] bg-[#FAFAFB] text-[#71717A] hover:text-[#18181B] hover:bg-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                          >
                            <Plus size={14} aria-hidden="true" />
                          </button>
                        </div>

                        {/* Quick-action tools above the workout table */}
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <button
                            type="button"
                            onClick={() => setSessionTimerRunning((r) => !r)}
                            onDoubleClick={() => {
                              setSessionTimerRunning(false);
                              setSessionElapsed(0);
                            }}
                            title="Cronómetro de sesión (doble clic para reiniciar)"
                            style={
                              sessionTimerRunning
                                ? { borderColor: activeAccent.hex, color: activeAccent.hex }
                                : undefined
                            }
                            className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11.5px] font-mono text-[#52525B] transition-colors cursor-pointer tabular-nums"
                          >
                            <StopwatchDuotoneIcon size={14} />
                            <span>
                              {String(Math.floor(sessionElapsed / 60)).padStart(2, '0')}:
                              {String(sessionElapsed % 60).padStart(2, '0')}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setMainView('loads')}
                            title="Abrir discos por lado y cargas"
                            className="inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11.5px] font-medium text-[#52525B] hover:text-[#18181B] transition-colors cursor-pointer"
                          >
                            <PlatesDuotoneIcon size={14} />
                            <span className="hidden sm:inline">Discos</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowNoteBar((v) => !v)}
                            title="Nota rápida del día"
                            className={`inline-flex items-center gap-1.5 min-h-[32px] px-2.5 rounded-full border text-[11.5px] font-medium transition-colors cursor-pointer ${
                              showNoteBar || Boolean(dayNotes[currentTab.key])
                                ? 'border-[#18181B] bg-white text-[#18181B]'
                                : 'border-[#EAECEF] bg-[#FAFAFB] text-[#52525B] hover:bg-white hover:text-[#18181B]'
                            }`}
                          >
                            <NoteDuotoneIcon size={14} />
                            <span className="hidden sm:inline">Nota</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setExpandAll((e) => !e)}
                            title={expandAll ? 'Contraer ejercicios' : 'Expandir todos los ejercicios'}
                            className={`inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-full border text-[11.5px] font-medium transition-colors cursor-pointer ${
                              expandAll
                                ? 'border-[#18181B] bg-[#18181B] text-white'
                                : 'border-[#EAECEF] bg-[#FAFAFB] text-[#52525B] hover:bg-white hover:text-[#18181B]'
                            }`}
                          >
                            <ChevronsUpDown size={13} aria-hidden="true" />
                            <span className="hidden sm:inline">{expandAll ? 'Compactar' : 'Expandir'}</span>
                          </button>

                          {stats.completedSets > 0 && (
                            <button
                              type="button"
                              onClick={resetSession}
                              className="inline-flex items-center gap-1 min-h-[32px] px-2.5 rounded-full text-[11.5px] font-mono text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer shrink-0"
                            >
                              <RotateCcw size={12} aria-hidden="true" />
                              <span>Reiniciar</span>
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Collapsible Day Note Input */}
                      <AnimatePresence initial={false}>
                        {showNoteBar && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.18 }}
                            className="overflow-hidden"
                          >
                            <div className="flex items-center gap-2 p-2 rounded-[14px] border border-[#EAECEF] bg-[#FAFAFB]">
                              <NoteDuotoneIcon size={15} className="text-[#71717A] ml-1.5" />
                              <input
                                type="text"
                                aria-label={`Nota para ${currentTab.label}`}
                                value={dayNotes[currentTab.key] ?? ''}
                                onChange={(e) =>
                                  setDayNotes((prev) => ({
                                    ...prev,
                                    [currentTab.key]: e.target.value,
                                  }))
                                }
                                placeholder={`Nota de ${currentTab.label}: energía, técnica o meta de hoy…`}
                                className="flex-1 bg-transparent text-xs text-[#18181B] placeholder:text-[#A1A1AA] focus:outline-none py-1"
                              />
                              {dayNotes[currentTab.key] && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDayNotes((prev) => ({ ...prev, [currentTab.key]: '' }))
                                  }
                                  className="text-[11px] text-[#71717A] hover:text-[#18181B] px-2 cursor-pointer"
                                >
                                  Limpiar
                                </button>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="relative space-y-2 px-0.5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#71717A]">
                          <span className="inline-flex items-center gap-1.5">
                            <span>
                              {stats.completedSets}/{stats.totalSets} series ·
                            </span>
                            <button
                              type="button"
                              onClick={() => setShowVolumePopover((v) => !v)}
                              className="underline decoration-dotted underline-offset-4 decoration-[#A1A1AA] hover:text-[#18181B] transition-colors cursor-pointer tabular-nums"
                              title="Ver desglose de volumen por ejercicio"
                            >
                              {stats.volume.toLocaleString('es-ES')} {unit}
                            </button>
                          </span>
                          <span style={{ color: stats.percent > 0 ? activeAccent.hex : '#9CA3AF' }}>
                            {stats.percent}%
                          </span>
                        </div>

                        {/* Synced Segmented Volume Breakdown Popover (@Jamie_Merrill) */}
                        <AnimatePresence>
                          {showVolumePopover && (
                            <motion.div
                              initial={{ opacity: 0, y: -4, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -4, scale: 0.98 }}
                              transition={{ duration: 0.16 }}
                              className="kinet-glass-satin p-3.5 rounded-[16px] space-y-2.5"
                            >
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                                  Desglose por ejercicio
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setShowVolumePopover(false)}
                                  className="text-[11px] text-[#71717A] hover:text-[#18181B] cursor-pointer"
                                >
                                  Cerrar
                                </button>
                              </div>
                              {(() => {
                                const PALETTE = [activeAccent.hex, '#2563EB', '#059669', '#D97706', '#7C3AED', '#52525B'];
                                const breakdown = exercises.map((ex, idx) => {
                                  const planned = ex.sets.reduce((sum, s) => {
                                    const w = parseFloat(s.weight) || 0;
                                    const r = parseFloat(s.reps) || 0;
                                    return sum + w * r;
                                  }, 0);
                                  return {
                                    id: ex.id,
                                    name: ex.name,
                                    volume: Math.round(planned),
                                    color: PALETTE[idx % PALETTE.length],
                                  };
                                });
                                const totalPlanned = breakdown.reduce((a, b) => a + b.volume, 0) || 1;
                                return (
                                  <>
                                    <div className="h-2.5 w-full rounded-full bg-[#F1F3F5] overflow-hidden flex gap-[2px]">
                                      {breakdown.map((b) => (
                                        <span
                                          key={b.id}
                                          onMouseEnter={() => setHoveredExSegment(b.id)}
                                          onMouseLeave={() => setHoveredExSegment(null)}
                                          style={{
                                            width: `${Math.max(4, (b.volume / totalPlanned) * 100)}%`,
                                            backgroundColor: b.color,
                                            opacity: hoveredExSegment && hoveredExSegment !== b.id ? 0.35 : 1,
                                          }}
                                          className="h-full transition-opacity cursor-pointer"
                                        />
                                      ))}
                                    </div>
                                    <div className="space-y-1">
                                      {breakdown.map((b) => (
                                        <div
                                          key={b.id}
                                          onMouseEnter={() => setHoveredExSegment(b.id)}
                                          onMouseLeave={() => setHoveredExSegment(null)}
                                          className={`flex items-center justify-between text-[11.5px] px-1.5 py-0.5 rounded-lg transition-colors ${
                                            hoveredExSegment === b.id ? 'bg-[#F4F4F5] text-[#18181B]' : 'text-[#52525B]'
                                          }`}
                                        >
                                          <span className="inline-flex items-center gap-2 truncate">
                                            <span
                                              style={{ backgroundColor: b.color }}
                                              className="w-2 h-2 rounded-full shrink-0"
                                            />
                                            <span className="truncate">{b.name}</span>
                                          </span>
                                          <span className="font-mono text-[10.5px] tabular-nums shrink-0">
                                            {b.volume.toLocaleString('es-ES')} {unit}
                                          </span>
                                        </div>
                                      ))}
                                    </div>
                                  </>
                                );
                              })()}
                            </motion.div>
                          )}
                        </AnimatePresence>
                        <div
                          role="progressbar"
                          aria-valuenow={stats.percent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-label="Progreso de la sesión"
                          className="h-[3px] w-full rounded-full bg-[#F1F3F5] overflow-hidden"
                        >
                          <motion.div
                            initial={false}
                            animate={{ scaleX: stats.percent / 100 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                            style={{
                              transformOrigin: 'left center',
                              backgroundColor: activeAccent.hex,
                            }}
                            className="h-full w-full rounded-full"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Card-Splitting Accordion */}
                    {exercises.length === 0 ? (
                      <div className="p-8 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] text-center space-y-3">
                        <p className="text-sm text-[#52525B]">
                          No hay ejercicios en <strong>{currentTab.label}</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={() => handleGeneratePlanFromProfile(profile)}
                          className="inline-flex items-center gap-1.5 min-h-[38px] px-4 rounded-full bg-[#18181B] text-white text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          <RotateCcw size={13} aria-hidden="true" />
                          <span>Generar plan desde tu perfil</span>
                        </button>
                      </div>
                    ) : (
                      <div className="w-full" role="region" aria-label="Ejercicios de la sesión">
                        {exercises.map((ex, idx) => {
                          const isOpen = expandAll || idx === activeIndex;
                          const isGroupStart = expandAll || idx === 0 || isOpen || idx === activeIndex + 1;
                          const isGroupEnd =
                            expandAll || idx === exercises.length - 1 || isOpen || idx === activeIndex - 1;
                          const hasSplitAbove = idx > 0 && (expandAll || isOpen || idx === activeIndex + 1);

                          const doneCount = ex.sets.filter((s) => s.done).length;
                          const allDone = ex.sets.length > 0 && doneCount === ex.sets.length;

                          const topRadius = isGroupStart ? 18 : 0;
                          const bottomRadius = isGroupEnd ? 18 : 0;

                          return (
                            <motion.div
                              key={ex.id}
                              initial={false}
                              animate={{
                                marginTop: hasSplitAbove ? 12 : 0,
                                borderTopLeftRadius: topRadius,
                                borderTopRightRadius: topRadius,
                                borderBottomLeftRadius: bottomRadius,
                                borderBottomRightRadius: bottomRadius,
                                backgroundColor: isOpen ? '#FFFFFF' : '#FAFAFB',
                                borderColor: isOpen ? '#DCDFE4' : '#EAECEF',
                                boxShadow: isOpen
                                  ? '0 6px 24px rgba(15, 23, 42, 0.055), 0 1px 3px rgba(15, 23, 42, 0.03)'
                                  : isGroupEnd
                                  ? '0 2px 8px rgba(15, 23, 42, 0.03)'
                                  : '0 0 0 rgba(0, 0, 0, 0)',
                              }}
                              transition={transition}
                              style={{
                                borderTopWidth: isGroupStart ? 1 : 0,
                                borderBottomWidth: isGroupEnd ? 1 : 0,
                                borderLeftWidth: 1,
                                borderRightWidth: 1,
                                borderStyle: 'solid',
                              }}
                              className="overflow-hidden"
                            >
                              <button
                                type="button"
                                id={`kinet-trigger-${ex.id}`}
                                aria-expanded={isOpen}
                                aria-controls={`kinet-panel-${ex.id}`}
                                onClick={() => setActiveId(isOpen ? null : ex.id)}
                                className={`w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#18181B] ${
                                  isOpen ? 'hover:bg-[#FAFAFB]' : 'hover:bg-[#F3F4F6]'
                                }`}
                              >
                                <span className="flex items-center gap-3.5 min-w-0">
                                  <span
                                    style={
                                      allDone
                                        ? {
                                            backgroundColor: activeAccent.hex,
                                            borderColor: activeAccent.hex,
                                          }
                                        : undefined
                                    }
                                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                                      allDone
                                        ? 'text-white'
                                        : 'border-[#D4D4D8] text-transparent'
                                    }`}
                                  >
                                    <Check size={11} strokeWidth={2.5} aria-hidden="true" />
                                  </span>
                                  <span
                                    className={`font-sans text-[15px] font-medium tracking-[-0.015em] truncate ${
                                      allDone ? 'text-[#71717A] line-through' : 'text-[#18181B]'
                                    }`}
                                  >
                                    {ex.name}
                                  </span>
                                </span>

                                <span className="flex items-center gap-3 shrink-0">
                                  <span
                                    style={
                                      doneCount > 0 && !allDone
                                        ? { color: activeAccent.hex }
                                        : undefined
                                    }
                                    className="font-mono text-[11px] text-[#71717A]"
                                  >
                                    {doneCount}/{ex.sets.length}
                                  </span>
                                  <motion.span
                                    aria-hidden="true"
                                    animate={{ rotate: isOpen ? 180 : 0 }}
                                    transition={transition}
                                    className="text-[#9CA3AF] flex items-center justify-center"
                                  >
                                    <ChevronDown size={17} strokeWidth={1.7} />
                                  </motion.span>
                                </span>
                              </button>

                              <AnimatePresence initial={false}>
                                {isOpen && (
                                  <motion.div
                                    id={`kinet-panel-${ex.id}`}
                                    role="region"
                                    aria-labelledby={`kinet-trigger-${ex.id}`}
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={transition}
                                    className="overflow-hidden"
                                  >
                                    <div className="px-5 pb-5 pt-1 space-y-3.5">
                                      <div className="flex items-center justify-between gap-2 text-xs text-[#71717A]">
                                        <span>Última marca: {ex.lastRecord}</span>
                                        <div className="flex items-center gap-1">
                                          <button
                                            type="button"
                                            disabled={idx === 0}
                                            onClick={() => moveExercise(ex.id, -1)}
                                            aria-label={`Subir ${ex.name}`}
                                            className="p-1 rounded text-[#9CA3AF] hover:text-[#18181B] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
                                          >
                                            <ArrowUp size={13} aria-hidden="true" />
                                          </button>
                                          <button
                                            type="button"
                                            disabled={idx === exercises.length - 1}
                                            onClick={() => moveExercise(ex.id, 1)}
                                            aria-label={`Bajar ${ex.name}`}
                                            className="p-1 rounded text-[#9CA3AF] hover:text-[#18181B] disabled:opacity-30 transition-colors cursor-pointer disabled:cursor-default"
                                          >
                                            <ArrowDown size={13} aria-hidden="true" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => removeExercise(ex.id)}
                                            aria-label={`Eliminar ${ex.name}`}
                                            className="p-1 rounded text-[#9CA3AF] hover:text-[#18181B] transition-colors cursor-pointer"
                                          >
                                            <Trash2 size={13} aria-hidden="true" />
                                          </button>
                                        </div>
                                      </div>

                                      <input
                                        type="text"
                                        value={ex.note ?? ''}
                                        onChange={(e) =>
                                          updateExercise(ex.id, (curr) => ({
                                            ...curr,
                                            note: e.target.value,
                                          }))
                                        }
                                        placeholder="Nota rápida (ej. asiento nivel 4, pausa abajo…)"
                                        aria-label={`Nota para ${ex.name}`}
                                        className="w-full min-h-[34px] px-3 rounded-xl border border-[#F1F3F5] bg-[#FAFAFB] text-xs text-[#52525B] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#DCDFE4] focus:outline-none transition-colors"
                                      />

                                      <div className="grid grid-cols-[28px_1fr_1fr_44px] gap-2.5 items-center font-mono text-[10px] uppercase tracking-[0.08em] text-[#9CA3AF] px-0.5">
                                        <span>Set</span>
                                        <span>Peso ({unit})</span>
                                        <span>Reps</span>
                                        <span className="text-center">Ok</span>
                                      </div>

                                      <div className="space-y-2">
                                        {ex.sets.map((s, sIdx) => (
                                          <div
                                            key={s.id}
                                            className="grid grid-cols-[28px_1fr_1fr_44px] gap-2.5 items-center"
                                          >
                                            <button
                                              type="button"
                                              onClick={() => removeSet(ex.id, s.id)}
                                              title="Tocar para quitar serie"
                                              className="font-mono text-xs text-[#71717A] hover:text-[#18181B] text-left cursor-pointer"
                                            >
                                              {sIdx + 1}
                                            </button>

                                            <input
                                              type="text"
                                              inputMode="decimal"
                                              aria-label={`Peso serie ${sIdx + 1} de ${ex.name}`}
                                              value={s.weight}
                                              onChange={(e) =>
                                                updateSetField(ex.id, s.id, 'weight', e.target.value)
                                              }
                                              className={`w-full min-h-[42px] px-3 rounded-xl border text-[16px] sm:text-sm font-mono transition-colors ${
                                                s.done
                                                  ? 'bg-[#FAFAFB] border-[#EAECEF] text-[#71717A]'
                                                  : 'bg-white border-[#E5E7EB] text-[#18181B] focus:border-[#18181B] focus:outline-none'
                                              }`}
                                            />

                                            <input
                                              type="text"
                                              inputMode="numeric"
                                              aria-label={`Repeticiones serie ${sIdx + 1} de ${ex.name}`}
                                              value={s.reps}
                                              onChange={(e) =>
                                                updateSetField(ex.id, s.id, 'reps', e.target.value)
                                              }
                                              className={`w-full min-h-[42px] px-3 rounded-xl border text-[16px] sm:text-sm font-mono transition-colors ${
                                                s.done
                                                  ? 'bg-[#FAFAFB] border-[#EAECEF] text-[#71717A]'
                                                  : 'bg-white border-[#E5E7EB] text-[#18181B] focus:border-[#18181B] focus:outline-none'
                                              }`}
                                            />

                                            <motion.button
                                              type="button"
                                              whileTap={{ scale: 0.9 }}
                                              animate={s.done ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                                              transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                                              aria-label={
                                                s.done
                                                  ? `Desmarcar serie ${sIdx + 1}`
                                                  : `Completar serie ${sIdx + 1}`
                                              }
                                              aria-pressed={s.done}
                                              onClick={() => toggleSetDone(ex.id, s.id)}
                                              style={
                                                s.done
                                                  ? {
                                                      backgroundColor: activeAccent.hex,
                                                      borderColor: activeAccent.hex,
                                                      color: '#FFFFFF',
                                                    }
                                                  : undefined
                                              }
                                              className={`w-[44px] h-[42px] rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                                                s.done
                                                  ? 'shadow-sm'
                                                  : 'bg-[#FAFAFB] border-[#E5E7EB] text-[#9CA3AF] hover:border-[#18181B] hover:text-[#18181B]'
                                              }`}
                                            >
                                              <Check size={16} strokeWidth={2.3} aria-hidden="true" />
                                            </motion.button>
                                          </div>
                                        ))}
                                      </div>

                                      <div className="pt-1 flex items-center justify-between">
                                        <button
                                          type="button"
                                          onClick={() => addSet(ex.id)}
                                          className="inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg text-xs font-medium text-[#52525B] hover:text-[#18181B] hover:bg-[#F4F4F5] transition-colors cursor-pointer"
                                        >
                                          <Plus size={14} aria-hidden="true" />
                                          <span>Añadir serie</span>
                                        </button>

                                        <button
                                          type="button"
                                          onClick={() => setMainView('loads')}
                                          className="text-xs font-medium text-[#71717A] hover:text-[#18181B] transition-colors cursor-pointer"
                                        >
                                          Calcular discos →
                                        </button>
                                      </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                          );
                        })}
                      </div>
                    )}

                    {/* Inline Add Exercise */}
                    {!addingExercise ? (
                      <button
                        type="button"
                        onClick={() => setAddingExercise(true)}
                        className="w-full min-h-[46px] rounded-[16px] border border-dashed border-[#E4E4E7] text-[13px] font-medium text-[#71717A] hover:text-[#18181B] hover:border-[#D4D4D8] hover:bg-[#FAFAFB] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Plus size={15} aria-hidden="true" />
                        <span>Añadir ejercicio</span>
                      </button>
                    ) : (
                      <form
                        onSubmit={handleAddExercise}
                        className="p-2 rounded-[16px] border border-[#E4E4E7] bg-[#FAFAFB] flex items-center gap-2"
                      >
                        <input
                          type="text"
                          autoFocus
                          placeholder="Nombre del ejercicio (ej. Remo en máquina)"
                          value={newExerciseName}
                          onChange={(e) => setNewExerciseName(e.target.value)}
                          className="flex-1 min-h-[40px] px-3 bg-white rounded-xl border border-[#EAECEF] text-[16px] sm:text-sm text-[#18181B] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#18181B]"
                        />
                        <button
                          type="submit"
                          style={{ backgroundColor: activeAccent.hex }}
                          className="min-h-[40px] px-4 rounded-xl text-white text-xs font-medium hover:opacity-90 transition-opacity cursor-pointer"
                        >
                          Añadir
                        </button>
                        <button
                          type="button"
                          aria-label="Cancelar"
                          onClick={() => {
                            setAddingExercise(false);
                            setNewExerciseName('');
                          }}
                          className="w-[40px] h-[40px] rounded-xl border border-[#EAECEF] bg-white text-[#71717A] hover:text-[#18181B] flex items-center justify-center cursor-pointer"
                        >
                          <X size={15} aria-hidden="true" />
                        </button>
                      </form>
                    )}

                    <AnimatePresence>
                      {stats.completedSets > 0 && (
                        <FinishSessionBar
                          completedSets={stats.completedSets}
                          totalSets={stats.totalSets}
                          volume={stats.volume}
                          onFinish={handleFinishSession}
                        />
                      )}
                    </AnimatePresence>

                    {/* Active Session Widgets: Energy, Next Set Quick-Complete, PRs & Recent Activity */}
                    <div className="pt-2 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* 1. Energy & Readiness Selector */}
                        <div className="p-4 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] space-y-2.5">
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                              Energía de hoy
                            </span>
                            <span className="font-mono text-[10.5px] text-[#52525B] capitalize">
                              {energyLevel}
                            </span>
                          </div>
                          <div className="grid grid-cols-4 gap-1.5">
                            {(
                              [
                                { id: 'baja', label: 'Baja' },
                                { id: 'normal', label: 'Bien' },
                                { id: 'alta', label: 'Alta' },
                                { id: 'tope', label: 'A tope' },
                              ] as const
                            ).map((lvl) => {
                              const active = energyLevel === lvl.id;
                              return (
                                <button
                                  key={lvl.id}
                                  type="button"
                                  onClick={() => setEnergyLevel(lvl.id)}
                                  style={
                                    active
                                      ? {
                                          backgroundColor: activeAccent.hex,
                                          borderColor: activeAccent.hex,
                                          color: '#FFFFFF',
                                        }
                                      : undefined
                                  }
                                  className={`py-1.5 rounded-xl border text-[11px] font-medium transition-all cursor-pointer ${
                                    active
                                      ? ''
                                      : 'bg-white border-[#EAECEF] text-[#52525B] hover:border-[#D4D4D8]'
                                  }`}
                                >
                                  {lvl.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* 2. Next Pending Exercise Quick Action */}
                        {(() => {
                          const nextEx = exercises.find((ex) => ex.sets.some((s) => !s.done));
                          const nextSet = nextEx?.sets.find((s) => !s.done);
                          return (
                            <div className="p-4 rounded-[18px] border border-[#EAECEF] bg-[#FAFAFB] flex flex-col justify-between gap-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                                  {nextEx ? 'Siguiente serie' : 'Sesión completa'}
                                </span>
                                <span className="font-mono text-[10.5px] text-[#71717A] tabular-nums">
                                  {history.length} guardadas
                                </span>
                              </div>
                              {nextEx && nextSet ? (
                                <div className="flex items-center justify-between gap-2">
                                  <div className="min-w-0">
                                    <p className="text-xs font-medium text-[#18181B] truncate">
                                      {nextEx.name}
                                    </p>
                                    <p className="font-mono text-[11px] text-[#71717A]">
                                      {nextSet.weight || '0'} {unit} × {nextSet.reps || '0'} reps
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setActiveId(nextEx.id);
                                      toggleSetDone(nextEx.id, nextSet.id);
                                    }}
                                    style={{ backgroundColor: activeAccent.hex }}
                                    className="kinet-tactile-btn px-3.5 py-1.5 rounded-full text-white text-[11.5px] font-medium cursor-pointer shrink-0"
                                  >
                                    Completar
                                  </button>
                                </div>
                              ) : (
                                <div className="flex items-center justify-between gap-2">
                                  <p className="text-xs text-[#52525B]">
                                    ¡Todas las series listas!
                                  </p>
                                  <button
                                    type="button"
                                    onClick={() => setMainView('community')}
                                    className="px-3 py-1.5 rounded-full bg-[#18181B] text-white text-[11.5px] font-medium hover:opacity-90 transition-opacity cursor-pointer shrink-0"
                                  >
                                    Compartir
                                  </button>
                                </div>
                              )}
                            </div>
                          );
                        })()}
                      </div>

                      {/* 3. Recent Sessions & Inline RPE Rating Morph (@Jamie_Merrill) */}
                      <div className="p-4 rounded-[18px] border border-[#EAECEF] bg-white space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="min-w-0">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                              Historial y progreso local
                            </span>
                            <p className="text-xs text-[#52525B] mt-0.5 truncate">
                              {history.length > 0
                                ? `Última: ${history[0].routineLabel} · ${history[0].volume.toLocaleString('es-ES')} ${unit} (${history[0].completedSets} series)`
                                : 'Guarda tu primera sesión para ver tu historial, volumen y check-in visual.'}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <button
                              type="button"
                              onClick={() => {
                                setRatingOpen((v) => !v);
                                setRatingSaved(false);
                              }}
                              className="px-3 py-1.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11.5px] font-medium text-[#18181B] transition-colors cursor-pointer"
                            >
                              {ratingSaved ? `RPE ${sessionRating}/5 ✓` : 'Calificar sesión'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setInspectorOpen(true)}
                              className="px-3 py-1.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11.5px] font-medium text-[#18181B] transition-colors cursor-pointer"
                            >
                              Historial y fotos
                            </button>
                            <button
                              type="button"
                              onClick={() => setMainView('community')}
                              className="px-3 py-1.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11.5px] font-medium text-[#52525B] hover:text-[#18181B] transition-colors cursor-pointer"
                            >
                              Comunidad
                            </button>
                          </div>
                        </div>

                        <AnimatePresence initial={false}>
                          {ratingOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.18 }}
                              className="overflow-hidden"
                            >
                              <div className="pt-2.5 border-t border-[#F1F3F5] flex flex-wrap items-center justify-between gap-2.5">
                                <div className="flex items-center gap-1.5">
                                  {[
                                    { n: 1, label: 'Suave' },
                                    { n: 2, label: 'Ligera' },
                                    { n: 3, label: 'Media' },
                                    { n: 4, label: 'Fuerte' },
                                    { n: 5, label: 'Máxima' },
                                  ].map((item) => {
                                    const active = sessionRating === item.n;
                                    return (
                                      <button
                                        key={item.n}
                                        type="button"
                                        onClick={() => setSessionRating(item.n)}
                                        style={
                                          active
                                            ? {
                                                backgroundColor: activeAccent.hex,
                                                borderColor: activeAccent.hex,
                                                color: '#FFFFFF',
                                              }
                                            : undefined
                                        }
                                        className={`px-2.5 py-1 rounded-xl border text-[11px] font-medium transition-all cursor-pointer ${
                                          active
                                            ? ''
                                            : 'bg-[#FAFAFB] border-[#EAECEF] text-[#52525B] hover:bg-white'
                                        }`}
                                      >
                                        {item.n} · {item.label}
                                      </button>
                                    );
                                  })}
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => setRatingOpen(false)}
                                    className="px-2.5 py-1 rounded-full text-[11px] text-[#71717A] hover:text-[#18181B] cursor-pointer"
                                  >
                                    Cancelar
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setRatingSaved(true);
                                      setRatingOpen(false);
                                      flashNotice(`Esfuerzo RPE ${sessionRating}/5 guardado`);
                                    }}
                                    className="px-3 py-1 rounded-full bg-[#18181B] text-white text-[11px] font-medium hover:opacity-90 cursor-pointer"
                                  >
                                    Guardar
                                  </button>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                )}
            </div>
          </main>
        </div>

        {/* Dynamically loaded Inspector — unmounted when closed */}
        <AnimatePresence>
          {inspectorOpen && (
            <SessionInspector
              open={inspectorOpen}
              docked={inspectorDocked}
              onToggleDocked={() => setInspectorDocked((d) => !d)}
              onClose={() => setInspectorOpen(false)}
              history={history}
              onClearHistory={() => setHistory([])}
              accentId={accentId}
              onSelectAccent={setAccentId}
              checkInPhoto={checkInPhoto}
              checkInMeta={checkInMeta}
              onSavePhoto={handleSavePhoto}
              onClearPhoto={handleClearPhoto}
              onRestoreDefaultRoutine={() => handleGeneratePlanFromProfile(profile)}
            />
          )}
        </AnimatePresence>

        {/* Dynamically loaded Welcome Questions — unmounted when done */}
        <AnimatePresence>
          {showOnboarding && (
            <KinetOnboarding
              accentHex={activeAccent.hex}
              initialName={profile.name}
              initialGoal={profile.goal}
              initialLevel={profile.level}
              initialDays={profile.daysPerWeek}
              initialEquipment={profile.equipment}
              initialUnit={unit}
              initialRest={restPreset}
              onComplete={handleCompleteOnboarding}
              onSkip={handleSkipOnboarding}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
