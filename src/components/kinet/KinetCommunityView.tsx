'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  BarChart3,
  Check,
  Copy,
  FileText,
  Hash,
  Loader2,
  Lock,
  MessageSquare,
  Paperclip,
  Pin,
  Plus,
  Reply,
  Search,
  Send,
  Share2,
  Smile,
  Trash2,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import type { KinetUserProfile } from './routineGenerator';
import { KinetGroupCallHuddle } from './KinetGroupCallHuddle';
import { KinetGroupTaskList, type GroupTaskItem } from './KinetGroupTaskList';

interface RealSticker {
  id: string;
  label: string;
  sub: string;
  emoji: string;
  color: string;
}

const GYM_STICKERS: RealSticker[] = [
  { id: 'pr-broken', label: 'PR ROTO', sub: 'Nueva marca', emoji: '🏆', color: '#FF4D1C' },
  { id: 'beast-mode', label: 'MODO BESTIA', sub: 'Sin excusas', emoji: '🔥', color: '#EA580C' },
  { id: 'heavy-plate', label: 'DISCO 25 KG', sub: 'Carga pesada', emoji: '🏋️', color: '#2563EB' },
  { id: 'good-set', label: 'SERIE LIMPIA', sub: 'Técnica 10/10', emoji: '💪', color: '#059669' },
  { id: 'energy-up', label: 'A TOPE', sub: 'Energía al 100', emoji: '⚡', color: '#D97706' },
  { id: 'hydrate', label: 'AGUA', sub: 'Hidratación', emoji: '💧', color: '#0284C7' },
  { id: 'rest-ok', label: 'DESCANSO', sub: 'Recuperando', emoji: '⏱️', color: '#7C3AED' },
  { id: 'done-day', label: 'CUMPLIDO', sub: 'Entreno listo', emoji: '🚀', color: '#18181B' },
];

const CHAT_EMOJIS = [
  '🔥', '💪', '🏆', '⚡', '🏋️', '👏', '🚀', '💯',
  '😅', '😎', '🫡', '🤝', '💧', '⏱️', '🥗', '🎯',
  '❤️', '🙌', '📈', '✅',
];

interface RealAttachment {
  id: string;
  name: string;
  sizeKb: number;
  mime: string;
  url: string;
}

interface RealPollOption {
  id: string;
  label: string;
  voterIds: string[];
}

interface RealPoll {
  question: string;
  options: RealPollOption[];
}

interface RealPrCard {
  exercise: string;
  weight: string;
  reps: string;
}

interface RealComment {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  authorAvatarUrl: string | null;
  text: string;
  createdAt: string;
}

interface RealPost {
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

interface GroupMember {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string | null;
  role: 'admin' | 'member';
  joinedAt: string;
}

interface RealGroup {
  id: string;
  name: string;
  topic: string;
  visibility: 'public' | 'private';
  inviteCode: string;
  createdBy: string;
  createdAt: string;
  members: GroupMember[];
  posts: RealPost[];
  tasks?: GroupTaskItem[];
}

interface KinetCommunityViewProps {
  profile: KinetUserProfile;
  accentHex: string;
  currentSessionSummary: string;
}

const QUICK_REACTIONS = ['🔥', '💪', '👏', '⚡'];

type DeletePhase = 'idle' | 'deleting' | 'done';

function AvatarMini({
  name,
  avatarUrl,
}: {
  name: string;
  avatarUrl: string | null;
}) {
  const initials = (name || 'K')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');
  return (
    <span className="w-6 h-6 rounded-full overflow-hidden bg-[#F4F4F5] border border-[#EAECEF] flex items-center justify-center shrink-0 text-[9.5px] font-semibold text-[#18181B]">
      {avatarUrl ? (
        <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
      ) : (
        initials
      )}
    </span>
  );
}

/**
 * Satisfying File-Delete Morph Pill (@uixamjad/2129275886541406522):
 * Outer pure-white capsule stays rock-steady while button morphs:
 * "Borrar archivos" -> Soft Blur Out -> Inline Progress Fill -> Compact Solid Circle Checkmark -> Clear.
 */
function DeleteFilesPill({
  fileCount,
  accentHex,
  onConfirmDelete,
}: {
  fileCount: number;
  accentHex: string;
  onConfirmDelete: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<DeletePhase>('idle');

  const handleDelete = () => {
    if (phase !== 'idle') return;
    if (prefersReduced) {
      setPhase('done');
      window.setTimeout(() => {
        onConfirmDelete();
        setPhase('idle');
      }, 500);
      return;
    }
    setPhase('deleting');
    window.setTimeout(() => setPhase('done'), 640);
    window.setTimeout(() => {
      onConfirmDelete();
      setPhase('idle');
    }, 1450);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2 }}
      className="p-2 pl-2.5 rounded-full bg-white border border-[#EAECEF] shadow-[0_8px_28px_rgba(15,23,42,0.06)] flex items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <span className="w-9 h-9 rounded-full bg-[#F4F4F5] text-[#18181B] flex items-center justify-center shrink-0">
          <Trash2 size={15} />
        </span>
        <span className="text-[13px] font-medium text-[#18181B] truncate">
          {phase === 'done'
            ? 'Archivos borrados'
            : `${fileCount} ${fileCount === 1 ? 'archivo adjunto' : 'archivos adjuntos'}`}
        </span>
      </div>

      <motion.button
        type="button"
        onClick={handleDelete}
        disabled={phase !== 'idle'}
        animate={{
          width: phase === 'done' ? 38 : 138,
          backgroundColor: phase === 'done' ? accentHex : '#EFEFEF',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
        className="relative h-[38px] rounded-full flex items-center justify-center overflow-hidden shrink-0 cursor-pointer disabled:cursor-default"
      >
        <AnimatePresence mode="wait" initial={false}>
          {phase === 'idle' && (
            <motion.span
              key="del-label"
              initial={{ opacity: 0, filter: 'blur(4px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(4px)' }}
              transition={{ duration: 0.16 }}
              className="text-[12.5px] font-medium text-[#18181B] whitespace-nowrap px-3.5"
            >
              Borrar archivos
            </motion.span>
          )}
          {phase === 'deleting' && (
            <motion.span
              key="del-progress"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-[84px] h-[7px] rounded-full border border-[#18181B]/25 bg-white p-[1.5px] overflow-hidden flex items-center"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center', backgroundColor: '#18181B' }}
                className="w-full h-full rounded-full block"
              />
            </motion.span>
          )}
          {phase === 'done' && (
            <motion.span
              key="del-check"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              className="text-white flex items-center justify-center"
            >
              <Check size={17} strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </motion.div>
  );
}

export function KinetCommunityView({
  profile,
  accentHex,
  currentSessionSummary,
}: KinetCommunityViewProps) {
  const prefersReduced = useReducedMotion();
  const [uid, setUid] = useState<string>('');
  const [groups, setGroups] = useState<RealGroup[]>([]);
  const [activeGroupId, setActiveGroupId] = useState<string>('');
  const [loadingGroups, setLoadingGroups] = useState(true);

  const [draft, setDraft] = useState('');
  const [uploadingFile, setUploadingFile] = useState(false);
  const [pendingAttachments, setPendingAttachments] = useState<RealAttachment[]>([]);
  const [uploadToasts, setUploadToasts] = useState<
    { id: string; name: string; sizeKb: number; progress: number; done: boolean }[]
  >([]);
  const [replyingTo, setReplyingTo] = useState<{ authorName: string; text: string } | null>(null);
  const [openCommentsPostId, setOpenCommentsPostId] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState('');

  const [creatingGroup, setCreatingGroup] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupTopic, setNewGroupTopic] = useState('');
  const [newGroupVisibility, setNewGroupVisibility] = useState<'public' | 'private'>('public');

  const [joinCode, setJoinCode] = useState('');
  const [joinStatus, setJoinStatus] = useState<string | null>(null);
  const [copiedInvite, setCopiedInvite] = useState(false);

  const [composerMode, setComposerMode] = useState<'none' | 'poll' | 'pr'>('none');
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOpt1, setPollOpt1] = useState('');
  const [pollOpt2, setPollOpt2] = useState('');
  const [pollOpt3, setPollOpt3] = useState('');

  const [prExercise, setPrExercise] = useState('Press banca');
  const [prWeight, setPrWeight] = useState('100 kg');
  const [prReps, setPrReps] = useState('5');

  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'files'>('all');
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerTab, setPickerTab] = useState<'stickers' | 'emojis'>('stickers');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchGroups = useCallback(async () => {
    try {
      const res = await fetch('/api/kinet/groups');
      const data = await res.json();
      if (res.ok && data.ok && Array.isArray(data.groups)) {
        setUid(data.uid || '');
        setGroups(data.groups);
        setActiveGroupId((prev) =>
          prev && data.groups.some((g: RealGroup) => g.id === prev)
            ? prev
            : data.groups[0]?.id ?? ''
        );
      }
    } catch {
      // Ignore
    } finally {
      setLoadingGroups(false);
    }
  }, []);

  useEffect(() => {
    fetchGroups();
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchGroups();
      }
    }, 6000);
    return () => window.clearInterval(id);
  }, [fetchGroups]);

  const getPostFiles = (m: RealPost): RealAttachment[] => {
    if (Array.isArray(m.attachments) && m.attachments.length > 0) return m.attachments;
    return m.attachment ? [m.attachment] : [];
  };

  const activeGroup = groups.find((g) => g.id === activeGroupId) ?? groups[0] ?? null;
  const filesInGroup = activeGroup
    ? activeGroup.posts.reduce((acc, m) => acc + getPostFiles(m).length, 0)
    : 0;
  const pinnedMessage = activeGroup?.posts.find((m) => m.pinned);

  const visibleMessages = useMemo(() => {
    if (!activeGroup) return [];
    const q = searchQuery.trim().toLowerCase();
    return activeGroup.posts.filter((m) => {
      const files = getPostFiles(m);
      if (filterMode === 'files' && files.length === 0) return false;
      if (!q) return true;
      return (
        m.text.toLowerCase().includes(q) ||
        m.authorName.toLowerCase().includes(q) ||
        files.some((f) => f.name.toLowerCase().includes(q)) ||
        (m.prCard?.exercise.toLowerCase().includes(q) ?? false) ||
        (m.poll?.question.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeGroup, searchQuery, filterMode]);

  const syncUpdatedGroup = (updatedGroup: RealGroup) => {
    setGroups((prev) => prev.map((g) => (g.id === updatedGroup.id ? updatedGroup : g)));
  };

  const handleAttachFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const files = Array.from(fileList)
      .filter((f) => f.size > 0 && f.size <= 4 * 1024 * 1024)
      .slice(0, Math.max(1, 4 - pendingAttachments.length));
    if (files.length === 0) return;

    setUploadingFile(true);
    try {
      for (const file of files) {
        const toastId = `up-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const sizeKb = Math.max(1, Math.round(file.size / 1024));
        setUploadToasts((prev) => [
          { id: toastId, name: file.name, sizeKb, progress: 24, done: false },
          ...prev.slice(0, 3),
        ]);

        const form = new FormData();
        form.append('file', file);
        const res = await fetch('/api/kinet/upload', { method: 'POST', body: form });
        const data = await res.json();
        if (res.ok && data.ok) {
          setUploadToasts((prev) =>
            prev.map((t) => (t.id === toastId ? { ...t, progress: 100, done: true } : t))
          );
          setPendingAttachments((prev) => [
            ...prev.slice(0, 3),
            {
              id: data.id,
              name: data.name,
              sizeKb: data.sizeKb,
              mime: data.mime,
              url: data.url,
            },
          ]);
          window.setTimeout(() => {
            setUploadToasts((prev) => prev.filter((t) => t.id !== toastId));
          }, 1800);
        } else {
          setUploadToasts((prev) => prev.filter((t) => t.id !== toastId));
        }
      }
    } finally {
      setUploadingFile(false);
    }
  };

  const publishPost = async (payload: {
    text?: string;
    attachment?: RealAttachment;
    attachments?: RealAttachment[];
    poll?: { question: string; options: string[] };
    prCard?: RealPrCard;
    sticker?: RealSticker;
    replyTo?: { authorName: string; text: string };
  }) => {
    if (!activeGroup) return;
    const res = await fetch(`/api/kinet/groups/${activeGroup.id}/posts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (res.ok && data.ok && data.group) {
      syncUpdatedGroup(data.group);
    }
  };

  const mutateTask = async (
    action:
      | { type: 'add'; title: string; meta?: string }
      | { type: 'toggle'; taskId: string }
      | { type: 'delete'; taskId: string }
  ) => {
    if (!activeGroup) return;
    const res = await fetch(`/api/kinet/groups/${activeGroup.id}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(action),
    });
    const data = await res.json();
    if (res.ok && data.ok && data.group) {
      syncUpdatedGroup(data.group);
    }
  };

  const sendMessage = async (customText?: string) => {
    const content = (customText ?? draft).trim();
    if (!content && pendingAttachments.length === 0) return;
    await publishPost({
      text: content,
      attachment: pendingAttachments[0],
      attachments: pendingAttachments.length > 0 ? pendingAttachments : undefined,
      replyTo: replyingTo ?? undefined,
    });
    setDraft('');
    setPendingAttachments([]);
    setReplyingTo(null);
  };

  const handlePublishPoll = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = pollQuestion.trim();
    const rawOpts = [pollOpt1, pollOpt2, pollOpt3].map((s) => s.trim()).filter(Boolean);
    if (!q || rawOpts.length < 2) return;
    await publishPost({ poll: { question: q, options: rawOpts } });
    setPollQuestion('');
    setPollOpt1('');
    setPollOpt2('');
    setPollOpt3('');
    setComposerMode('none');
  };

  const handlePublishPr = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prExercise.trim() || !prWeight.trim()) return;
    await publishPost({
      text: `Nuevo récord personal registrado en ${prExercise.trim()}`,
      prCard: {
        exercise: prExercise.trim(),
        weight: prWeight.trim(),
        reps: prReps.trim() || '1',
      },
    });
    setComposerMode('none');
  };

  const mutatePost = async (
    postId: string,
    action:
      | { type: 'react'; emoji: string }
      | { type: 'vote'; optionId: string }
      | { type: 'pin' }
      | { type: 'comment'; text: string }
      | { type: 'clear_group_files' }
  ) => {
    if (!activeGroup) return;
    const res = await fetch(`/api/kinet/groups/${activeGroup.id}/posts/${postId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(action),
    });
    const data = await res.json();
    if (res.ok && data.ok && data.group) {
      syncUpdatedGroup(data.group);
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newGroupName.trim();
    if (clean.length < 2) return;
    const res = await fetch('/api/kinet/groups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: clean,
        topic: newGroupTopic.trim() || 'Grupo de entrenamiento en Kinet',
        visibility: newGroupVisibility,
      }),
    });
    const data = await res.json();
    if (res.ok && data.ok && data.group) {
      setGroups((prev) => [data.group, ...prev]);
      setActiveGroupId(data.group.id);
      setNewGroupName('');
      setNewGroupTopic('');
      setCreatingGroup(false);
    }
  };

  const handleJoinByCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinCode.trim()) return;
    setJoinStatus(null);
    const res = await fetch('/api/kinet/groups/join', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ inviteCode: joinCode.trim() }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.group) {
      setJoinStatus(data.error || 'Código no encontrado.');
      return;
    }
    setGroups((prev) => {
      const exists = prev.some((g) => g.id === data.group.id);
      return exists
        ? prev.map((g) => (g.id === data.group.id ? data.group : g))
        : [data.group, ...prev];
    });
    setActiveGroupId(data.group.id);
    setJoinCode('');
    setJoinStatus(`Te uniste a #${data.group.name}`);
  };

  const copyInviteCode = async () => {
    if (!activeGroup) return;
    try {
      await navigator.clipboard.writeText(activeGroup.inviteCode);
      setCopiedInvite(true);
      window.setTimeout(() => setCopiedInvite(false), 1800);
    } catch {
      // Ignore
    }
  };

  if (loadingGroups) {
    return (
      <div className="p-10 rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] flex items-center justify-center gap-2 text-xs font-mono text-[#71717A]">
        <Loader2 size={15} className="animate-spin" style={{ color: accentHex }} />
        <span>Cargando grupos reales…</span>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
        {/* Real Groups Sidebar */}
        <aside className="md:col-span-4 space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
              Grupos reales ({groups.length})
            </span>
            <button
              type="button"
              onClick={() => setCreatingGroup((v) => !v)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#52525B] hover:text-[#18181B] cursor-pointer"
            >
              <Plus size={13} />
              <span>Nuevo</span>
            </button>
          </div>

          {creatingGroup && (
            <form
              onSubmit={handleCreateGroup}
              className="p-3 rounded-2xl border border-[#EAECEF] bg-[#FAFAFB] space-y-2"
            >
              <input
                type="text"
                autoFocus
                placeholder="Nombre del grupo"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                className="w-full min-h-[34px] px-2.5 rounded-xl border border-[#EAECEF] bg-white text-xs text-[#18181B] focus:outline-none focus:border-[#18181B]"
              />
              <input
                type="text"
                placeholder="Tema o descripción corta"
                value={newGroupTopic}
                onChange={(e) => setNewGroupTopic(e.target.value)}
                className="w-full min-h-[34px] px-2.5 rounded-xl border border-[#EAECEF] bg-white text-xs text-[#18181B] focus:outline-none focus:border-[#18181B]"
              />
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex p-0.5 rounded-xl bg-white border border-[#EAECEF] text-[10.5px]">
                  {(['public', 'private'] as const).map((vis) => (
                    <button
                      key={vis}
                      type="button"
                      onClick={() => setNewGroupVisibility(vis)}
                      className={`px-2 py-1 rounded-lg font-medium cursor-pointer ${
                        newGroupVisibility === vis
                          ? 'bg-[#18181B] text-white'
                          : 'text-[#71717A]'
                      }`}
                    >
                      {vis === 'public' ? 'Público' : 'Privado'}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  style={{ backgroundColor: accentHex }}
                  className="min-h-[32px] px-3 rounded-xl text-white text-xs font-medium cursor-pointer"
                >
                  Crear
                </button>
              </div>
            </form>
          )}

          <div className="kinet-vnav-list">
            {groups.map((grp) => {
              const active = grp.id === activeGroup?.id;
              const grpFiles = grp.posts.filter((m) => Boolean(m.attachment)).length;
              return (
                <button
                  key={grp.id}
                  type="button"
                  onClick={() => setActiveGroupId(grp.id)}
                  className={`kinet-vnav-item relative w-full px-3.5 py-2.5 rounded-2xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                    active
                      ? 'bg-white border-[#18181B] text-[#18181B] shadow-sm'
                      : 'bg-[#FAFAFB] border-[#EAECEF] text-[#52525B] hover:bg-white hover:text-[#18181B]'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {grp.visibility === 'private' ? (
                      <Lock size={13} style={{ color: active ? accentHex : '#9CA3AF' }} className="shrink-0" />
                    ) : (
                      <Hash size={14} style={{ color: active ? accentHex : '#9CA3AF' }} className="shrink-0" />
                    )}
                    <div className="min-w-0">
                      <span className="block text-[13px] font-medium truncate">{grp.name}</span>
                      <span className="block text-[10.5px] text-[#71717A] truncate">
                        {grp.posts.length} posts · {grp.members.length} miembros
                      </span>
                    </div>
                  </div>
                  {grpFiles > 0 && (
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-full bg-[#F4F4F5] text-[#52525B] shrink-0">
                      {grpFiles}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Join Real Group by Invite Code */}
          <form
            onSubmit={handleJoinByCode}
            className="p-3 rounded-[16px] border border-[#EAECEF] bg-[#FAFAFB] space-y-2"
          >
            <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
              Unirse con código
            </span>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={joinCode}
                onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                placeholder="Ej. KNT-FUERZA"
                className="flex-1 min-w-0 min-h-[32px] px-2.5 rounded-xl border border-[#EAECEF] bg-white font-mono text-xs text-[#18181B] focus:outline-none focus:border-[#18181B]"
              />
              <button
                type="submit"
                className="min-h-[32px] px-3 rounded-xl bg-[#18181B] text-white text-[11px] font-medium cursor-pointer"
              >
                Unirse
              </button>
            </div>
            {joinStatus && (
              <p className="text-[11px] text-[#52525B]">{joinStatus}</p>
            )}
          </form>
        </aside>

        {/* Active Group Feed + Tasks + Voice/Video Huddle + Real Composer */}
        {activeGroup && (
          <div className="md:col-span-8 space-y-4">
            {/* Upgraded Group Tasks & Checklists (@maybepratik 1lh + @nazmijavierl tray) */}
            <KinetGroupTaskList
              groupName={activeGroup.name}
              tasks={activeGroup.tasks ?? []}
              accentHex={accentHex}
              onAddTask={(title, meta) => mutateTask({ type: 'add', title, meta })}
              onToggleTask={(taskId) => mutateTask({ type: 'toggle', taskId })}
              onDeleteTask={(taskId) => mutateTask({ type: 'delete', taskId })}
            />

            <section className="rounded-[20px] border border-[#EAECEF] bg-[#FAFAFB] flex flex-col overflow-hidden">
            {/* Header with Real Invite Code & Post Types */}
            <div className="px-4 py-3.5 bg-white border-b border-[#EAECEF] space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-[15px] font-semibold text-[#18181B] flex items-center gap-1.5">
                      {activeGroup.visibility === 'private' ? (
                        <Lock size={13} style={{ color: accentHex }} />
                      ) : (
                        <Hash size={14} style={{ color: accentHex }} />
                      )}
                      <span className="truncate">{activeGroup.name}</span>
                    </h2>
                    <button
                      type="button"
                      onClick={copyInviteCode}
                      title="Copiar código de invitación real"
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FAFAFB] border border-[#EAECEF] font-mono text-[10px] text-[#52525B] hover:text-[#18181B] cursor-pointer"
                    >
                      {copiedInvite ? <Check size={10} className="text-[#059669]" /> : <Copy size={10} />}
                      <span>{copiedInvite ? 'Copiado' : activeGroup.inviteCode}</span>
                    </button>
                  </div>
                  <p className="text-[11.5px] text-[#71717A] truncate mt-0.5">
                    {activeGroup.topic} · <Users size={10} className="inline" /> {activeGroup.members.length} en el grupo
                  </p>
                </div>

                <div className="flex items-center gap-1.5 flex-wrap">
                  <KinetGroupCallHuddle
                    groupName={activeGroup.name}
                    currentUserName={profile.name || 'Atleta'}
                    currentUserAvatar={profile.avatarUrl}
                    members={activeGroup.members
                      .filter((m) => m.id !== uid)
                      .map((m) => ({ id: m.id, name: m.name, avatarUrl: m.avatarUrl }))}
                    accentHex={accentHex}
                  />
                  <button
                    type="button"
                    onClick={() => sendMessage(currentSessionSummary)}
                    className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11px] font-medium text-[#18181B] transition-colors cursor-pointer"
                  >
                    <Share2 size={12} />
                    <span>Sesión</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setComposerMode((m) => (m === 'pr' ? 'none' : 'pr'))}
                    style={
                      composerMode === 'pr'
                        ? { backgroundColor: accentHex, borderColor: accentHex, color: '#FFFFFF' }
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11px] font-medium text-[#18181B] transition-colors cursor-pointer"
                  >
                    <Trophy size={12} />
                    <span>Publicar PR</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setComposerMode((m) => (m === 'poll' ? 'none' : 'poll'))}
                    style={
                      composerMode === 'poll'
                        ? { backgroundColor: '#18181B', borderColor: '#18181B', color: '#FFFFFF' }
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 min-h-[30px] px-2.5 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[11px] font-medium text-[#18181B] transition-colors cursor-pointer"
                  >
                    <BarChart3 size={12} />
                    <span>Encuesta</span>
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
                  <input
                    type="text"
                    aria-label="Buscar publicaciones en el grupo"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Buscar en #${activeGroup.name}…`}
                    className="w-full min-h-[32px] pl-8 pr-3 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] placeholder:text-[#A1A1AA] focus:bg-white focus:border-[#18181B] focus:outline-none"
                  />
                </div>
                <div className="inline-flex p-0.5 rounded-xl bg-[#FAFAFB] border border-[#EAECEF] text-[11px]">
                  {(['all', 'files'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setFilterMode(mode)}
                      className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                        filterMode === mode ? 'bg-white text-[#18181B] shadow-sm' : 'text-[#71717A]'
                      }`}
                    >
                      {mode === 'all' ? 'Todos' : `Archivos (${filesInGroup})`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {pinnedMessage && (
              <div className="px-4 py-2 bg-[#FAFAFB] border-b border-[#EAECEF] flex items-center gap-2 text-[11.5px] text-[#52525B]">
                <Pin size={12} style={{ color: accentHex }} className="shrink-0" />
                <span className="truncate flex-1">
                  <strong className="text-[#18181B]">Fijado:</strong>{' '}
                  {pinnedMessage.text || pinnedMessage.poll?.question || pinnedMessage.prCard?.exercise}
                </span>
              </div>
            )}

            {/* Inline Poll or PR Creator */}
            <AnimatePresence initial={false}>
              {composerMode === 'pr' && (
                <motion.form
                  key="pr-form"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={handlePublishPr}
                  className="overflow-hidden bg-white border-b border-[#EAECEF]"
                >
                  <div className="p-3.5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                        Publicar récord personal (PR)
                      </span>
                      <button
                        type="button"
                        onClick={() => setComposerMode('none')}
                        className="text-[#71717A] hover:text-[#18181B] cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={prExercise}
                        onChange={(e) => setPrExercise(e.target.value)}
                        placeholder="Ejercicio"
                        className="min-h-[36px] px-3 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={prWeight}
                        onChange={(e) => setPrWeight(e.target.value)}
                        placeholder="Peso"
                        className="min-h-[36px] px-3 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs font-mono text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={prReps}
                          onChange={(e) => setPrReps(e.target.value)}
                          placeholder="Reps"
                          className="w-16 min-h-[36px] px-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs font-mono text-center text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                        />
                        <button
                          type="submit"
                          style={{ backgroundColor: accentHex }}
                          className="flex-1 min-h-[36px] px-3 rounded-xl text-white text-xs font-medium hover:opacity-90 cursor-pointer"
                        >
                          Publicar
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.form>
              )}

              {composerMode === 'poll' && (
                <motion.form
                  key="poll-form"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  onSubmit={handlePublishPoll}
                  className="overflow-hidden bg-white border-b border-[#EAECEF]"
                >
                  <div className="p-3.5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                        Nueva encuesta
                      </span>
                      <button
                        type="button"
                        onClick={() => setComposerMode('none')}
                        className="text-[#71717A] hover:text-[#18181B] cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={pollQuestion}
                      onChange={(e) => setPollQuestion(e.target.value)}
                      placeholder="Pregunta"
                      className="w-full min-h-[36px] px-3 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={pollOpt1}
                        onChange={(e) => setPollOpt1(e.target.value)}
                        placeholder="Opción 1"
                        className="min-h-[34px] px-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={pollOpt2}
                        onChange={(e) => setPollOpt2(e.target.value)}
                        placeholder="Opción 2"
                        className="min-h-[34px] px-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={pollOpt3}
                        onChange={(e) => setPollOpt3(e.target.value)}
                        placeholder="Opción 3 (opcional)"
                        className="min-h-[34px] px-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                      />
                    </div>
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        style={{ backgroundColor: '#18181B' }}
                        className="min-h-[34px] px-4 rounded-full text-white text-xs font-medium hover:opacity-90 cursor-pointer"
                      >
                        Publicar encuesta
                      </button>
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Posts Feed */}
            <div className="p-4 space-y-3 min-h-[290px] max-h-[450px] overflow-y-auto">
              {visibleMessages.length === 0 ? (
                <div className="py-12 text-center space-y-1">
                  <p className="text-sm font-medium text-[#52525B]">
                    {searchQuery ? 'Sin coincidencias' : `Aún no hay publicaciones en #${activeGroup.name}`}
                  </p>
                  <p className="text-xs text-[#9CA3AF]">
                    Escribe un post, comparte tu sesión, publica un PR o sube una foto real.
                  </p>
                </div>
              ) : (
                visibleMessages.map((msg) => {
                  const totalVotes = msg.poll
                    ? msg.poll.options.reduce((sum, o) => sum + o.voterIds.length, 0)
                    : 0;
                  const commentsOpen = openCommentsPostId === msg.id;

                  return (
                    <motion.article
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16 }}
                      className="group p-3.5 rounded-2xl bg-white border border-[#EAECEF] space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <AvatarMini
                            name={msg.authorName}
                            avatarUrl={
                              msg.authorId === uid ? profile.avatarUrl : msg.authorAvatarUrl
                            }
                          />
                          <span className="text-xs font-semibold text-[#18181B] truncate">
                            {msg.authorId === uid ? profile.name : msg.authorName}
                          </span>
                          <span className="font-mono text-[10.5px] text-[#9CA3AF] truncate">
                            {msg.authorId === uid ? profile.handle : msg.authorHandle}
                          </span>
                          {msg.pinned && (
                            <span
                              style={{ color: accentHex }}
                              className="inline-flex items-center gap-0.5 font-mono text-[10px]"
                            >
                              <Pin size={10} /> Fijado
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            title="Responder"
                            onClick={() =>
                              setReplyingTo({
                                authorName: msg.authorName,
                                text:
                                  msg.text ||
                                  msg.poll?.question ||
                                  msg.prCard?.exercise ||
                                  msg.attachment?.name ||
                                  'Publicación',
                              })
                            }
                            className="opacity-0 group-hover:opacity-100 text-[#9CA3AF] hover:text-[#18181B] transition-opacity cursor-pointer"
                          >
                            <Reply size={12} />
                          </button>
                          <button
                            type="button"
                            title={msg.pinned ? 'Desfijar' : 'Fijar'}
                            onClick={() => mutatePost(msg.id, { type: 'pin' })}
                            className="opacity-0 group-hover:opacity-100 text-[#9CA3AF] hover:text-[#18181B] transition-opacity cursor-pointer"
                          >
                            <Pin size={12} />
                          </button>
                          <span className="font-mono text-[10px] text-[#9CA3AF]">{msg.timestamp}</span>
                        </div>
                      </div>

                      {msg.replyTo && (
                        <div className="pl-2.5 border-l-2 border-[#E4E4E7] text-[11px] text-[#71717A] truncate">
                          <span className="font-medium text-[#52525B]">{msg.replyTo.authorName}:</span>{' '}
                          {msg.replyTo.text}
                        </div>
                      )}

                      {msg.text && (
                        <p className="text-[13px] text-[#27272A] leading-relaxed whitespace-pre-wrap">
                          {msg.text}
                        </p>
                      )}

                      {/* Gym Sticker Card */}
                      {msg.sticker && (
                        <motion.div
                          initial={prefersReduced ? false : { scale: 0.85, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                          style={{
                            backgroundColor: `${msg.sticker.color}12`,
                            borderColor: `${msg.sticker.color}38`,
                          }}
                          className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl border"
                        >
                          <span className="text-2xl leading-none">{msg.sticker.emoji}</span>
                          <div>
                            <span
                              style={{ color: msg.sticker.color }}
                              className="block font-display text-xs font-bold tracking-[0.04em]"
                            >
                              {msg.sticker.label}
                            </span>
                            <span className="block font-mono text-[10px] text-[#71717A]">
                              {msg.sticker.sub}
                            </span>
                          </div>
                        </motion.div>
                      )}

                      {msg.prCard && (
                        <div
                          style={{ backgroundColor: `${accentHex}0D`, borderColor: `${accentHex}38` }}
                          className="p-3 rounded-xl border flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              style={{ backgroundColor: `${accentHex}20`, color: accentHex }}
                              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                            >
                              <Trophy size={15} />
                            </span>
                            <div className="min-w-0">
                              <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A]">
                                Récord personal
                              </span>
                              <span className="block text-xs font-semibold text-[#18181B] truncate">
                                {msg.prCard.exercise}
                              </span>
                            </div>
                          </div>
                          <span
                            style={{ color: accentHex }}
                            className="font-mono text-sm font-semibold tabular-nums shrink-0"
                          >
                            {msg.prCard.weight} × {msg.prCard.reps}
                          </span>
                        </div>
                      )}

                      {msg.poll && (
                        <div className="p-3 rounded-xl bg-[#FAFAFB] border border-[#EAECEF] space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-[#18181B]">
                              {msg.poll.question}
                            </span>
                            <span className="font-mono text-[10px] text-[#71717A] tabular-nums">
                              {totalVotes} {totalVotes === 1 ? 'voto' : 'votos'}
                            </span>
                          </div>
                          <div className="space-y-1.5">
                            {msg.poll.options.map((opt) => {
                              const pct =
                                totalVotes > 0
                                  ? Math.round((opt.voterIds.length / totalVotes) * 100)
                                  : 0;
                              const isMine = uid ? opt.voterIds.includes(uid) : false;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() =>
                                    mutatePost(msg.id, { type: 'vote', optionId: opt.id })
                                  }
                                  className={`relative w-full overflow-hidden rounded-xl border px-3 py-2 text-left text-xs flex items-center justify-between transition-colors cursor-pointer ${
                                    isMine
                                      ? 'border-[#18181B] bg-white font-medium text-[#18181B]'
                                      : 'border-[#EAECEF] bg-white text-[#52525B] hover:border-[#D4D4D8]'
                                  }`}
                                >
                                  <motion.span
                                    initial={false}
                                    animate={{ scaleX: pct / 100 }}
                                    transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                                    style={{
                                      transformOrigin: 'left center',
                                      backgroundColor: isMine ? `${accentHex}1A` : '#F4F4F5',
                                    }}
                                    className="absolute inset-0 pointer-events-none"
                                  />
                                  <span className="relative z-10 truncate">{opt.label}</span>
                                  <span className="relative z-10 font-mono text-[10.5px] text-[#71717A] tabular-nums">
                                    {pct}%
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {(() => {
                        const files = getPostFiles(msg);
                        if (files.length === 0) return null;
                        const images = files.filter((f) => f.mime.startsWith('image/'));
                        const others = files.filter((f) => !f.mime.startsWith('image/'));
                        return (
                          <div className="pt-1 space-y-2">
                            {images.length > 0 && (
                              <div
                                className={`grid gap-2 ${
                                  images.length === 1 ? 'grid-cols-1 max-w-[320px]' : 'grid-cols-2 max-w-[420px]'
                                }`}
                              >
                                {images.map((img, i) => (
                                  <motion.div
                                    key={img.id}
                                    initial={
                                      prefersReduced
                                        ? false
                                        : { opacity: 0, scale: 0.9, filter: 'blur(6px)' }
                                    }
                                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                    transition={{
                                      type: 'spring',
                                      stiffness: 360,
                                      damping: 26,
                                      delay: i * 0.04,
                                    }}
                                    className="relative rounded-xl overflow-hidden border border-[#EAECEF] bg-[#FAFAFB]"
                                  >
                                    <img
                                      src={img.url}
                                      alt={img.name}
                                      className={`w-full object-cover ${
                                        images.length === 1 ? 'max-h-[220px]' : 'h-[136px]'
                                      }`}
                                    />
                                    <div className="px-2 py-1 flex items-center justify-between text-[10px] font-mono text-[#71717A] bg-white/90">
                                      <span className="truncate">{img.name}</span>
                                      <span>{img.sizeKb} KB</span>
                                    </div>
                                  </motion.div>
                                ))}
                              </div>
                            )}
                            {others.map((doc) => (
                              <a
                                key={doc.id}
                                href={doc.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] hover:bg-white mr-2"
                              >
                                <FileText size={14} className="text-[#71717A]" />
                                <span className="truncate max-w-[200px]">{doc.name}</span>
                                <span className="font-mono text-[10px] text-[#9CA3AF]">
                                  {doc.sizeKb} KB
                                </span>
                              </a>
                            ))}
                          </div>
                        );
                      })()}

                      {/* Reactions + Comments Toggle */}
                      <div className="flex items-center justify-between gap-2 pt-0.5 flex-wrap">
                        <div className="flex items-center gap-1 flex-wrap">
                          {QUICK_REACTIONS.map((emoji) => {
                            const voters = msg.reactions?.[emoji] ?? [];
                            const mine = uid ? voters.includes(uid) : false;
                            return (
                              <button
                                key={emoji}
                                type="button"
                                onClick={() => mutatePost(msg.id, { type: 'react', emoji })}
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] border transition-all cursor-pointer ${
                                  mine
                                    ? 'bg-[#18181B] text-white border-[#18181B]'
                                    : voters.length > 0
                                    ? 'bg-[#FAFAFB] text-[#18181B] border-[#EAECEF] hover:border-[#D4D4D8]'
                                    : 'bg-transparent text-[#9CA3AF] border-transparent opacity-60 hover:opacity-100 hover:bg-[#FAFAFB] hover:border-[#EAECEF]'
                                }`}
                              >
                                <span>{emoji}</span>
                                {voters.length > 0 && (
                                  <span className="font-mono text-[10px] tabular-nums">
                                    {voters.length}
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setOpenCommentsPostId((curr) => (curr === msg.id ? null : msg.id))
                          }
                          className="inline-flex items-center gap-1 text-[11px] text-[#71717A] hover:text-[#18181B] cursor-pointer"
                        >
                          <MessageSquare size={12} />
                          <span>
                            {msg.comments.length > 0
                              ? `${msg.comments.length} ${msg.comments.length === 1 ? 'comentario' : 'comentarios'}`
                              : 'Comentar'}
                          </span>
                        </button>
                      </div>

                      {/* Real Comments Thread */}
                      {commentsOpen && (
                        <div className="pt-2 border-t border-[#F1F3F5] space-y-2">
                          {msg.comments.map((c) => (
                            <div key={c.id} className="flex items-start gap-2 text-xs">
                              <AvatarMini name={c.authorName} avatarUrl={c.authorAvatarUrl} />
                              <div className="flex-1 min-w-0 bg-[#FAFAFB] rounded-xl px-2.5 py-1.5 border border-[#EAECEF]">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-semibold text-[#18181B] text-[11px]">
                                    {c.authorName}
                                  </span>
                                  <span className="font-mono text-[9.5px] text-[#9CA3AF]">
                                    {c.createdAt}
                                  </span>
                                </div>
                                <p className="text-[12px] text-[#27272A] mt-0.5">{c.text}</p>
                              </div>
                            </div>
                          ))}
                          <form
                            onSubmit={async (e) => {
                              e.preventDefault();
                              if (!commentDraft.trim()) return;
                              await mutatePost(msg.id, { type: 'comment', text: commentDraft.trim() });
                              setCommentDraft('');
                            }}
                            className="flex items-center gap-1.5"
                          >
                            <input
                              type="text"
                              value={commentDraft}
                              onChange={(e) => setCommentDraft(e.target.value)}
                              placeholder="Escribe un comentario…"
                              className="flex-1 min-h-[32px] px-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-xs text-[#18181B] focus:bg-white focus:border-[#18181B] focus:outline-none"
                            />
                            <button
                              type="submit"
                              className="min-h-[32px] px-3 rounded-xl bg-[#18181B] text-white text-[11px] font-medium cursor-pointer"
                            >
                              Enviar
                            </button>
                          </form>
                        </div>
                      )}
                    </motion.article>
                  );
                })
              )}
            </div>

            <AnimatePresence>
              {filesInGroup > 0 && (
                <div className="px-4 pb-3">
                  <DeleteFilesPill
                    fileCount={filesInGroup}
                    accentHex={accentHex}
                    onConfirmDelete={() =>
                      mutatePost('all', { type: 'clear_group_files' })
                    }
                  />
                </div>
              )}
            </AnimatePresence>

            {/* Reply / Multi-Image Dither-to-Sharp Preview Strip (@benchodev) */}
            {(replyingTo || pendingAttachments.length > 0 || uploadingFile) && (
              <div className="px-4 py-2.5 bg-white border-t border-[#EAECEF] space-y-2">
                {replyingTo && (
                  <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#52525B]">
                    <span className="truncate">
                      Respondiendo a <strong>{replyingTo.authorName}</strong>: {replyingTo.text}
                    </span>
                    <button
                      type="button"
                      onClick={() => setReplyingTo(null)}
                      className="text-[#71717A] hover:text-[#18181B] cursor-pointer"
                    >
                      <X size={13} />
                    </button>
                  </div>
                )}
                {uploadingFile && (
                  <div className="flex items-center gap-2 text-xs text-[#71717A]">
                    <Loader2 size={14} className="animate-spin" style={{ color: accentHex }} />
                    <span>Subiendo archivos al servidor…</span>
                  </div>
                )}
                {pendingAttachments.length > 0 && (
                  <div className="flex items-center gap-2 flex-wrap">
                    {pendingAttachments.map((att, idx) => (
                      <motion.div
                        key={att.id}
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, scale: 0.72, filter: 'blur(6px)' }
                        }
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        transition={{ type: 'spring', stiffness: 380, damping: 24, delay: idx * 0.04 }}
                        className="relative flex items-center gap-2 p-1.5 pr-2.5 rounded-xl border border-[#EAECEF] bg-[#FAFAFB]"
                      >
                        {att.mime.startsWith('image/') ? (
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-[#EAECEF]">
                            <img
                              src={att.url}
                              alt={att.name}
                              className="w-full h-full object-cover"
                            />
                            <motion.div
                              initial={{ scaleY: 1 }}
                              animate={{ scaleY: 0 }}
                              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
                              style={{ transformOrigin: 'bottom center' }}
                              className="absolute inset-0 bg-white/70 backdrop-blur-[2px] pointer-events-none"
                            />
                          </div>
                        ) : (
                          <FileText size={16} className="text-[#71717A] ml-1" />
                        )}
                        <div className="min-w-0 max-w-[110px]">
                          <span className="block text-[11px] font-medium text-[#18181B] truncate">
                            {att.name}
                          </span>
                          <span className="block font-mono text-[9.5px] text-[#71717A]">
                            {att.sizeKb} KB
                          </span>
                        </div>
                        <button
                          type="button"
                          aria-label={`Quitar ${att.name}`}
                          onClick={() =>
                            setPendingAttachments((prev) => prev.filter((x) => x.id !== att.id))
                          }
                          className="text-[#9CA3AF] hover:text-[#18181B] cursor-pointer"
                        >
                          <X size={13} />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Stickers & Emojis Popover Tray */}
            <AnimatePresence>
              {pickerOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.18 }}
                  className="overflow-hidden bg-white border-t border-[#EAECEF]"
                >
                  <div className="p-3 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex p-0.5 rounded-xl bg-[#F8F9FA] border border-[#EAECEF] text-[11px]">
                        <button
                          type="button"
                          onClick={() => setPickerTab('stickers')}
                          className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${
                            pickerTab === 'stickers'
                              ? 'bg-white text-[#18181B] shadow-sm'
                              : 'text-[#71717A]'
                          }`}
                        >
                          Stickers Gym
                        </button>
                        <button
                          type="button"
                          onClick={() => setPickerTab('emojis')}
                          className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${
                            pickerTab === 'emojis'
                              ? 'bg-white text-[#18181B] shadow-sm'
                              : 'text-[#71717A]'
                          }`}
                        >
                          Emojis
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label="Cerrar stickers y emojis"
                        onClick={() => setPickerOpen(false)}
                        className="text-[#71717A] hover:text-[#18181B] cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="p-2 rounded-[14px] bg-[#F8F9FA] border border-[#F1F3F5]">
                      {pickerTab === 'stickers' ? (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                          {GYM_STICKERS.map((st) => (
                            <motion.button
                              key={st.id}
                              type="button"
                              whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                              onClick={async () => {
                                await publishPost({ sticker: st });
                                setPickerOpen(false);
                              }}
                              style={{
                                borderColor: `${st.color}30`,
                              }}
                              className="p-2 rounded-xl bg-white border hover:shadow-sm flex items-center gap-2 text-left transition-shadow cursor-pointer"
                            >
                              <span className="text-lg leading-none">{st.emoji}</span>
                              <div className="min-w-0">
                                <span
                                  style={{ color: st.color }}
                                  className="block font-display text-[10.5px] font-bold truncate"
                                >
                                  {st.label}
                                </span>
                                <span className="block text-[9.5px] text-[#71717A] truncate">
                                  {st.sub}
                                </span>
                              </div>
                            </motion.button>
                          ))}
                        </div>
                      ) : (
                        <div className="grid grid-cols-10 gap-1">
                          {CHAT_EMOJIS.map((em) => (
                            <button
                              key={em}
                              type="button"
                              onClick={() => setDraft((prev) => prev + em)}
                              className="h-8 rounded-lg hover:bg-white text-base flex items-center justify-center transition-colors cursor-pointer"
                            >
                              {em}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 bg-white border-t border-[#EAECEF] flex items-center gap-2"
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*,.pdf,.json,.csv,.txt"
                className="hidden"
                onChange={(e) => {
                  handleAttachFiles(e.target.files);
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                aria-label="Adjuntar imagen o archivo"
                onClick={() => fileInputRef.current?.click()}
                className="w-9 h-9 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[#52525B] hover:text-[#18181B] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Paperclip size={15} />
              </button>
              <button
                type="button"
                aria-label="Abrir stickers y emojis"
                onClick={() => setPickerOpen((v) => !v)}
                style={
                  pickerOpen
                    ? { borderColor: accentHex, color: accentHex }
                    : undefined
                }
                className="w-9 h-9 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[#52525B] hover:text-[#18181B] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Smile size={16} />
              </button>
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Publicar en #${activeGroup.name}…`}
                className="flex-1 min-w-0 min-h-[38px] px-3 rounded-xl border border-[#EAECEF] bg-[#FAFAFB] text-sm text-[#18181B] placeholder:text-[#9CA3AF] focus:bg-white focus:border-[#18181B] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Publicar mensaje"
                style={{ backgroundColor: accentHex }}
                className="w-9 h-9 rounded-xl text-white flex items-center justify-center hover:opacity-90 active:scale-95 transition-all shrink-0 cursor-pointer"
              >
                <Send size={14} />
              </button>
            </form>
            </section>
          </div>
        )}
      </div>

      {/* Depth-of-Field File Upload Toast Stack (@a1x45h) */}
      <AnimatePresence>
        {uploadToasts.length > 0 && (
          <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 w-[300px] pointer-events-none">
            <div className="relative h-[64px]">
              {uploadToasts.map((toast, i) => (
                <motion.div
                  key={toast.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18, scale: 0.92 }}
                  animate={{
                    opacity: Math.max(0.45, 1 - i * 0.22),
                    y: -i * 10,
                    scale: 1 - i * 0.05,
                    filter: `blur(${i * 1.6}px)`,
                  }}
                  exit={{ opacity: 0, y: 14, scale: 0.94 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  style={{ zIndex: 20 - i }}
                  className="absolute inset-x-0 bottom-0 p-3 rounded-2xl bg-white border border-[#EAECEF] shadow-[0_14px_36px_rgba(15,23,42,0.12)] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-[#18181B] truncate">{toast.name}</span>
                    <span className="font-mono text-[10px] text-[#71717A] shrink-0">
                      {toast.done ? 'Listo ✓' : `${toast.sizeKb} KB`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#F1F3F5] overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0.15 }}
                      animate={{ scaleX: toast.progress / 100 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        transformOrigin: 'left center',
                        backgroundColor: toast.done ? '#059669' : accentHex,
                      }}
                      className="h-full w-full rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
