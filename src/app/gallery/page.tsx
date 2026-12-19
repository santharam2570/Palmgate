import { Images } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { galleryItems } from "@/lib/gallery";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Gallery | Palmgate International UAE",
  description:
    "A look inside Palmgate International — training sessions, events, our office and the team behind corporate learning and business solutions in the UAE.",
  keywords: ["Palmgate gallery", "SAP training UAE", "Palmgate International photos"],
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumb="Gallery"
        eyebrow="Gallery"
        icon={Images}
        title={
          <>
            Moments from our <span className="text-gradient">training floor</span>
          </>
        }
        description={`Classroom sessions, events and day-to-day work at ${site.legalName} in the ${site.countryShort}.`}
        actions={[
          { label: "Browse photos", href: "#gallery" },
          { label: "Contact us", href: "/contact" },
        ]}
      >
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm">
          <p className="text-xs font-semibold tracking-[0.2em] text-palm-300 uppercase">In this gallery</p>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="text-[0.65rem] font-semibold tracking-[0.18em] text-ink-400 uppercase">Photos</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-white">{galleryItems.length}</dd>
            </div>
            <div className="border-t border-white/10 pt-4">
              <dt className="text-[0.65rem] font-semibold tracking-[0.18em] text-ink-400 uppercase">Themes</dt>
              <dd className="mt-1 text-sm font-medium text-ink-100">Training · Events · Office · Team</dd>
            </div>
          </dl>
        </div>
      </PageHero>

      <section id="gallery" className="relative scroll-mt-24 overflow-hidden bg-ink-50 py-20 sm:py-24">
        <div aria-hidden className="absolute inset-0 bg-grid-light mask-fade-y opacity-70" />
        <div aria-hidden className="glow absolute -top-40 -right-40 size-[36rem] text-palm-200/40" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryGrid />
        </div>
      </section>

      <CtaBand className="py-24 sm:py-32" />
    </>
  );
}
