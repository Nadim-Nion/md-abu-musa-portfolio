import { Expand } from "lucide-react";
import { photos } from "../data/profile";

type GalleryProps = {
  show: (i: number) => void;
};

export const Gallery = ({ show }: GalleryProps) => {
  return (
    <section
      id="Gallery"
      className="wrap blockspace"
      aria-labelledby="gallery-title"
    >
      {/* Section Header */}
      <small>Professional moments</small>

      <h2 id="gallery-title">Gallery</h2>

      {/* Gallery Grid */}
      <div
        className="
          mt-8 grid grid-cols-1 gap-5
          sm:grid-cols-2
          lg:grid-cols-3
          xl:gap-6
        "
      >
        {photos.map(([url, title, description], i) => (
          <button
            key={url}
            type="button"
            onClick={() => show(i)}
            aria-label={`View ${title}`}
            className="
              group flex h-full w-full cursor-pointer
              flex-col overflow-hidden rounded-2xl
              border border-slate-200
              bg-white text-left shadow-sm
              transition-all duration-300
              hover:-translate-y-1
              hover:border-slate-300
              hover:shadow-xl
              focus-visible:outline-2
              focus-visible:outline-offset-4
              focus-visible:outline-blue-600
              motion-reduce:transform-none
            "
          >
            {/* Image */}
            <span
              className="
                relative block aspect-4/3 w-full
                overflow-hidden bg-slate-100
              "
            >
              <img
                src={url}
                alt={title}
                loading="lazy"
                decoding="async"
                className="
                  h-full w-full object-cover
                  object-center
                  transition-transform duration-500
                  ease-out
                  group-hover:scale-105
                  motion-reduce:transform-none
                "
              />

              {/* Hover Overlay */}
              <span
                aria-hidden="true"
                className="
                  absolute inset-0
                  bg-black/0
                  transition-colors duration-300
                  group-hover:bg-black/15
                "
              />

              {/* Expand Icon */}
              <span
                className="
                  absolute right-3 top-3
                  flex size-10 items-center
                  justify-center rounded-full
                  bg-black/45 text-white
                  backdrop-blur-sm
                  transition-all duration-300
                  group-hover:bg-black/70
                "
              >
                <Expand size={18} aria-hidden="true" />
              </span>
            </span>

            {/* Image Information */}
            <span className="flex flex-1 flex-col gap-2 p-5">
              {/* Title */}
              <span
                className="
                  block text-base font-semibold
                  leading-snug tracking-tight
                  text-slate-900
                  transition-colors duration-300
                  group-hover:text-blue-700
                  lg:text-lg
                "
              >
                {title}
              </span>

              {/* Description */}
              <span
                className="
                  block text-sm
                  leading-relaxed text-slate-600
                "
              >
                {description}
              </span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};
