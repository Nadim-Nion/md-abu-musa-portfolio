import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { nav } from "../data/profile";
export const Header = () => {
  const [open, set] = useState(false),
    [dark, theme] = useState(document.documentElement.dataset.theme === "dark"),
    [active, select] = useState("Home");
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try {
      localStorage.theme = document.documentElement.dataset.theme;
    } catch {}
  }, [dark]);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section"));
    const update = () =>
      select(
        sections
          .filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.35)
          .pop()?.id || "Home",
      );
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header onKeyDown={(e) => e.key === "Escape" && set(false)}>
      <div className="wrap flex items-center justify-between gap-4">
        <a
          href="#Home"
          className="brand flex items-center gap-3"
          onClick={() => set(false)}
        >
          <img width="40" src="./logo.svg" alt="" />
          Md Abu Musa
        </a>
        <nav className={open ? "open" : ""}>
          {nav.map((n) => (
            <a
              key={n}
              aria-current={active === n ? "location" : undefined}
              href={"#" + n}
              onClick={() => set(false)}
            >
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            className="icon"
            aria-label={dark ? "Use light mode" : "Use dark mode"}
            onClick={() => theme(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="btn top" href="#Contact" onClick={() => set(false)}>
            Contact <ArrowUpRight />
          </a>
          <button
            className="icon menu"
            aria-label="Navigation"
            aria-expanded={open}
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
