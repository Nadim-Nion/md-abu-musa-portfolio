import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { additionalTraining } from "../data/profile";

export const AdditionalTraining = () => (
  <div className="mt-14">
    <small>Additional training</small>

    <div className="mt-6 grid gap-x-10 md:grid-cols-2">
      {additionalTraining.map(({ id, year, title, organization }, index) => (
        <motion.article
          key={id}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.4,
            delay: index * 0.08,
          }}
          className="
            group flex items-start gap-4
            border-b border-(--line) py-5
          "
        >
          <div
            className="
              flex size-11 shrink-0 items-center justify-center
              rounded-xl bg-teal-500/10 text-teal-500
              transition-transform duration-300
              group-hover:scale-110
            "
          >
            <GraduationCap size={22} />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-semibold">
              {title}
            </h3>

            <p className="mt-1 text-sm leading-relaxed opacity-75">
              {organization}
            </p>
          </div>

          <time
            dateTime={year}
            className="
              shrink-0 rounded-full bg-teal-500/10
              px-3 py-1 text-sm font-medium
              text-teal-700 dark:text-teal-400
            "
          >
            {year}
          </time>
        </motion.article>
      ))}
    </div>
  </div>
);