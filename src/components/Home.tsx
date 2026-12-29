import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Download,
  Globe2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import cv from "../assets/Md-Abu-Musa-CV.pdf";
import photo from "../assets/musa.webp";
gsap.registerPlugin(ScrollTrigger);
export const Home = () => {
  const art = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion:no-preference)", () => {
      gsap.to(art.current, {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: "#Home",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section id="Home">
      <div className="wrap hero">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <small>
            <MapPin size={17} />
            Bangladesh
          </small>
          <h1>
            Md Abu <em>Musa</em>
          </h1>
          <h3>
            Healthcare Management |
            <br /> Pharmaceutical Sales & Marketing
          </h3>
          <p className="text-justify">
            An MBA-qualified professional with 13 years of pharmaceutical
            industry experience in sales, marketing, business development, and
            team leadership. My research interests include strategic leadership,
            organizational performance, pharmaceutical management, and
            healthcare management.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a className="btn" href="#Contact">
              Get in touch <ArrowUpRight />
            </a>
            <a className="btn outlineBtn" download href={cv}>
              <Download /> Download CV
            </a>
          </div>
        </motion.div>
        <div className="art" ref={art}>
          <div className="orbit">
            <i />
            <i />
            <i />
          </div>
          <div className="portrait">
            {/* <img src={photo} alt="Md Abu Musa" fetchPriority="high" /> */}
            {/* Image loading performance improved */}
            <img
              src={photo}
              alt="Md Abu Musa"
              width={1254}
              height={1254}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="badge flex items-center gap-3">
            <span>
              <GraduationCap />
            </span>
            <div>
              <b>MBA</b>
              <br />
              Healthcare Management
            </div>
          </div>
        </div>
      </div>
      <div className="strip">
        <div className="wrap grid sm:grid-cols-3">
          {(
            [
              [BriefcaseBusiness, "13+ Years", "Professional experience"],
              [Globe2, "2 Countries", "Bangladesh & Malaysia"],
              [BookOpen, "Research Focus", "Healthcare strategy"],
            ] as const
          ).map(([Icon, title, desc]) => (
            <div className="stat" key={title}>
              <Icon />
              <div>
                <h3>{title}</h3>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
