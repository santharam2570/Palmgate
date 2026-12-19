"use client";

import { useEffect, useId, useState } from "react";
import { Images, X } from "lucide-react";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategoryId,
  type GalleryItem,
} from "@/lib/gallery";
import { Reveal } from "./Reveal";

function tileShell(item: GalleryItem) {
  const span = item.span ?? "normal";
  if (span === "wide") return "sm:col-span-2 min-h-[17rem]";
  if (span === "tall") return "sm:row-span-2 min-h-[22rem] sm:min-h-full";
  return "min-h-[17rem]";
}

function GalleryTile({
  item,
  onOpen,
}: {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
}) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(item.src) && !failed;

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative h-full min-h-[17rem] w-full overflow-hidden rounded-3xl border border-ink-100 bg-ink-950 text-left shadow-sm outline-none transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-palm-400/40 hover:shadow-xl hover:shadow-palm-600/10 focus-visible:ring-2 focus-visible:ring-palm-500"
    >
      {showImage ? (
        <img
          src={item.src}
          alt={item.title}
          className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.28),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(14,116,144,0.45),transparent_50%),linear-gradient(160deg,#0b1220,#132033_45%,#0f2740)]">
          <div
            aria-hidden
            className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px]"
          />
          <span className="absolute top-5 left-5 inline-flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-palm-300 backdrop-blur-sm">
            <Images className="size-5" strokeWidth={1.75} />
          </span>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/25 to-transparent opacity-90 transition group-hover:opacity-100" />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
        <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-palm-300 uppercase">{item.category}</p>
        <h3 className="mt-1.5 font-display text-lg font-bold text-white sm:text-xl">{item.title}</h3>
        <p className="mt-1 text-sm text-ink-300">{item.caption}</p>
      </div>
    </button>
  );
}

export function GalleryGrid() {
  const [filter, setFilter] = useState<GalleryCategoryId>("all");
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [lightboxFailed, setLightboxFailed] = useState(false);
  const titleId = useId();

  const items = filter === "all" ? galleryItems : galleryItems.filter((item) => item.category === filter);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  useEffect(() => {
    setLightboxFailed(false);
  }, [active]);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {galleryCategories.map((cat) => {
          const selected = filter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "bg-palm-gradient text-white shadow-lg shadow-palm-600/25"
                  : "border border-ink-100 bg-white text-ink-600 hover:border-palm-400/40 hover:text-ink-950"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid auto-rows-[minmax(17rem,auto)] gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={(i % 6) * 60} className={`h-full ${tileShell(item)}`}>
            <GalleryTile item={item} onOpen={setActive} />
          </Reveal>
        ))}
      </div>

      {items.length === 0 && (
        <p className="mt-10 text-center text-ink-500">No photos in this category yet.</p>
      )}

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/80 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-ink-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-3 right-3 z-10 inline-flex size-10 items-center justify-center rounded-xl border border-white/15 bg-ink-950/70 text-white backdrop-blur-sm transition hover:border-palm-400/50"
              aria-label="Close"
            >
              <X className="size-5" />
            </button>

            <div className="relative aspect-[16/10] bg-ink-900">
              {active.src && !lightboxFailed ? (
                <img
                  src={active.src}
                  alt={active.title}
                  className="size-full object-contain"
                  onError={() => setLightboxFailed(true)}
                />
              ) : (
                <div className="flex size-full flex-col items-center justify-center gap-3 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.2),transparent_60%),#0b1220] px-6 text-center">
                  <Images className="size-10 text-palm-300" strokeWidth={1.5} />
                  <p className="max-w-sm text-sm text-ink-300">
                    Add <span className="font-mono text-palm-300">{active.src ?? "an image"}</span> under{" "}
                    <span className="font-mono text-palm-300">public/gallery/</span> to show this photo.
                  </p>
                </div>
              )}
            </div>

            <div className="border-t border-white/10 px-6 py-5">
              <p className="text-[0.65rem] font-semibold tracking-[0.2em] text-palm-300 uppercase">{active.category}</p>
              <h2 id={titleId} className="mt-1 font-display text-2xl font-bold text-white">
                {active.title}
              </h2>
              <p className="mt-1 text-sm text-ink-300">{active.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
