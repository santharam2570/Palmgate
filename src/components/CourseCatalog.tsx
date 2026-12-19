"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Building,
  Check,
  Clock3,
  Cloud,
  Code,
  Cog,
  Landmark,
  Megaphone,
  type LucideIcon,
} from "lucide-react";
import { courseCategories, courseImage, totalCourses, type CourseCategory } from "@/lib/courses";
import { site } from "@/lib/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

type CourseCatalogProps = {
  jsonLd?: boolean;
};

const categoryIcons: Record<string, LucideIcon> = {
  sap: Landmark,
  "data-ai": Brain,
  software: Code,
  cloud: Cloud,
  marketing: Megaphone,
  mechanical: Cog,
  civil: Building,
};

export function CourseCatalog({ jsonLd = false }: CourseCatalogProps) {
  const [active, setActive] = useState<string>("all");
  const visible = useMemo(
    () => (active === "all" ? courseCategories : courseCategories.filter((category) => category.id === active)),
    [active],
  );

  const catalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courseCategories.flatMap((category) => category.courses).map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        name: course.name,
        description: `${course.summary} ${course.details.join(". ")}`,
        image: `${site.url}${courseImage(course.id)}`,
        timeRequired: course.duration,
        provider: { "@type": "Organization", name: site.legalName },
      },
    })),
  };

  return (
    <section id="courses" className="relative scroll-mt-20 overflow-hidden bg-ink-50 py-24 sm:py-32">
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd).replace(/</g, "\\u003c") }}
        />
      )}
      <div aria-hidden className="absolute inset-0 bg-grid-light mask-fade-y" />
      <div aria-hidden className="glow absolute -top-60 -right-40 size-[44rem] text-palm-200/50" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Training courses"
          title={
            <>
              Programmes across <span className="text-gradient">seven career tracks</span>
            </>
          }
          description={`${totalCourses} courses in SAP, Data & AI, Software, Cloud, Marketing, Mechanical and Civil. Each card shows a photo, the course name, what it covers and the duration.`}
        />

        <Reveal className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Course categories"
            className="flex w-full max-w-6xl flex-wrap justify-center gap-2 rounded-[1.75rem] border border-ink-100 bg-white p-2 shadow-sm sm:rounded-full"
          >
            <CategoryTab id="all" label="All" count={totalCourses} active={active === "all"} onSelect={setActive} />
            {courseCategories.map((category) => (
              <CategoryTab
                key={category.id}
                id={category.id}
                label={category.title}
                count={category.courses.length}
                active={active === category.id}
                onSelect={setActive}
                icon={categoryIcons[category.id]}
              />
            ))}
          </div>
        </Reveal>

        <div className="mt-14 space-y-16">
          {visible.map((category) => (
            <CategoryBlock
              key={category.id}
              category={category}
              index={courseCategories.findIndex((item) => item.id === category.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoryTab({
  id,
  label,
  count,
  active,
  onSelect,
  icon: Icon,
}: {
  id: string;
  label: string;
  count: number;
  active: boolean;
  onSelect: (id: string) => void;
  icon?: LucideIcon;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => onSelect(id)}
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
        active ? "bg-palm-gradient text-white shadow-lg shadow-palm-600/25" : "bg-ink-50 text-ink-600 hover:text-ink-950"
      }`}
    >
      {Icon && <Icon className="size-3.5" />}
      {label}
      <span className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20 text-white" : "bg-white text-ink-500"}`}>{count}</span>
    </button>
  );
}

function CategoryBlock({ category, index }: { category: CourseCategory; index: number }) {
  const Icon = categoryIcons[category.id] ?? Landmark;

  return (
    <div id={`course-${category.id}`} className="scroll-mt-28">
      <Reveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="flex items-start gap-4">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-palm-gradient text-white shadow-lg shadow-palm-600/25">
            <Icon className="size-6" />
          </span>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">
              Category {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-ink-950 sm:text-3xl">{category.title}</h3>
            <p className="mt-2 max-w-xl text-ink-500">{category.intro}</p>
          </div>
        </div>
        <p className="text-sm font-semibold text-palm-700">{category.courses.length} courses</p>
      </Reveal>

      <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {category.courses.map((course, i) => (
          <Reveal as="li" key={course.id} delay={(i % 3) * 80}>
            <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-ink-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-palm-400/40 hover:shadow-xl hover:shadow-palm-600/10">
              <div className="relative">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={courseImage(course.id)}
                    alt={`${course.name} training`}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <span className="absolute right-4 -bottom-6 inline-flex size-12 items-center justify-center rounded-full bg-palm-gradient text-white shadow-lg shadow-palm-600/30 ring-4 ring-white">
                  <Icon className="size-5" />
                </span>
              </div>

              <div className="flex flex-1 flex-col px-5 pt-9 pb-5">
                <h4 className="font-display text-lg leading-snug font-bold text-ink-950">{course.name}</h4>
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-ink-500">
                  <Clock3 className="size-4 text-palm-600" />
                  {course.duration}
                </p>
                <ul className="mt-4 flex-1 space-y-2">
                  {course.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-sm text-ink-700">
                      <Check className="mt-0.5 size-4 shrink-0 text-palm-600" strokeWidth={2.5} />
                      {detail}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex justify-end border-t border-ink-100 pt-4">
                  <Link
                    href={`/courses/${course.id}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-palm-50 px-3.5 py-2 text-sm font-semibold text-palm-700 transition hover:bg-palm-100"
                  >
                    View Details
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
