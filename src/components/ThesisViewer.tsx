import { ChevronLeft, ChevronRight, Download, X } from "lucide-react";
import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import thesis from "../assets/Md-Abu-Musa-MBA-Thesis.pdf";

export const ThesisViewer = ({ close }: { close: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [pdf, setPdf] = useState<PDFDocumentProxy>();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("Loading thesis…");
  const total = pdf?.numPages ?? 0;
  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    let disposed = false;
    let task: ReturnType<typeof import("pdfjs-dist").getDocument> | undefined;
    import("pdfjs-dist")
      .then(async (lib) => {
        if (disposed) return;
        lib.GlobalWorkerOptions.workerSrc = worker;
        task = lib.getDocument({
          url: thesis,
        });
        const doc = await task.promise;
        if (!disposed) setPdf(doc);
      })
      .catch(() => {
        if (!disposed)
          setStatus("Preview unavailable. Download the PDF to read it.");
      });
    return () => {
      disposed = true;
      modal.close();
      void task?.destroy();
    };
  }, []);
  useEffect(() => {
    if (!pdf) return;
    const host = frame.current!;
    let disposed = false;
    let render: RenderTask | undefined;
    host.replaceChildren();
    host.scrollTop = 0;
    setStatus("Loading page…");
    pdf
      .getPage(page)
      .then(async (sheet) => {
        if (disposed) return;
        const canvas = document.createElement("canvas");
        const scale =
          Math.min(
            1800,
            Math.max(900, host.clientWidth * Math.min(devicePixelRatio, 2)),
          ) / sheet.getViewport({ scale: 1 }).width;
        const viewport = sheet.getViewport({ scale });
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.className = "block w-full bg-white";
        canvas.setAttribute("aria-label", "MBA thesis page " + page);
        render = sheet.render({ canvas, viewport });
        await render.promise;
        if (!disposed) {
          host.replaceChildren(canvas);
          setStatus("");
        }
      })
      .catch(() => {
        if (!disposed)
          setStatus("Unable to display this page. Try the download link.");
      });
    return () => {
      disposed = true;
      render?.cancel();
    };
  }, [page, pdf]);
  return createPortal(
    <dialog
      ref={dialog}
      aria-label="MBA thesis"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onKeyDown={(e) => {
        if (e.target instanceof HTMLInputElement || !total) return;
        if (e.key === "ArrowRight") setPage(Math.min(total, page + 1));
        if (e.key === "ArrowLeft") setPage(Math.max(1, page - 1));
      }}
    >
      <div className="flex flex-col h-[88dvh]">
        <div className="flex items-center gap-3 px-4 py-2">
          <strong className="mr-auto">MBA thesis</strong>
          <a
            className="flex items-center gap-1 text-sm font-bold min-h-11"
            href={thesis}
            download="Md-Abu-Musa-MBA-Thesis.pdf"
          >
            <Download size={18} />
            Download
          </a>
          <button className="p-2" onClick={close} aria-label="Close preview">
            <X />
          </button>
        </div>
        <div className="relative flex-1 min-h-0 bg-slate-200">
          <div
            ref={frame}
            className="h-full overflow-auto overscroll-contain"
            tabIndex={0}
            aria-label="Thesis page"
            role="region"
          />
          {status && (
            <div
              role="status"
              className="absolute inset-0 grid place-items-center text-center text-slate-800 p-4"
            >
              {status}
            </div>
          )}
        </div>
        <div className="flex items-center justify-center gap-3 py-2">
          <button
            className="p-3 disabled:opacity-40"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft />
          </button>
          <form
            className="flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.querySelector("input")!;
              setPage(input.valueAsNumber);
              input.blur();
            }}
          >
            <input
              key={page}
              type="number"
              aria-label="Go to page"
              min={1}
              max={total}
              required
              disabled={!total}
              defaultValue={page}
              onBlur={(e) => {
                e.currentTarget.value = String(page);
              }}
              className="w-16 rounded border p-2 text-center"
            />
            <span aria-live="polite">
              <span className="sr-only">Page {page}</span> / {total || "…"}
            </span>
          </form>
          <button
            className="p-3 disabled:opacity-40"
            disabled={page >= total}
            onClick={() => setPage(page + 1)}
            aria-label="Next page"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </dialog>,
    document.body,
  );
};
