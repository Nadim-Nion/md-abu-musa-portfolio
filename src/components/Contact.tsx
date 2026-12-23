import { email, linkedin } from "../data/profile";
export const Contact = () => (
  <section id="Contact" className="strip">
    <div className="wrap blockspace">
      <small>Contact</small>
      <h2>Get in touch</h2>
      <div className="flex flex-wrap gap-6 mt-6 font-bold underline underline-offset-4">
        <a href={"mailto:" + email}>{email}</a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
        <a href="#Home">Back to top ↑</a>
      </div>
    </div>
  </section>
);
