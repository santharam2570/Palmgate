import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CourseDetail } from "@/components/CourseDetail";
import { allCourses, getCourse } from "@/lib/courses";
import { getCourseDetail } from "@/lib/course-details";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return allCourses.map((course) => ({ courseId: course.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = getCourse(courseId);
  if (!course) return {};
  const detail = getCourseDetail(courseId);
  return pageMetadata({
    title: `${course.name} Training in UAE | Palmgate`,
    description: detail?.overview ?? course.summary,
    keywords: [course.name, `${course.categoryTitle} training UAE`],
    path: `/courses/${course.id}`,
  });
}

export default function CourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  return (
    <Suspense>
      <CourseDetailLoader params={params} />
    </Suspense>
  );
}

async function CourseDetailLoader({ params }: { params: Promise<{ courseId: string }> }) {
  const { courseId } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();
  return <CourseDetail course={course} />;
}
