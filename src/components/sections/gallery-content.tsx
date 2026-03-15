"use client";

import { useState, useCallback } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ImageWithFallback } from "@/components/ui/image-with-fallback";
import { GALLERY_IMAGES } from "@/constants";

const FILTERS = [
  { key: "all", labelKey: "filter_all" },
  { key: "events", labelKey: "filter_events" },
  { key: "daily", labelKey: "filter_daily" },
  { key: "campus", labelKey: "filter_campus" },
] as const;

type FilterKey = (typeof FILTERS)[number]["key"];

export function GalleryContent() {
  const t = useTranslations("gallery");
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredImages = GALLERY_IMAGES.filter((img) => {
    if (activeFilter === "all") return true;
    return img.category === activeFilter;
  });

  const selectedImg =
    selectedImage !== null ? filteredImages[selectedImage] : null;

  const goPrev = useCallback(() => {
    if (selectedImage === null) return;
    setSelectedImage((prev) =>
      prev === null ? null : prev === 0 ? filteredImages.length - 1 : prev - 1
    );
  }, [selectedImage, filteredImages.length]);

  const goNext = useCallback(() => {
    if (selectedImage === null) return;
    setSelectedImage((prev) =>
      prev === null ? null : prev === filteredImages.length - 1 ? 0 : prev + 1
    );
  }, [selectedImage, filteredImages.length]);

  return (
    <>
      <header className="bg-gradient-to-br from-primary-900 to-primary-800 py-20">
        <Container className="text-center">
          <h1 className="font-serif text-4xl font-bold text-white md:text-5xl">
            {t("page_title")}
          </h1>
          <p className="mt-4 text-primary-100">{t("page_subtitle")}</p>
        </Container>
      </header>

      <section className="bg-white py-20">
        <Container>
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {FILTERS.map(({ key, labelKey }) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  activeFilter === key
                    ? "bg-primary-500 text-white"
                    : "bg-warm-100 text-warm-600 hover:bg-warm-200"
                }`}
              >
                {t(labelKey)}
              </button>
            ))}
          </div>

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {filteredImages.map((img, index) => (
              <div
                key={`${img.src}-${index}`}
                className="mb-4 break-inside-avoid"
              >
                <button
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className="block w-full cursor-pointer text-left"
                >
                  <ImageWithFallback
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    className="w-full rounded-xl object-cover"
                  />
                </button>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {selectedImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={(e) => e.target === e.currentTarget && setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            className="absolute right-4 top-4 rounded-full p-2 text-white hover:bg-white/20 transition-colors"
            aria-label="Close"
          >
            <X className="h-8 w-8" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-white hover:bg-white/20 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-10 w-10" />
          </button>

          <div className="relative max-h-[90vh] max-w-[90vw]">
            <ImageWithFallback
              src={selectedImg.src}
              alt={selectedImg.alt}
              width={selectedImg.width}
              height={selectedImg.height}
              className="max-h-[90vh] w-auto rounded-lg object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-white hover:bg-white/20 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="h-10 w-10" />
          </button>
        </div>
      )}
    </>
  );
}
