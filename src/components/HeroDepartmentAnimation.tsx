"use client";

import Image from "next/image";
import Link from "next/link";
import { courseImage, type Course } from "@/lib/courses";
import styles from "./hero-course/departments.module.css";

type HeroDepartmentAnimationProps = {
  departmentId: string;
  departmentTitle: string;
  courses: Course[];
  featured: Course;
};

function padCourses(courses: Course[], size: number) {
  if (courses.length === 0) return [];
  return Array.from({ length: size }, (_, i) => courses[i % courses.length]);
}

function splitRings(courses: Course[]) {
  if (courses.length <= 1) {
    return { outer: padCourses(courses, 6), inner: padCourses(courses, 4) };
  }
  if (courses.length <= 6) {
    return { outer: courses, inner: [...courses].reverse() };
  }
  const midpoint = Math.ceil(courses.length / 2);
  return {
    outer: courses.slice(0, midpoint),
    inner: courses.slice(midpoint),
  };
}

export function HeroDepartmentAnimation({ departmentId, departmentTitle, courses, featured }: HeroDepartmentAnimationProps) {
  const { outer, inner } = splitRings(courses);

  return (
    <div className={styles.stage} aria-label={`${departmentTitle} course images`}>
      <div aria-hidden className={`${styles.track} inset-[8%] border border-white/10`} />
      <div aria-hidden className={`${styles.track} inset-[22%] border border-dashed border-palm-400/25`} />

      <CourseOrbit key={`${departmentId}-outer`} courses={outer} radius={38} sizeClass="size-11 sm:size-14" reverse={false} />
      <CourseOrbit key={`${departmentId}-inner`} courses={inner} radius={25.5} sizeClass="size-9 sm:size-11" reverse />

      <div className={`${styles.chip} absolute top-[7%] left-[6%] z-20 hidden rounded-2xl border border-white/15 bg-ink-900/90 px-3 py-2 shadow-xl shadow-black/30 sm:block`}>
        <p className="text-[0.62rem] font-semibold tracking-[0.16em] text-palm-300 uppercase">Live now</p>
        <p className="mt-0.5 max-w-[9.5rem] truncate text-sm font-semibold text-white">{featured.name}</p>
      </div>

      <div className={`${styles.chip} absolute right-[4%] bottom-[10%] z-20 hidden rounded-2xl border border-white/15 bg-white px-3 py-2 shadow-xl shadow-black/25 sm:block`} style={{ animationDelay: "-1.6s" }}>
        <p className="text-sm font-semibold text-ink-950">{featured.name}</p>
        <p className="text-[0.7rem] text-ink-500">
          {featured.duration} · {departmentTitle}
        </p>
      </div>

      <div className="absolute top-1/2 left-1/2 z-10 size-[34%] -translate-x-1/2 -translate-y-1/2">
        <div className="absolute -inset-3 rounded-full bg-palm-400/25 blur-md" />
        <Link
          href={`/courses/${featured.id}`}
          className="relative block h-full w-full overflow-hidden rounded-full border-[3px] border-palm-400/80 shadow-[0_0_42px_rgb(48_204_249_/_0.4)]"
        >
          <span key={featured.id} className={`${styles.centerSwap} absolute inset-0`}>
            <Image
              src={courseImage(featured.id)}
              alt={featured.name}
              fill
              preload
              sizes="(min-width: 1024px) 220px, 42vw"
              className="object-cover"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-transparent" />
          </span>
        </Link>
      </div>
    </div>
  );
}

function CourseOrbit({
  courses,
  radius,
  sizeClass,
  reverse,
}: {
  courses: Course[];
  radius: number;
  sizeClass: string;
  reverse: boolean;
}) {
  return (
    <div className={reverse ? styles.orbitReverse : styles.orbit}>
      {courses.map((course, i) => {
        const angle = (i / courses.length) * 360 - 90;
        const rad = (angle * Math.PI) / 180;
        const x = Number((50 + Math.cos(rad) * radius).toFixed(3));
        const y = Number((50 + Math.sin(rad) * radius).toFixed(3));
        return (
          <Link
            key={`${course.id}-${i}`}
            href={`/courses/${course.id}`}
            title={course.name}
            className={`${styles.orbitTile} ${sizeClass}`}
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <span className={`${styles.orbitInner} relative overflow-hidden rounded-2xl border border-white/20 bg-ink-900 shadow-lg shadow-black/40`}>
              <Image src={courseImage(course.id)} alt={course.name} fill sizes="56px" className="object-cover" />
            </span>
          </Link>
        );
      })}
    </div>
  );
}
