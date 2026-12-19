import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  Layers3,
  MonitorPlay,
  Wrench,
} from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { courseIncludes, getCourseDetail } from "@/lib/course-details";
import { allCourses, courseImage, type Course } from "@/lib/courses";

type CourseWithCategory = Course & { categoryId: string; categoryTitle: string };

export function CourseDetail({ course }: { course: CourseWithCategory }) {
  const detail = getCourseDetail(course.id);
  const related = allCourses.filter((item) => item.categoryId === course.categoryId && item.id !== course.id).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumb={course.name}
        eyebrow={course.categoryTitle}
        title={course.name}
        headline={course.summary}
        actions={[
          { label: "Enquire about this course", href: "/training#enquiry" },
          { label: "Browse all courses", href: "/#courses" },
        ]}
      />

      <section className="border-b border-ink-100 bg-white py-8">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          <Fact icon={Clock3} label="Duration" value={course.duration} />
          <Fact icon={MonitorPlay} label="Lessons" value={detail?.lessons ?? "Instructor-led"} />
          <Fact icon={GraduationCap} label="Level" value={detail?.level ?? "Beginner to Advanced"} />
          <Fact icon={Layers3} label="Modules" value={detail ? `${detail.syllabus.length} modules` : `${course.details.length} focus areas`} />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <Reveal>
            <div className="relative h-72 overflow-hidden rounded-[1.75rem] sm:h-96">
              <Image
                src={courseImage(course.id)}
                alt={`${course.name} training`}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <h2 className="mt-10 font-display text-3xl font-bold text-ink-950">Course overview</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-500">{detail?.overview ?? course.summary}</p>
            {detail?.audience && (
              <p className="mt-5 text-base leading-relaxed text-ink-600">
                <span className="font-semibold text-ink-950">Who it&apos;s for: </span>
                {detail.audience}
              </p>
            )}
          </Reveal>

          <Reveal delay={80} className="rounded-[1.75rem] border border-ink-100 bg-ink-50 p-7 sm:p-8 lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">Course details</p>
            <ul className="mt-5 space-y-3">
              {course.details.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm font-medium text-ink-700">
                  <Check className="mt-0.5 size-4 shrink-0 text-palm-600" strokeWidth={2.5} />
                  {item}
                </li>
              ))}
            </ul>
            {detail?.certification && (
              <p className="mt-6 flex items-start gap-2.5 border-t border-ink-100 pt-5 text-sm text-ink-600">
                <Award className="mt-0.5 size-4 shrink-0 text-palm-600" />
                {detail.certification}
              </p>
            )}
            <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">What&apos;s included</p>
            <ul className="mt-4 space-y-2">
              {courseIncludes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink-700">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-palm-600" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/training#enquiry"
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-palm-gradient px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-palm-600/25"
            >
              Enquire now
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {detail && (
        <>
          <section className="bg-ink-50 py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">Curriculum</p>
                  <h2 className="mt-2 font-display text-3xl font-bold text-ink-950">{course.name} syllabus</h2>
                </div>
                <p className="text-sm font-medium text-ink-500">
                  {detail.syllabus.length} modules · {detail.lessons} · {course.duration}
                </p>
              </div>
              <ol className="mt-8 space-y-3">
                {detail.syllabus.map((module, i) => (
                  <li key={module.title}>
                    <details
                      open={i === 0}
                      className="group rounded-2xl border border-ink-100 bg-white transition-[border-color,box-shadow] duration-300 open:border-palm-400/50 open:shadow-lg open:shadow-palm-600/10"
                    >
                      <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-palm-50 font-display text-sm font-bold text-palm-700 transition group-open:bg-palm-gradient group-open:text-white">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="flex-1 font-display font-semibold text-ink-950">{module.title}</span>
                        <span className="hidden text-xs font-semibold text-ink-400 sm:inline">{module.topics.length} topics</span>
                        <ChevronDown className="size-5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180" />
                      </summary>
                      <ul className="grid gap-2 px-4 pb-5 sm:grid-cols-2 sm:pr-5 sm:pl-[4.75rem]">
                        {module.topics.map((topic) => (
                          <li key={topic} className="flex items-start gap-2.5 text-sm text-ink-500">
                            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-palm-400" />
                            {topic}
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="bg-white py-16 sm:py-20">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">Hands-on practice</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-ink-950">Projects you will work on</h2>
                <ol className="mt-8 space-y-4">
                  {detail.projects.map((project, i) => (
                    <li key={project} className="flex gap-4 rounded-2xl border border-ink-100 bg-ink-50 p-5">
                      <span className="font-display text-lg font-bold text-palm-700">{String(i + 1).padStart(2, "0")}</span>
                      <p className="text-sm font-medium leading-relaxed text-ink-700">{project}</p>
                    </li>
                  ))}
                </ol>
              </Reveal>
              <Reveal delay={80}>
                <p className="text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">Career paths</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-ink-950">Roles this course prepares you for</h2>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {detail.roles.map((role) => (
                    <li key={role} className="rounded-full border border-ink-100 bg-ink-50 px-4 py-2 text-sm font-semibold text-ink-800">
                      {role}
                    </li>
                  ))}
                </ul>
                {detail.tools.length > 0 && (
                  <>
                    <p className="mt-10 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">
                      <Wrench className="size-3.5" /> Tools covered
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {detail.tools.map((tool) => (
                        <li key={tool} className="rounded-full bg-palm-50 px-3.5 py-1.5 text-sm font-semibold text-palm-700">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </Reveal>
            </div>
          </section>

          <section className="bg-ink-50 py-16 sm:py-20">
            <div className="mx-auto max-w-3xl px-5 sm:px-8">
              <p className="text-center text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">FAQs</p>
              <h2 className="mt-2 text-center font-display text-3xl font-bold text-ink-950">Course questions</h2>
              <div className="mt-8 space-y-3">
                {detail.faqs.map((faq) => (
                  <details key={faq.question} className="group rounded-2xl border border-ink-100 bg-white p-5 open:border-palm-400/40">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-ink-950 [&::-webkit-details-marker]:hidden">
                      {faq.question}
                      <ChevronDown className="size-5 shrink-0 text-ink-400 transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {related.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-palm-700 uppercase">More in {course.categoryTitle}</p>
                <h2 className="mt-2 font-display text-3xl font-bold text-ink-950">Related courses</h2>
              </div>
              <Link href="/#courses" className="hidden items-center gap-1.5 text-sm font-semibold text-palm-700 sm:inline-flex">
                View all courses <ArrowRight className="size-4" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-5 md:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <Link
                    href={`/courses/${item.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-ink-100 bg-ink-50 transition hover:border-palm-400/40 hover:shadow-lg hover:shadow-palm-600/10"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Image src={courseImage(item.id)} alt="" fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="font-display text-lg font-bold text-ink-950">{item.name}</h3>
                      <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-ink-500">
                        <Clock3 className="size-4 text-palm-600" />
                        {item.duration}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-palm-700">
                        View details <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand className="pb-24 sm:pb-32" />
    </>
  );
}

function Fact({ icon: Icon, label, value }: { icon: typeof BookOpen; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-ink-50 px-4 py-3">
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-palm-50 text-palm-700">
        <Icon className="size-5" />
      </span>
      <span>
        <span className="block text-[0.65rem] font-semibold tracking-[0.18em] text-ink-400 uppercase">{label}</span>
        <span className="font-display text-sm font-bold text-ink-950">{value}</span>
      </span>
    </div>
  );
}
