"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Brain, Building, Cloud, Code, Cog, Landmark, Megaphone, type LucideIcon } from "lucide-react";
import { courseCategories } from "@/lib/courses";
import { HeroDepartmentAnimation } from "./HeroDepartmentAnimation";
import styles from "./hero-course/departments.module.css";

const DEPARTMENT_MS = 14000;
const COURSE_MS = 5200;
const FADE_MS = 850;

const categoryIcons: Record<string, LucideIcon> = {
  sap: Landmark,
  "data-ai": Brain,
  software: Code,
  cloud: Cloud,
  marketing: Megaphone,
  mechanical: Cog,
  civil: Building,
};

const headlines: Record<string, string> = {
  sap: "SAP",
  "data-ai": "Data & AI",
  software: "Software",
  cloud: "Cloud",
  marketing: "Digital Marketing",
  mechanical: "Mechanical CAD",
  civil: "Civil CAD",
};

const departments = courseCategories.map((category) => ({
  ...category,
  headline: headlines[category.id] ?? category.title,
  courseLine: category.courses.map((course) => course.name.replace(/\s*\(.*\)$/, "")).join(", "),
}));

export function HeroDepartmentShowcase() {
  const [index, setIndex] = useState(0);
  const [courseIndex, setCourseIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const pendingIndex = useRef<number | null>(null);

  const department = departments[index];
  const featured = department.courses[courseIndex] ?? department.courses[0];
  const Icon = categoryIcons[department.id];

  const courseSummary = useMemo(
    () => `${department.courseLine}. ${department.courses.length} programmes in the UAE.`,
    [department],
  );

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  function requestDepartment(nextIndex: number) {
    if (reduceMotion) {
      pendingIndex.current = null;
      setLeaving(false);
      setIndex(nextIndex);
      setCourseIndex(0);
      return;
    }
    pendingIndex.current = nextIndex;
    setLeaving(true);
  }

  useEffect(() => {
    if (reduceMotion || leaving) return;
    const timer = window.setTimeout(() => {
      requestDepartment((index + 1) % departments.length);
    }, DEPARTMENT_MS);
    return () => window.clearTimeout(timer);
  }, [reduceMotion, leaving, index]);

  useEffect(() => {
    if (!leaving || reduceMotion) return;
    const timer = window.setTimeout(() => {
      const nextIndex = pendingIndex.current ?? (index + 1) % departments.length;
      pendingIndex.current = null;
      setIndex(nextIndex);
      setCourseIndex(0);
      setLeaving(false);
    }, FADE_MS);
    return () => window.clearTimeout(timer);
  }, [leaving, reduceMotion, index]);

  useEffect(() => {
    if (reduceMotion || leaving) return;
    const timer = window.setInterval(() => {
      setCourseIndex((value) => (value + 1) % department.courses.length);
    }, COURSE_MS);
    return () => window.clearInterval(timer);
  }, [reduceMotion, leaving, department.courses.length, department.id]);

  function selectDepartment(nextIndex: number) {
    if (nextIndex === index && !leaving) return;
    requestDepartment(nextIndex);
  }

  return (
    <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-x-8 lg:gap-y-0">
      <div className="min-w-0 lg:col-start-1 lg:row-start-1">
        <p className="text-sm font-semibold tracking-[0.22em] text-palm-300 uppercase">Palmgate International</p>
        <div key={`${department.id}-title`} className={leaving ? styles.copyLeave : styles.copySwap}>
          <h1 className="mt-5 font-display text-4xl leading-[1.05] font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Learn
            <span className="mt-1 block text-gradient">{department.headline}</span>
            from experts.
          </h1>
        </div>
      </div>

      <div className="relative mx-auto aspect-square w-full max-w-[22rem] overflow-hidden sm:max-w-[26rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-[36rem]">
        <div aria-hidden className="glow absolute inset-[8%] animate-pulse-glow text-palm-500/45 will-change-transform" />
        <div className={`${styles.stageWrap} ${leaving ? styles.stageLeave : ""}`}>
          <HeroDepartmentAnimation
            departmentId={department.id}
            departmentTitle={department.title}
            courses={department.courses}
            featured={featured}
          />
        </div>
      </div>

      <div className="min-w-0 lg:col-start-1 lg:row-start-2">
        <div key={`${department.id}-copy`} className={leaving ? styles.copyLeave : styles.copySwap}>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-palm-100 sm:text-lg">{courseSummary}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-400">{department.intro}</p>
        </div>

        <p className="mt-7 text-[0.7rem] font-semibold tracking-[0.2em] text-ink-400 uppercase">Browse by category</p>
        <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Training departments">
          {departments.map((item, itemIndex) => {
            const ItemIcon = categoryIcons[item.id];
            const active = itemIndex === index;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectDepartment(itemIndex)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition ${
                  active
                    ? "border-white bg-white text-ink-950 shadow-lg shadow-palm-500/20"
                    : "border-white/15 bg-white/5 text-white hover:border-palm-400/50 hover:bg-white/10"
                }`}
              >
                {ItemIcon ? <ItemIcon className="size-3.5" /> : null}
                {item.title}
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/#course-${department.id}`}
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-palm-gradient px-6 py-3.5 text-base font-semibold text-white shadow-xl shadow-palm-600/30 transition-shadow hover:shadow-palm-400/50"
          >
            {Icon ? <Icon className="size-4" /> : null}
            Explore {department.title}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-base font-semibold text-palm-200 transition-colors hover:text-white"
          >
            Free counselling
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
