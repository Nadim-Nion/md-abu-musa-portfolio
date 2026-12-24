import { useEffect, useRef } from "react";
import { Download, X } from "lucide-react";
import { motion } from "framer-motion";

import type { Certificate } from "../data/profile";

type CertificateModalProps = {
  certificate: Certificate;
  onClose: () => void;
};

export const CertificateModal = ({
  certificate,
  onClose,
}: CertificateModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="certificate-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-0 m-auto w-[95vw] max-w-5xl
        max-h-[92dvh] overflow-y-auto
        rounded-2xl bg-white p-0 text-slate-900
        shadow-2xl backdrop:bg-black/80
        backdrop:backdrop-blur-sm
        dark:bg-slate-900 dark:text-white
      "
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        {/* Modal Header */}
        <div
          className="
            sticky top-0 z-10 flex items-center
            justify-between gap-4 border-b
            border-slate-200 bg-white p-4
            dark:border-slate-700 dark:bg-slate-900
            sm:px-6
          "
        >
          <h3
            id="certificate-title"
            className="text-base font-semibold sm:text-xl"
          >
            {certificate.title}
          </h3>

          <div className="flex shrink-0 items-center gap-2">
            {/* Download */}
            <a
              href={certificate.image}
              download={`${certificate.title}.webp`}
              aria-label="Download certificate"
              title="Download certificate"
              className="
                rounded-full p-2.5 transition-colors
                hover:bg-slate-100 dark:hover:bg-slate-800
              "
            >
              <Download size={21} />
            </a>

            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate"
              title="Close"
              className="
                cursor-pointer rounded-full p-2.5
                transition-colors hover:bg-red-50
                hover:text-red-500 dark:hover:bg-red-500/10
              "
            >
              <X size={23} />
            </button>
          </div>
        </div>

        {/* Full Certificate Preview */}
        <div className="bg-slate-100 p-3 sm:p-6 dark:bg-slate-950">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="
              mx-auto max-h-[62dvh] w-full
              rounded-lg object-contain
            "
          />
        </div>

        {/* Certificate Details */}
        <div className="space-y-2 p-5 sm:p-6">
          <p className="font-semibold">
            {certificate.organization}
          </p>

          <p className="text-sm text-teal-700 dark:text-teal-400">
            {certificate.date}
          </p>

          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {certificate.description}
          </p>
        </div>
      </motion.div>
    </dialog>
  );
};