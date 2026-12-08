import type { WeightUnit } from './KinetOptionsMenu';

export type FitnessGoal = 'hypertrophy' | 'strength' | 'endurance' | 'health';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type EquipmentMode = 'full_gym' | 'dumbbells' | 'bodyweight';

export interface KinetUserProfile {
  name: string;
  handle: string;
  email?: string;
  provider?: 'local' | 'google';
  avatarUrl: string | null;
  goal: FitnessGoal;
  level: ExperienceLevel;
  daysPerWeek: 2 | 3 | 4 | 5;
  equipment: EquipmentMode;
  bodyWeight: string;
  discoverySource: string;
}

export interface GeneratedSet {
  id: string;
  weight: string;
  reps: string;
  done: boolean;
}

export interface GeneratedExercise {
  id: string;
  name: string;
  lastRecord: string;
  note?: string;
  sets: GeneratedSet[];
}

export interface GeneratedRoutineTab {
  key: string;
  label: string;
  exercises: GeneratedExercise[];
}

export const DEFAULT_USER_PROFILE: KinetUserProfile = {
  name: 'Atleta Kinet',
  handle: '@atleta',
  avatarUrl: null,
  goal: 'hypertrophy',
  level: 'intermediate',
  daysPerWeek: 3,
  equipment: 'full_gym',
  bodyWeight: '72',
  discoverySource: 'x_twitter',
};

function makeSets(prefix: string, weightKg: number, reps: string, count: number, unit: WeightUnit): GeneratedSet[] {
  const w =
    weightKg <= 0
      ? '0'
      : unit === 'lb'
      ? String(Math.round((weightKg * 2.20462) / 5) * 5)
      : String(weightKg);
  return Array.from({ length: count }).map((_, i) => ({
    id: `${prefix}-${i + 1}`,
    weight: w,
    reps,
    done: false,
  }));
}

/**
 * Dynamic Routine Engine: builds personalized workout days, exercises, sets, reps,
 * and recommended rest seconds directly from the user's profile (goal + level + days + equipment).
 */
export function generateDynamicRoutine(
  profile: KinetUserProfile,
  unit: WeightUnit
): { tabs: GeneratedRoutineTab[]; recommendedRest: number } {
  const setCount = profile.level === 'beginner' ? 3 : profile.level === 'intermediate' ? 3 : 4;
  const reps =
    profile.goal === 'strength'
      ? '5'
      : profile.goal === 'hypertrophy'
      ? '10'
      : profile.goal === 'endurance'
      ? '15'
      : '12';
  const recommendedRest =
    profile.goal === 'strength' ? 150 : profile.goal === 'hypertrophy' ? 90 : 60;

  const scale = profile.level === 'beginner' ? 0.7 : profile.level === 'advanced' ? 1.2 : 1;
  const w = (baseKg: number) => Math.round((baseKg * scale) / 2.5) * 2.5;
  const rec = (baseKg: number) =>
    baseKg <= 0
      ? `BW × ${reps}`
      : `${unit === 'lb' ? Math.round((w(baseKg) * 2.20462) / 5) * 5 : w(baseKg)} ${unit} × ${reps}`;

  const pool =
    profile.equipment === 'bodyweight'
      ? {
          push: [
            ['Flexiones declinadas', 0],
            ['Fondos en paralelas / banco', 0],
            ['Flexiones en pica (hombro)', 0],
            ['Plancha con toque de hombro', 0],
          ],
          pull: [
            ['Dominadas pronas', 0],
            ['Remo invertido en barra baja', 0],
            ['Dominadas supinas (bíceps)', 0],
            ['Superman isométrico', 0],
          ],
          legs: [
            ['Sentadilla búlgara', 0],
            ['Zancadas caminando', 0],
            ['Puente de glúteo a una pierna', 0],
            ['Elevación de talones a una pierna', 0],
          ],
        }
      : profile.equipment === 'dumbbells'
      ? {
          push: [
            ['Press plano con mancuernas', 24],
            ['Press inclinado con mancuernas', 20],
            ['Press militar con mancuernas', 16],
            ['Elevaciones laterales', 10],
          ],
          pull: [
            ['Remo a una mano con mancuerna', 24],
            ['Remo apoyado en pecho', 20],
            ['Pájaros inclinados', 8],
            ['Curl alterno con mancuernas', 14],
          ],
          legs: [
            ['Sentadilla goblet', 28],
            ['Peso muerto rumano con mancuernas', 24],
            ['Sentadilla búlgara con mancuernas', 16],
            ['Elevación de talones con mancuerna', 20],
          ],
        }
      : {
          push: [
            ['Press banca plano', 70],
            ['Press inclinado con mancuernas', 26],
            ['Elevaciones laterales', 12],
            ['Fondos en paralelas', 0],
            ['Extensión de tríceps en polea', 30],
          ],
          pull: [
            ['Dominadas pronas', 0],
            ['Remo con barra', 65],
            ['Face pull en polea', 22],
            ['Curl inclinado con mancuernas', 14],
          ],
          legs: [
            ['Sentadilla libre', 90],
            ['Peso muerto rumano', 80],
            ['Prensa inclinada', 130],
            ['Elevación de talones de pie', 50],
          ],
        };

  const toExercises = (prefix: string, list: (string | number)[][]): GeneratedExercise[] =>
    list.map(([name, baseKg], i) => {
      const kg = Number(baseKg);
      return {
        id: `${prefix}-${i + 1}`,
        name: String(name),
        lastRecord: rec(kg),
        sets: makeSets(`${prefix}-${i + 1}`, kg > 0 ? w(kg) : 0, reps, setCount, unit),
      };
    });

  if (profile.daysPerWeek === 2) {
    return {
      recommendedRest,
      tabs: [
        {
          key: 'fb-1',
          label: 'Full Body A',
          exercises: toExercises('fb1', [pool.legs[0], pool.push[0], pool.pull[1], pool.push[2]]),
        },
        {
          key: 'fb-2',
          label: 'Full Body B',
          exercises: toExercises('fb2', [pool.legs[1], pool.push[1], pool.pull[0], pool.pull[3]]),
        },
      ],
    };
  }

  if (profile.daysPerWeek === 4) {
    return {
      recommendedRest,
      tabs: [
        { key: 'u1', label: 'Torso A', exercises: toExercises('u1', [pool.push[0], pool.pull[1], pool.push[2], pool.pull[3]]) },
        { key: 'l1', label: 'Pierna A', exercises: toExercises('l1', pool.legs) },
        { key: 'u2', label: 'Torso B', exercises: toExercises('u2', [pool.push[1], pool.pull[0], pool.pull[2], pool.push[3]]) },
        { key: 'l2', label: 'Pierna B', exercises: toExercises('l2', [pool.legs[1], pool.legs[2], pool.legs[0], pool.legs[3]]) },
      ],
    };
  }

  if (profile.daysPerWeek === 5) {
    return {
      recommendedRest,
      tabs: [
        { key: 'p1', label: 'Empuje', exercises: toExercises('p1', pool.push) },
        { key: 't1', label: 'Tirón', exercises: toExercises('t1', pool.pull) },
        { key: 'l1', label: 'Pierna', exercises: toExercises('l1', pool.legs) },
        { key: 'u2', label: 'Torso', exercises: toExercises('u2', [pool.push[0], pool.pull[0], pool.push[2], pool.pull[3]]) },
        { key: 'l2', label: 'Inferior', exercises: toExercises('l2', [pool.legs[1], pool.legs[2], pool.legs[3]]) },
      ],
    };
  }

  // Default 3 days: Push / Pull / Legs
  return {
    recommendedRest,
    tabs: [
      { key: 'push', label: 'Empuje', exercises: toExercises('push', pool.push) },
      { key: 'pull', label: 'Tirón', exercises: toExercises('pull', pool.pull) },
      { key: 'legs', label: 'Pierna', exercises: toExercises('legs', pool.legs) },
    ],
  };
}
