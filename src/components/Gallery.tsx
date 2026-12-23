import { photos } from "../data/profile";
import { Expand } from "lucide-react";
export const Gallery = ({ show }: { show: (i: number) => void }) => (
  <section id="Gallery" className="wrap blockspace">
    <small>Professional moments</small>
    <h2>Gallery</h2>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
      {photos.map(([url, name], i) => (
        <button key={url} className="tile" onClick={() => show(i)}>
          <img loading="lazy" src={url} alt={name} />
          <Expand />
        </button>
      ))}
    </div>
  </section>
);
