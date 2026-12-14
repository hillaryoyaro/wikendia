"use client";

import { useState } from "react";
import { LayoutGrid } from "lucide-react";

import { SafeImage } from "@/components/shared/common/safe-image";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ListingGalleryProps = { images: string[]; title: string };

export function ListingGallery({ images, title }: ListingGalleryProps) {
  const [open, setOpen] = useState(false);
  const [main, ...rest] = images;

  if (!main) return <div className="aspect-[16/9] rounded-2xl bg-ink-100" />;

  const collage = images.length >= 5;
  const openAll = () => setOpen(true);

  return (
    <div className="relative">
      <div
        className={`grid gap-2 overflow-hidden rounded-2xl ${
          collage ? "md:grid-cols-4 md:grid-rows-2" : ""
        } h-[260px] sm:h-[360px] md:h-[440px]`}
      >
        <button
          type="button"
          onClick={openAll}
          aria-label="Open photo gallery"
          className={`relative overflow-hidden bg-ink-100 ${collage ? "md:col-span-2 md:row-span-2" : ""}`}
        >
          <SafeImage
            src={main}
            alt={title}
            width={1200}
            height={800}
            priority
            className="h-full w-full object-cover transition hover:brightness-95"
          />
        </button>

        {collage &&
          rest.slice(0, 4).map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={openAll}
              aria-label={`Open photo ${index + 2}`}
              className="relative hidden overflow-hidden bg-ink-100 md:block"
            >
              <SafeImage
                src={image}
                alt={`${title}, photo ${index + 2}`}
                width={600}
                height={400}
                className="h-full w-full object-cover transition hover:brightness-95"
              />
            </button>
          ))}
      </div>

      {images.length > 1 && (
        <button
          type="button"
          onClick={openAll}
          className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-lg border border-ink-300 bg-surface px-3 py-1.5 text-sm font-semibold text-ink-900 shadow-sm transition hover:bg-ink-100"
        >
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          Show all {images.length} photos
        </button>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90dvh] gap-0 overflow-hidden p-0 sm:max-w-3xl">
          <DialogHeader className="border-b border-ink-200 px-6 py-4">
            <DialogTitle className="truncate text-base font-semibold text-ink-900">{title}</DialogTitle>
            <DialogDescription className="sr-only">All photos of this place</DialogDescription>
          </DialogHeader>

          <div className="max-h-[calc(90dvh-4.5rem)] space-y-3 overflow-y-auto p-4">
            {images.map((image, index) => (
              <SafeImage
                key={image}
                src={image}
                alt={`${title}, photo ${index + 1}`}
                width={1200}
                height={800}
                className="w-full rounded-xl object-cover"
              />
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}