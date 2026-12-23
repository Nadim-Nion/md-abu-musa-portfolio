import training from "../assets/training.webp";
import { Expand } from "lucide-react";
export const Certificates = ({ show }: { show: () => void }) => (
  <section
    id="Certificates"
    className="wrap blockspace border-b border-[var(--line)]"
  >
    <small>Professional development</small>
    <h2>Certificates</h2>
    <div className="grid md:grid-cols-2 gap-8 mt-8 items-center">
      <button onClick={show} className="cert text-left">
        <img
          loading="lazy"
          className="w-full rounded-lg"
          src={training}
          alt="Ibn Sina training certificate"
        />
        <h3>Leadership & selling skills for first-line managers</h3>
        <p>The Ibn Sina Pharmaceutical Industry Ltd. · 22–23 November 2020</p>
        <small className="mt-4">
          View certificate <Expand size={16} />
        </small>
      </button>
      <div>
        <small>Additional training</small>
        {[
          [
            "2022",
            "Rural Medical Practitioner",
            "Primary Health Care, Nabinagar Upazila Hospital",
          ],
          [
            "2020",
            "Advanced leadership training",
            "The Ibn Sina Pharmaceutical Industry Ltd.",
          ],
          ["2013", "English (Elective)", "Moulvibazar Government College"],
          [
            "2011",
            "Database programming",
            "Bangladesh Technical Education Board",
          ],
        ].map(([year, name, org]) => (
          <article className="py-4 border-b border-[var(--line)]" key={year}>
            <h3>{name}</h3>
            {org} · {year}
          </article>
        ))}
      </div>
    </div>
  </section>
);
