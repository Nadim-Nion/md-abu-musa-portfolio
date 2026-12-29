import { motion } from "framer-motion";
import { roles } from "../data/profile";
export const Experience = () => (
  <section id="Experience" className="wrap row">
    <div>
      <small>Career timeline</small>
      <h2>Experience</h2>
    </div>
    <div>
      {roles.map(([time, title, org, desc]) => (
        <motion.article
          className="job"
          key={time}
          initial={{ opacity: 0, x: 15 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.1 }}
        >
          <small>{time}</small>
          <h3>{title}</h3>
          <strong>{org}</strong>
          <p className="text-justify">{desc}</p>
        </motion.article>
      ))}
    </div>
  </section>
);
