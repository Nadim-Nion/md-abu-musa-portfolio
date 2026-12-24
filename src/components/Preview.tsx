import { useRef, useEffect } from "react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import { photos } from "../data/profile";
import cert from "../assets/images/certificates/training.webp";
export const Preview = ({
  index,
  set,
}: {
  index: number;
  set: (i: number | null) => void;
}) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  const [url, name] = photos[index] ?? [cert, "Leadership & selling skills"];
  const move = (step: number) =>
    index >= 0 && set((index + step + photos.length) % photos.length);
  return (
    <dialog
      ref={ref}
      aria-label={name}
      onCancel={() => set(null)}
      onClick={(e) => e.target === ref.current && set(null)}
      onKeyDown={(e) =>
        e.key === "ArrowLeft" ? move(-1) : e.key === "ArrowRight" && move(1)
      }
    >
      <div className="flex items-center justify-between p-4 gap-3">
        <b>{name}</b>
        {index >= 0 && (
          <span className="whitespace-nowrap text-sm ml-auto">
            {index + 1} / {photos.length}
          </span>
        )}
        {index >= 0 && (
          <>
            <button aria-label="Previous" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button aria-label="Next" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </>
        )}
        <button aria-label="Close" onClick={() => set(null)}>
          <X />
        </button>
      </div>
      <img src={url} alt={name} />
    </dialog>
  );
};
