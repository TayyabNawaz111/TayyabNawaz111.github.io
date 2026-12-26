import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { asset } from "../lib/assets.js";

/** Native <dialog>: focus trapping, Escape and focus return come from the browser. */
export default function ProjectGallery({ project, onClose }) {
  const ref = useRef(null);
  const [index, setIndex] = useState(0);
  const { images, title } = project;
  const current = images[index];
  const step = (by) => setIndex((i) => (i + by + images.length) % images.length);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
      aria-label={`${title} screenshots`}
      className="w-[min(60rem,calc(100vw-2rem))] max-w-none rounded-xl bg-raised p-0 text-ink backdrop:bg-black/80"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3">
        <p>
          <span className="font-display font-semibold">{title}</span>
          <span className="ml-3 text-muted">
            {current.label}, {index + 1} of {images.length}
          </span>
        </p>
        <button type="button" onClick={onClose} aria-label="Close" className="p-2 hover:text-apricot">
          <X size={20} />
        </button>
      </div>
      <img
        src={asset(current.src)}
        alt={`${title}: ${current.label}`}
        className="max-h-[70vh] w-full bg-ground object-contain"
      />
      {images.length > 1 && (
        <div className="flex justify-between px-5 py-3">
          <button type="button" onClick={() => step(-1)} className="btn-secondary !px-3">
            <ChevronLeft size={18} aria-hidden="true" /> Previous
          </button>
          <button type="button" onClick={() => step(1)} className="btn-secondary !px-3">
            Next <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}
    </dialog>
  );
}
