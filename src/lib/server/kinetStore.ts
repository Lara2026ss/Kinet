import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export type TrainingGoal = 'hypertrophy' | 'strength' | 'endurance' | 'health';
export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';
export type EquipmentMode = 'full_gym' | 'dumbbells' | 'bodyweight';

export interface KinetServerProfile {
  id: string;
  name: string;
  handle: string;
  email?: string;
  avatarUrl: string | null;
  provider: 'local' | 'google';
  googleId?: string;
  goal: TrainingGoal;
  level: ExperienceLevel;
  daysPerWeek: 2 | 3 | 4 | 5;
  equipment: EquipmentMode;
  bodyWeight: string;
  discoverySource: string;
  createdAt: string;
  updatedAt: string;
}

export interface RealAttachment {
  id: string;
  name: string;
  sizeKb: number;
  mime: string;
  url: string;
}

export interface RealPollOption {
  id: string;
  label: string;
  voterIds: string[];
}

export interface RealPoll {
  question: string;
  options: RealPollOption[];
}

export interface RealPrCard {
  exercise: string;
  weight: string;
  reps: string;
}

export interface RealSticker {
  id: string;
  label: string;
  sub: string;
  emoji: string;
  color: string;
}

export interface RealGroupTask {
  id: string;
  title: string;
  meta: string;
  done: boolean;
  createdBy: string;
  createdAt: string;
}

export interface RealComment {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatarUrl: string | null;
  text: string;
  createdAt: string;
}

export interface RealPost {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatarUrl: string | null;
  createdAt: string;
  timestamp: string;
  text: string;
  attachment?: RealAttachment;
  attachments?: RealAttachment[];
  poll?: RealPoll;
  prCard?: RealPrCard;
  sticker?: RealSticker;
  pinned?: boolean;
  replyTo?: { authorName: string; text: string };
  reactions: Record<string, string[]>;
  comments: RealComment[];
}

export interface GroupMember {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string | null;
  role: 'admin' | 'member';
  joinedAt: string;
}

export interface RealGroup {
  id: string;
  name: string;
  topic: string;
  visibility: 'public' | 'private';
  inviteCode: string;
  createdBy: string;
  createdAt: string;
  members: GroupMember[];
  posts: RealPost[];
  tasks?: RealGroupTask[];
}

interface KinetStoreData {
  profiles: Record<string, KinetServerProfile>;
  groups: RealGroup[];
}

const DATA_DIR = process.env.KINET_DATA_DIR?.trim() || path.join(process.cwd(), 'data');
const STORE_PATH = path.join(DATA_DIR, 'kinet-store.json');
export const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');

function ensureDirs() {
  if (!fs.existsSync(/*turbopackIgnore: true*/ DATA_DIR)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(/*turbopackIgnore: true*/ UPLOADS_DIR)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ UPLOADS_DIR, { recursive: true });
  }
}

function defaultStore(): KinetStoreData {
  const now = new Date().toISOString();
  return {
    profiles: {},
    groups: [
      {
        id: 'grp-fuerza-prs',
        name: 'Fuerza & PRs',
        topic: 'Comparte marcas reales, encuestas, rutinas y fotos de progreso',
        visibility: 'public',
        inviteCode: 'KNT-FUERZA',
        createdBy: 'system',
        createdAt: now,
        members: [],
        tasks: [
          {
            id: 'task-1',
            title: 'Registrar tu marca base de press banca o sentadilla esta semana',
            meta: 'Fuerza · 3 min',
            done: false,
            createdBy: 'Kinet',
            createdAt: 'Hoy',
          },
          {
            id: 'task-2',
            title: 'Subir foto real de perfil o check-in de progreso en el grupo',
            meta: 'Perfil · Rápido',
            done: false,
            createdBy: 'Kinet',
            createdAt: 'Hoy',
          },
        ],
        posts: [
          {
            id: 'post-welcome-1',
            authorId: 'system',
            authorName: 'Kinet',
            authorHandle: '@kinet',
            authorAvatarUrl: null,
            createdAt: now,
            timestamp: 'Hoy',
            pinned: true,
            text: 'Grupo real persistido en el servidor. Invita con el código KNT-FUERZA, sube fotos reales, publica PRs o abre encuestas.',
            reactions: { '🔥': [] },
            comments: [],
          },
        ],
      },
      {
        id: 'grp-hipertrofia',
        name: 'Hipertrofia',
        topic: 'Volumen semanal, técnica y progresión de cargas',
        visibility: 'public',
        inviteCode: 'KNT-HIPER',
        createdBy: 'system',
        createdAt: now,
        members: [],
        tasks: [
          {
            id: 'task-1',
            title: 'Registrar tu marca base de press banca o sentadilla esta semana',
            meta: 'Fuerza · 3 min',
            done: false,
            createdBy: 'Kinet',
            createdAt: 'Hoy',
          },
          {
            id: 'task-2',
            title: 'Subir foto real de perfil o check-in de progreso en el grupo',
            meta: 'Perfil · Rápido',
            done: false,
            createdBy: 'Kinet',
            createdAt: 'Hoy',
          },
        ],
        posts: [],
      },
    ],
  };
}

function readStore(): KinetStoreData {
  ensureDirs();
  if (!fs.existsSync(/*turbopackIgnore: true*/ STORE_PATH)) {
    const initial = defaultStore();
    fs.writeFileSync(/*turbopackIgnore: true*/ STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(/*turbopackIgnore: true*/ STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<KinetStoreData>;
    return {
      profiles: parsed.profiles ?? {},
      groups: Array.isArray(parsed.groups) && parsed.groups.length > 0 ? parsed.groups : defaultStore().groups,
    };
  } catch {
    return defaultStore();
  }
}

function writeStore(data: KinetStoreData) {
  ensureDirs();
  const tmpPath = `${STORE_PATH}.${crypto.randomBytes(4).toString('hex')}.tmp`;
  fs.writeFileSync(/*turbopackIgnore: true*/ tmpPath, JSON.stringify(data, null, 2), 'utf8');
  fs.renameSync(/*turbopackIgnore: true*/ tmpPath, /*turbopackIgnore: true*/ STORE_PATH);
}

export function generateInviteCode(name: string): string {
  const prefix = name
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 4) || 'KNT';
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `${prefix}-${suffix}`;
}

export function getOrCreateProfile(uid: string): KinetServerProfile {
  const store = readStore();
  const existing = store.profiles[uid];
  if (existing) return existing;

  const now = new Date().toISOString();
  const created: KinetServerProfile = {
    id: uid,
    name: 'Atleta Kinet',
    handle: '@atleta',
    avatarUrl: null,
    provider: 'local',
    goal: 'hypertrophy',
    level: 'intermediate',
    daysPerWeek: 3,
    equipment: 'full_gym',
    bodyWeight: '72',
    discoverySource: 'direct',
    createdAt: now,
    updatedAt: now,
  };
  store.profiles[uid] = created;
  writeStore(store);
  return created;
}

export function updateProfile(
  uid: string,
  patch: Partial<Omit<KinetServerProfile, 'id' | 'createdAt'>>
): KinetServerProfile {
  const store = readStore();
  const curr = store.profiles[uid] ?? getOrCreateProfile(uid);
  const next: KinetServerProfile = {
    ...curr,
    ...patch,
    id: uid,
    updatedAt: new Date().toISOString(),
  };
  store.profiles[uid] = next;

  // Sync author/member metadata across groups where this user participates
  for (const grp of store.groups) {
    for (const m of grp.members) {
      if (m.id === uid) {
        m.name = next.name;
        m.handle = next.handle;
        m.avatarUrl = next.avatarUrl;
      }
    }
    for (const p of grp.posts) {
      if (p.authorId === uid) {
        p.authorName = next.name;
        p.authorHandle = next.handle;
        p.authorAvatarUrl = next.avatarUrl;
      }
      for (const c of p.comments) {
        if (c.authorId === uid) {
          c.authorName = next.name;
          c.authorHandle = next.handle;
          c.authorAvatarUrl = next.avatarUrl;
        }
      }
    }
  }

  writeStore(store);
  return next;
}

export function upsertGoogleProfile(input: {
  currentUid?: string;
  googleId: string;
  email: string;
  name: string;
  picture: string | null;
}): KinetServerProfile {
  const store = readStore();
  const byGoogle = Object.values(store.profiles).find((p) => p.googleId === input.googleId);
  if (byGoogle) {
    return updateProfile(byGoogle.id, {
      email: input.email,
      name: input.name || byGoogle.name,
      avatarUrl: byGoogle.avatarUrl || input.picture,
      provider: 'google',
      googleId: input.googleId,
    });
  }

  const targetId = input.currentUid || `usr_${crypto.randomBytes(8).toString('hex')}`;
  const cleanHandle =
    '@' +
    (input.name
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '')
      .slice(0, 14) || 'atleta');

  const curr = store.profiles[targetId] ?? getOrCreateProfile(targetId);
  return updateProfile(curr.id, {
    email: input.email,
    name: input.name || curr.name,
    handle: curr.handle === '@atleta' ? cleanHandle : curr.handle,
    avatarUrl: input.picture || curr.avatarUrl,
    provider: 'google',
    googleId: input.googleId,
  });
}

export function listGroupsForUser(uid: string): RealGroup[] {
  const store = readStore();
  return store.groups.filter(
    (g) => g.visibility === 'public' || g.createdBy === uid || g.members.some((m) => m.id === uid)
  );
}

export function createRealGroup(
  uid: string,
  input: { name: string; topic: string; visibility: 'public' | 'private' }
): RealGroup {
  const store = readStore();
  const user = store.profiles[uid] ?? getOrCreateProfile(uid);
  const now = new Date().toISOString();
  const group: RealGroup = {
    id: `grp-${crypto.randomBytes(5).toString('hex')}`,
    name: input.name.trim(),
    topic: input.topic.trim() || 'Grupo de entrenamiento en Kinet',
    visibility: input.visibility,
    inviteCode: generateInviteCode(input.name),
    createdBy: uid,
    createdAt: now,
    members: [
      {
        id: user.id,
        name: user.name,
        handle: user.handle,
        avatarUrl: user.avatarUrl,
        role: 'admin',
        joinedAt: now,
      },
    ],
    posts: [],
  };
  store.groups.unshift(group);
  writeStore(store);
  return group;
}

export function joinRealGroup(
  uid: string,
  params: { groupId?: string; inviteCode?: string }
): { ok: boolean; group?: RealGroup; error?: string } {
  const store = readStore();
  const user = store.profiles[uid] ?? getOrCreateProfile(uid);
  const cleanCode = params.inviteCode?.trim().toUpperCase();
  const grp = store.groups.find(
    (g) => (params.groupId && g.id === params.groupId) || (cleanCode && g.inviteCode === cleanCode)
  );
  if (!grp) {
    return { ok: false, error: 'Grupo o código de invitación no encontrado.' };
  }
  if (!grp.members.some((m) => m.id === uid)) {
    grp.members.push({
      id: user.id,
      name: user.name,
      handle: user.handle,
      avatarUrl: user.avatarUrl,
      role: grp.createdBy === uid ? 'admin' : 'member',
      joinedAt: new Date().toISOString(),
    });
    writeStore(store);
  }
  return { ok: true, group: grp };
}

export function leaveOrDeleteGroup(uid: string, groupId: string): { ok: boolean; deleted?: boolean } {
  const store = readStore();
  const idx = store.groups.findIndex((g) => g.id === groupId);
  if (idx === -1) return { ok: false };
  const grp = store.groups[idx];
  if (grp.createdBy === uid) {
    store.groups.splice(idx, 1);
    writeStore(store);
    return { ok: true, deleted: true };
  }
  grp.members = grp.members.filter((m) => m.id !== uid);
  writeStore(store);
  return { ok: true, deleted: false };
}

export function createRealPost(
  uid: string,
  groupId: string,
  input: {
    text?: string;
    attachment?: RealAttachment;
    attachments?: RealAttachment[];
    poll?: { question: string; options: string[] };
    prCard?: RealPrCard;
    sticker?: RealSticker;
    replyTo?: { authorName: string; text: string };
  }
): { ok: boolean; post?: RealPost; group?: RealGroup; error?: string } {
  const store = readStore();
  const grp = store.groups.find((g) => g.id === groupId);
  if (!grp) return { ok: false, error: 'Grupo no encontrado.' };

  const user = store.profiles[uid] ?? getOrCreateProfile(uid);
  // Auto-join public group on first post
  if (!grp.members.some((m) => m.id === uid)) {
    grp.members.push({
      id: user.id,
      name: user.name,
      handle: user.handle,
      avatarUrl: user.avatarUrl,
      role: 'member',
      joinedAt: new Date().toISOString(),
    });
  }

  const now = new Date();
  const post: RealPost = {
    id: `post-${crypto.randomBytes(5).toString('hex')}`,
    authorId: user.id,
    authorName: user.name,
    authorHandle: user.handle,
    authorAvatarUrl: user.avatarUrl,
    createdAt: now.toISOString(),
    timestamp: now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    text: (input.text ?? '').trim(),
    attachment: input.attachment,
    attachments: input.attachments,
    poll: input.poll
      ? {
          question: input.poll.question,
          options: input.poll.options.map((label, i) => ({
            id: `opt-${Date.now()}-${i}`,
            label,
            voterIds: [],
          })),
        }
      : undefined,
    prCard: input.prCard,
    sticker: input.sticker,
    replyTo: input.replyTo,
    reactions: input.prCard ? { '🔥': [user.id] } : {},
    comments: [],
  };

  grp.posts.push(post);
  writeStore(store);
  return { ok: true, post, group: grp };
}

export function mutateRealPost(
  uid: string,
  groupId: string,
  postId: string,
  action:
    | { type: 'react'; emoji: string }
    | { type: 'vote'; optionId: string }
    | { type: 'pin' }
    | { type: 'comment'; text: string }
    | { type: 'clear_group_files' }
): { ok: boolean; group?: RealGroup; error?: string } {
  const store = readStore();
  const grp = store.groups.find((g) => g.id === groupId);
  if (!grp) return { ok: false, error: 'Grupo no encontrado.' };

  if (action.type === 'clear_group_files') {
    grp.posts = grp.posts
      .map((p) => ({ ...p, attachment: undefined, attachments: undefined }))
      .filter((p) => p.text.trim().length > 0 || Boolean(p.poll) || Boolean(p.prCard) || Boolean(p.sticker));
    writeStore(store);
    return { ok: true, group: grp };
  }

  const post = grp.posts.find((p) => p.id === postId);
  if (!post) return { ok: false, error: 'Publicación no encontrada.' };

  if (action.type === 'react') {
    const list = post.reactions[action.emoji] ?? [];
    if (list.includes(uid)) {
      const filtered = list.filter((id) => id !== uid);
      if (filtered.length === 0) delete post.reactions[action.emoji];
      else post.reactions[action.emoji] = filtered;
    } else {
      post.reactions[action.emoji] = [...list, uid];
    }
  } else if (action.type === 'vote' && post.poll) {
    for (const opt of post.poll.options) {
      opt.voterIds = opt.voterIds.filter((id) => id !== uid);
      if (opt.id === action.optionId) {
        opt.voterIds.push(uid);
      }
    }
  } else if (action.type === 'pin') {
    const nextPinned = !post.pinned;
    for (const p of grp.posts) p.pinned = false;
    post.pinned = nextPinned;
  } else if (action.type === 'comment') {
    const clean = action.text.trim();
    if (!clean) return { ok: false, error: 'Comentario vacío.' };
    const user = store.profiles[uid] ?? getOrCreateProfile(uid);
    post.comments.push({
      id: `cmt-${crypto.randomBytes(4).toString('hex')}`,
      authorId: user.id,
      authorName: user.name,
      authorHandle: user.handle,
      authorAvatarUrl: user.avatarUrl,
      text: clean,
      createdAt: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    });
  }

  writeStore(store);
  return { ok: true, group: grp };
}

export function mutateGroupTasks(
  uid: string,
  groupId: string,
  action:
    | { type: 'add'; title: string; meta?: string }
    | { type: 'toggle'; taskId: string }
    | { type: 'delete'; taskId: string }
): { ok: boolean; group?: RealGroup; error?: string } {
  const store = readStore();
  const grp = store.groups.find((g) => g.id === groupId);
  if (!grp) return { ok: false, error: 'Grupo no encontrado.' };
  if (!Array.isArray(grp.tasks)) grp.tasks = [];

  if (action.type === 'add') {
    const clean = action.title.trim();
    if (!clean) return { ok: false, error: 'Título vacío.' };
    const user = store.profiles[uid] ?? getOrCreateProfile(uid);
    grp.tasks.push({
      id: `tsk-${crypto.randomBytes(4).toString('hex')}`,
      title: clean,
      meta: action.meta?.trim() || 'Grupo',
      done: false,
      createdBy: user.name,
      createdAt: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    });
  } else if (action.type === 'toggle') {
    const t = grp.tasks.find((item) => item.id === action.taskId);
    if (t) t.done = !t.done;
  } else if (action.type === 'delete') {
    grp.tasks = grp.tasks.filter((item) => item.id !== action.taskId);
  }

  writeStore(store);
  return { ok: true, group: grp };
}
