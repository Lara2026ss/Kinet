'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Cpu, Orbit, ShieldCheck, Waves } from 'lucide-react';
import { AlvryxLogo } from '@/components/brand/AlvryxLogo';
import { AmbientField } from './AmbientField';

const disciplines = [
  { icon: Waves, label: 'Software nativo', detail: 'Procesamiento de señal' },
  { icon: Orbit, label: 'Simulación', detail: 'Modelos físicos interactivos' },
  { icon: ShieldCheck, label: 'Distribución', detail: 'Integridad verificable' },
];

export function HeroEditorial() {
  const reduced = useReducedMotion();
  return (
    <section className="alvryx-hero" aria-labelledby="hero-title">
      <AmbientField />
      <div className="alvryx-hero__grid" aria-hidden="true" />
      <div className="alvryx-hero__inner">
        <motion.div
          className="alvryx-hero__eyebrow"
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <AlvryxLogo variant="icon" size={26} animated={false} />
          <span>ALVRYX <i> / </i> Ingeniería de sistemas</span>
          <span className="alvryx-hero__live"><b /> Sistemas en desarrollo</span>
        </motion.div>

        <div className="alvryx-hero__composition">
          <div className="alvryx-hero__copy">
            <motion.h1
              id="hero-title"
              initial={reduced ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08 }}
            >
              Sistemas hechos para <span>pensar más lejos.</span>
            </motion.h1>
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
            >
              ALVRYX desarrolla software de alto rendimiento, simulaciones físicas e infraestructura digital con herramientas verificables y controladas.
            </motion.p>
            <motion.div
              className="alvryx-hero__actions"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.3 }}
            >
              <Link href="/products" className="alvryx-button alvryx-button--primary">Explorar el ecosistema <ArrowRight size={16} /></Link>
              <Link href="/about" className="alvryx-button alvryx-button--quiet">Conocer ALVRYX <ArrowUpRight size={15} /></Link>
            </motion.div>
          </div>

          <motion.div
            className="alvryx-hero__instrument"
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.16 }}
            aria-label="Disciplinas de ingeniería de ALVRYX"
          >
            <div className="alvryx-hero__instrument-head"><span>CAMPO DE TRABAJO</span><span>01 — 03</span></div>
            <div className="alvryx-hero__seal"><Cpu size={24} strokeWidth={1.15} /><span>ALVRYX<br /><small>ENGINEERING SYSTEMS</small></span></div>
            <div className="alvryx-hero__orbit alvryx-hero__orbit--outer" />
            <div className="alvryx-hero__orbit alvryx-hero__orbit--inner" />
            <div className="alvryx-hero__disciplines">
              {disciplines.map(({ icon: Icon, label, detail }, index) => (
                <div className="alvryx-hero__discipline" key={label}>
                  <span className="alvryx-hero__discipline-icon"><Icon size={16} /></span>
                  <span className="alvryx-hero__discipline-copy"><b>{label}</b><small>{detail}</small></span>
                  <span className="alvryx-hero__discipline-index">0{index + 1}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="alvryx-hero__foot">
          <span>Software · Simulación · Infraestructura</span>
          <a href="#ecosystem-intro">Descubrir <ArrowDown size={14} /></a>
        </div>
      </div>
    </section>
  );
}
