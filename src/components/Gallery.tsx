"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GALLERY_PLACEHOLDERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/**
 * Gallery section — currently uses Unsplash placeholders.
 *
 * FUTURE: Map images from the database, e.g.:
 *   const images = await db.gallery.findMany({ where: { published: true } })
 *   {images.map((img) => <GalleryItem key={img.id} src={img.url} alt={img.caption} />)}
 */
export default function Gallery() {
  return (
    <section
      id="gallery"
      className="scroll-mt-8 bg-canvas-deep/40 px-6 py-20 sm:py-28"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-xl">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-terracotta">
            Studio snaps
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 font-serif text-3xl text-ink sm:text-4xl md:text-5xl"
          >
            Canvas, totes & acrylic moments
          </h2>
          <p className="mt-4 text-ink-muted">
            Brushstrokes on stretched canvas and cotton bags — paint-stained
            tables and pieces walking out still drying.
          </p>
        </div>

        {/* Placeholder masonry grid — swap GALLERY_PLACEHOLDERS for DB images */}
        <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {GALLERY_PLACEHOLDERS.map((item, i) => (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mb-4 break-inside-avoid"
            >
              <figure
                className={cn(
                  "relative overflow-hidden rounded-xl bg-border-warm",
                  item.span === "tall" && "aspect-[3/4]",
                  item.span === "wide" && "aspect-[4/3]",
                  item.span === "square" && "aspect-square",
                )}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover transition duration-700 hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </figure>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
