import { FileText } from "lucide-react";
import { useState } from "react";
import { ThesisViewer } from "./ThesisViewer";

export const Research = () => {
  const [open, setOpen] = useState(false);
  return (
    <section id="Research" className="wrap row">
      <div>
        <small>MBA thesis</small>
        <h2>Research</h2>
      </div>
      <div>
        <h3>
          An Analysis of Strategic Business Development Practices in the Global
          Healthcare Industry
        </h3>
        <p className="text-justify">
          My MBA thesis examined strategic marketing and business development in
          the global healthcare industry. For doctoral study, I’m interested in
          how sales leadership affects team performance and how collaboration
          with healthcare providers can improve service quality.
        </p>
        <button
          className="btn mt-6"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          <FileText aria-hidden />
          View thesis
        </button>
      </div>
      {open && <ThesisViewer close={() => setOpen(false)} />}
    </section>
  );
};
