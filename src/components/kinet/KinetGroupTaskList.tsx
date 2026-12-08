'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronUp, ListChecks, Plus, Trash2 } from 'lucide-react';

export interface GroupTaskItem {
  id: string;
  title: string;
  meta: string;
  done: boolean;
  createdBy: string;
  createdAt: string;
}

interface KinetGroupTaskListProps {
  groupName: string;
  tasks: GroupTaskItem[];
  accentHex: string;
  onAddTask: (title: string, meta: string) => Promise<void>;
  onToggleTask: (taskId: string) => Promise<void>;
  onDeleteTask: (taskId: string) => Promise<void>;
}

const TASK_TAGS = ['Fuerza', 'Reto', 'Material', 'Cardio', 'Grupo'];

/**
 * Combines:
 * - @maybepratik: height: 1lh checkbox slot inside flex-start rows so multi-line labels stay optically centered on line 1.
 * - @nazmijavierl: pure-white collapsible card, status pill + progress track, #F8F9FA inset tray, and elevated active task card.
 */
export function KinetGroupTaskList({
  groupName,
  tasks,
  accentHex,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}: KinetGroupTaskListProps) {
  const prefersReduced = useReducedMotion();
  const [collapsed, setCollapsed] = useState(false);
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('Fuerza');
  const [submitting, setSubmitting] = useState(false);

  const completed = tasks.filter((t) => t.done).length;
  const total = tasks.length;
  const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
  const allDone = total > 0 && completed === total;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newTitle.trim();
    if (!clean || submitting) return;
    setSubmitting(true);
    try {
      await onAddTask(clean, selectedTag);
      setNewTitle('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[20px] border border-[#EAECEF] bg-white shadow-[0_6px_24px_rgba(15,23,42,0.035)] overflow-hidden">
      {/* Header (@nazmijavierl) */}
      <div className="px-4 py-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              style={{ backgroundColor: `${accentHex}14`, color: accentHex }}
              className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            >
              <ListChecks size={16} />
            </span>
            <div className="min-w-0">
              <span className="block font-mono text-[10px] text-[#71717A] truncate">
                Lista del grupo · #{groupName}
              </span>
              <h3 className="font-display text-[14.5px] font-semibold text-[#18181B] truncate">
                Tareas y retos compartidos
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? 'Expandir lista del grupo' : 'Contraer lista del grupo'}
            className="w-7 h-7 rounded-full border border-[#EAECEF] bg-[#FAFAFB] hover:bg-white text-[#52525B] flex items-center justify-center cursor-pointer"
          >
            <motion.span
              animate={{ rotate: collapsed ? 180 : 0 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              <ChevronUp size={14} />
            </motion.span>
          </button>
        </div>

        {/* Status Pill + Progress Bar */}
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-medium shrink-0 ${
              allDone
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-[#FAFAFB] text-[#18181B] border border-[#EAECEF]'
            }`}
          >
            <span
              style={{ backgroundColor: allDone ? '#059669' : accentHex }}
              className="w-1.5 h-1.5 rounded-full"
            />
            <span>{allDone ? 'Listo' : 'Activa'}</span>
          </span>

          <div className="flex-1 h-[5px] rounded-full bg-[#F1F3F5] overflow-hidden">
            <motion.div
              initial={false}
              animate={{ scaleX: pct / 100 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              style={{
                transformOrigin: 'left center',
                backgroundColor: allDone ? '#059669' : accentHex,
              }}
              className="h-full w-full rounded-full"
            />
          </div>

          <span className="font-mono text-[10.5px] text-[#71717A] tabular-nums shrink-0">
            {completed} de {total}
          </span>
        </div>
      </div>

      {/* Collapsible #F8F9FA Inset Tray */}
      <AnimatePresence initial={false}>
        {!collapsed && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden px-3 pb-3"
          >
            <div className="rounded-[16px] bg-[#F8F9FA] border border-[#F1F3F5] p-2 space-y-1.5">
              {tasks.length === 0 ? (
                <p className="py-4 text-center text-xs text-[#9CA3AF]">
                  Agrega una meta, ejercicio en común o recordatorio para tu grupo.
                </p>
              ) : (
                tasks.map((task) => {
                  const isElevated = activeTaskId === task.id && !task.done;
                  return (
                    <motion.div
                      key={task.id}
                      layout={!prefersReduced}
                      onMouseEnter={() => setActiveTaskId(task.id)}
                      onMouseLeave={() => setActiveTaskId(null)}
                      className={`group flex items-start gap-2.5 px-3 py-2.5 rounded-[13px] transition-all ${
                        isElevated
                          ? 'bg-white border border-[#EAECEF] shadow-[0_6px_18px_rgba(15,23,42,0.05)]'
                          : 'border border-transparent hover:bg-white/75'
                      }`}
                    >
                      {/* @maybepratik exact 1lh optical alignment slot */}
                      <span
                        style={{ height: '1lh' }}
                        className="inline-flex items-center shrink-0 text-[13px] leading-[1.45]"
                      >
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={task.done}
                          aria-label={task.title}
                          onClick={() => onToggleTask(task.id)}
                          style={
                            task.done
                              ? { backgroundColor: accentHex, borderColor: accentHex }
                              : undefined
                          }
                          className={`w-[17px] h-[17px] rounded-[5px] border flex items-center justify-center transition-colors cursor-pointer ${
                            task.done
                              ? 'text-white'
                              : 'bg-white border-[#D4D4D8] hover:border-[#18181B] text-transparent'
                          }`}
                        >
                          <Check size={11} strokeWidth={2.8} />
                        </button>
                      </span>

                      <div className="flex-1 min-w-0">
                        <p
                          className={`text-[13px] leading-[1.45] transition-colors ${
                            task.done ? 'line-through text-[#9CA3AF]' : 'text-[#18181B] font-medium'
                          }`}
                        >
                          {task.title}
                        </p>
                        <div className="flex items-center gap-2 mt-0.5 font-mono text-[10px] text-[#71717A]">
                          <span>{task.meta}</span>
                          <span>·</span>
                          <span>{task.createdBy}</span>
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label="Eliminar tarea"
                        onClick={() => onDeleteTask(task.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-[#9CA3AF] hover:text-red-600 transition-opacity cursor-pointer shrink-0"
                      >
                        <Trash2 size={12} />
                      </button>
                    </motion.div>
                  );
                })
              )}

              {/* Inline Quick-Add Row inside the #F8F9FA tray */}
              <form onSubmit={handleSubmit} className="pt-1.5 space-y-2">
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="+ Añadir tarea, reto o material al grupo…"
                    className="flex-1 min-w-0 min-h-[34px] px-3 rounded-xl border border-[#EAECEF] bg-white text-xs text-[#18181B] placeholder:text-[#A1A1AA] focus:border-[#18181B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={submitting || !newTitle.trim()}
                    style={{ backgroundColor: accentHex }}
                    className="min-h-[34px] px-3 rounded-xl text-white text-xs font-medium inline-flex items-center gap-1 hover:opacity-90 disabled:opacity-50 cursor-pointer shrink-0"
                  >
                    <Plus size={13} />
                    <span>Agregar</span>
                  </button>
                </div>
                <div className="flex items-center gap-1 flex-wrap px-0.5">
                  {TASK_TAGS.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setSelectedTag(tag)}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-mono transition-colors cursor-pointer ${
                        selectedTag === tag
                          ? 'bg-[#18181B] text-white'
                          : 'bg-white border border-[#EAECEF] text-[#71717A] hover:text-[#18181B]'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
