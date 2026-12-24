// import training from "../assets/training.webp";
// import { Expand } from "lucide-react";
// export const Certificates = ({ show }: { show: () => void }) => (
//   <section
//     id="Certificates"
//     className="wrap blockspace border-b border-(--line)"
//   >
//     <small>Professional development</small>
//     <h2>Certificates</h2>
//     <div className="grid md:grid-cols-2 gap-8 mt-8 items-center">
//       <button onClick={show} className="cert text-left">
//         <img
//           loading="lazy"
//           className="w-full rounded-lg"
//           src={training}
//           alt="Ibn Sina training certificate"
//         />
//         <h3>Leadership & selling skills for first-line managers</h3>
//         <p>The Ibn Sina Pharmaceutical Industry Ltd. · 22–23 November 2020</p>
//         <small className="mt-4">
//           View certificate <Expand size={16} />
//         </small>
//       </button>
//       <div>
//         <small>Additional training</small>
//         {[
//           [
//             "2022",
//             "Rural Medical Practitioner",
//             "Primary Health Care, Nabinagar Upazila Hospital",
//           ],
//           [
//             "2020",
//             "Advanced leadership training",
//             "The Ibn Sina Pharmaceutical Industry Ltd.",
//           ],
//           ["2013", "English (Elective)", "Moulvibazar Government College"],
//           [
//             "2011",
//             "Database programming",
//             "Bangladesh Technical Education Board",
//           ],
//         ].map(([year, name, org]) => (
//           <article className="py-4 border-b border-(--line)" key={year}>
//             <h3>{name}</h3>
//             {org} · {year}
//           </article>
//         ))}
//       </div>
//     </div>
//   </section>
// );


import { useState } from "react";
import { motion } from "framer-motion";
import { Expand, CalendarDays, Award } from "lucide-react";

import { certificates, type Certificate } from "../data/profile";
import { CertificateModal } from "./CertificateModal";
import { AdditionalTraining } from "./AdditionalTraining";
// import { CertificateModal } from "./CertificateModal";

export const Certificates = () => {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <section
      id="Certificates"
      className="wrap blockspace scroll-mt-24 border-b border-(--line)"
    >
      {/* Section Heading */}
      <small>Professional development</small>
      <h2>Certificates</h2>

      {/* Certificate Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8 xl:grid-cols-4">
        {certificates.map((certificate, index) => (
          <motion.article
            key={certificate.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            className="
              group flex min-w-0 flex-col overflow-hidden
              rounded-2xl border border-(--line)
              transition-[box-shadow,border-color] duration-300
              hover:border-teal-500/50 hover:shadow-xl
            "
          >
            {/* Certificate Thumbnail */}
            <button
              type="button"
              onClick={() => setSelected(certificate)}
              aria-label={`Preview ${certificate.title}`}
              className="
                relative aspect-4/3 w-full
                cursor-zoom-in overflow-hidden bg-white p-3
              "
            >
              <img
                src={certificate.image}
                alt={certificate.title}
                loading="lazy"
                decoding="async"
                className="
                  h-full w-full object-contain
                  transition-transform duration-500
                  group-hover:scale-105
                  motion-reduce:transition-none
                "
              />

              {/* Hover Overlay */}
              <span
                className="
                  absolute inset-0 flex items-center justify-center
                  bg-black/35 opacity-0
                  transition-opacity duration-300
                  group-hover:opacity-100
                  group-focus-within:opacity-100
                "
              >
                <span className="rounded-full bg-white/90 p-3 text-slate-900">
                  <Expand size={22} />
                </span>
              </span>
            </button>

            {/* Certificate Information */}
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-3 flex items-center gap-2 text-sm opacity-75">
                <CalendarDays size={15} />
                <span>{certificate.date}</span>
              </div>

              <h3 className="text-lg font-semibold leading-snug">
                {certificate.title}
              </h3>

              <div className="mt-3 flex items-start gap-2">
                <Award
                  size={17}
                  className="mt-0.5 shrink-0 text-teal-500"
                />

                <p className="text-sm leading-relaxed opacity-80">
                  {certificate.organization}
                </p>
              </div>

              {/* Preview Button */}
              <button
                type="button"
                onClick={() => setSelected(certificate)}
                aria-label={`View certificate for ${certificate.title}`}
                className="
                  mt-auto inline-flex cursor-pointer
                  items-center gap-2 self-start pt-5
                  text-sm font-medium
                  transition-colors hover:text-teal-500
                "
              >
                View certificate

                <Expand
                  size={16}
                  className="
                    transition-transform duration-300
                    group-hover:scale-110
                  "
                />
              </button>
            </div>
          </motion.article>
        ))}
      </div>

       {/* Additional Training */}
      <AdditionalTraining />

      {/* Certificate Preview Modal */}
      {selected && (
        <CertificateModal
          certificate={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
};