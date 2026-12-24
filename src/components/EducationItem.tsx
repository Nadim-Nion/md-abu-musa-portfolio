import { motion } from "framer-motion";
import { GraduationCap, MapPin, University } from "lucide-react";
import { educationData } from "../data/profile";

type EducationItemProps = {
  education: (typeof educationData)[number];
  index: number;
}; 

export const EducationItem = ({
  education,
  index,
}: EducationItemProps) => {
  const { year, degree, institution, location } = education;

  return (
    <motion.li
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="relative pl-12 sm:pl-16"
    >
      {/* Timeline dot */}
      <motion.div
        variants={{
          hidden: {
            opacity: 0,
            scale: 0,
          },
          visible: {
            opacity: 1,
            scale: 1,
            transition: {
              type: "spring",
              stiffness: 250,
              damping: 16,
              delay: index * 0.15,
            },
          },
        }}
        className="
          absolute left-0 top-5 z-10
          flex size-9 items-center justify-center
          rounded-full bg-teal-600 text-white
          shadow-lg shadow-teal-500/20
          ring-4 ring-teal-500/15
          dark:bg-teal-400 dark:text-slate-950
          sm:size-11
        "
      >
        <GraduationCap
          size={21}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </motion.div>

      {/* Education card */}
      <motion.div
        variants={{
          hidden: {
            opacity: 0,
            x: 24,
            y: 12,
          },
          visible: {
            opacity: 1,
            x: 0,
            y: 0,
            transition: {
              duration: 0.65,
              delay: index * 0.15 + 0.1,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
        whileHover={{ y: -5 }}
        className="
          group relative overflow-hidden
          rounded-2xl border border-slate-200
          bg-white p-5 shadow-sm
          transition-[border-color,box-shadow] duration-300
          hover:border-teal-500/50
          hover:shadow-xl hover:shadow-teal-500/5
          dark:border-slate-800 dark:bg-slate-900
          dark:hover:border-teal-400/50
          sm:p-6 lg:p-8
        "
      >
        {/* Decorative background icon */}
        <GraduationCap
          aria-hidden="true"
          className="
            pointer-events-none absolute -right-5 -top-5
            size-32 -rotate-12 text-teal-500/5
            transition-transform duration-500
            group-hover:rotate-0 group-hover:scale-110
            dark:text-teal-400/5
          "
        />

        <div className="relative z-10">
          {/* Passing year */}
          <time
            dateTime={year}
            className="
              inline-flex items-center rounded-full
              bg-teal-50 px-3 py-1
              text-xs font-semibold tracking-wider
              text-teal-700
              dark:bg-teal-400/10 dark:text-teal-300
              sm:text-sm
            "
          >
            {year}
          </time>

          {/* Degree */}
          <h3
            className="
              mt-4 text-lg font-semibold leading-snug
              text-slate-900 transition-colors duration-300
              group-hover:text-teal-700
              dark:text-slate-100
              dark:group-hover:text-teal-300
              sm:text-xl lg:text-2xl
            "
          >
            {degree}
          </h3>

          {/* University */}
          <div
            className="
              mt-4 flex items-start gap-2.5
              text-sm font-medium text-slate-700
              dark:text-slate-300 sm:text-base
            "
          >
            <University
              size={18}
              className="mt-0.5 shrink-0 text-teal-600 dark:text-teal-400"
              aria-hidden="true"
            />

            <span>{institution}</span>
          </div>

          {/* Location */}
          <div
            className="
              mt-2 flex items-start gap-2.5
              text-sm text-slate-500
              dark:text-slate-400
            "
          >
            <MapPin
              size={18}
              className="shrink-0"
              aria-hidden="true"
            />

            <span>{location}</span>
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
};