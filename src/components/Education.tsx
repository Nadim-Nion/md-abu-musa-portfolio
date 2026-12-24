import { useRef } from "react";
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useReducedMotion,
} from "framer-motion";

// import { educationData } from "../data/education";
import { EducationItem } from "./EducationItem";
import { educationData } from "../data/profile";

export const Education = () => {
  const timelineRef = useRef<HTMLOListElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 85%", "end 65%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="Education"
        aria-labelledby="education-title"
        className="wrap row scroll-mt-24"
      >
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="lg:sticky lg:top-28 lg:self-start"
        >
          <small>Academic background</small>

          <h2 id="education-title">Education</h2>
        </motion.div>

        {/* Animated timeline */}
        <ol
          ref={timelineRef}
          className="relative m-0 grid min-w-0 list-none gap-8 p-0 sm:gap-10"
        >
          {/* Background timeline */}
          <li
            aria-hidden="true"
            className="
              pointer-events-none absolute
              bottom-0 left-4.25 top-5
              w-0.5 overflow-hidden rounded-full
              bg-slate-200 dark:bg-slate-800
              sm:left-5.25
            "
          >
            {/* Scroll progress line */}
            <motion.div
              style={{
                scaleY: reduceMotion ? 1 : scaleY,
              }}
              className="
                h-full w-full origin-top
                rounded-full
                bg-gradient-to-b
                from-teal-400 via-teal-500 to-emerald-600
              "
            />
          </li>

          {/* Education items */}
          {educationData.map((education, index) => (
            <EducationItem
              key={education.id}
              education={education}
              index={index}
            />
          ))}
        </ol>
      </section>
    </MotionConfig>
  );
};