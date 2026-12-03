"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import type { Photo } from "@/lib/program-pages";

/**
 * One landscape photo at a time, with arrows, dots and swipe to move through
 * the set.
 */
export function PhotoStack({ photos, labels }: { photos: Photo[]; labels: { prev: string; next: string } }) {
  const [[index, dir], setState] = useState<[number, number]>([0, 0]);
  const reduce = useReducedMotion();
  if (photos.length === 0) return null;

  const go = (step: number) => setState(([i]) => [(i + step + photos.length) % photos.length, step]);
  const photo = photos[index];
  const many = photos.length > 1;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-placeholder">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={photo.src}
            custom={dir}
            className="absolute inset-0 touch-pan-y"
            initial={reduce ? { opacity: 0 } : { x: `${dir * 100}%` }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: `${dir * -100}%` }}
            transition={{ type: "tween", duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            drag={many ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.4}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              quality={90}
              draggable={false}
              sizes="(max-width: 1024px) 100vw, 640px"
              className={photo.contain ? "object-contain p-2" : "object-cover"}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      {many && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <span className="flex flex-wrap gap-1.5" aria-hidden>
            {photos.map((p, i) => (
              <span key={p.src} className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-6 bg-navy" : "w-1.5 bg-navy/25"}`} />
            ))}
          </span>
          <span className="flex gap-2">
            <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="flex size-11 items-center justify-center rounded-full border border-navy/20 text-navy press hover:border-navy">
              <ArrowLeft size={18} weight="bold" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label={labels.next} className="flex size-11 items-center justify-center rounded-full bg-navy text-white press hover:bg-blue">
              <ArrowRight size={18} weight="bold" />
            </button>
          </span>
        </div>
      )}
    </div>
  );
}
