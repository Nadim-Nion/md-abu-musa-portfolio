import { Certificates } from "./components/Certificates";
import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { About } from "./components/About";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
import { Research } from "./components/Research";
import { Gallery } from "./components/Gallery";
import { Contact } from "./components/Contact";
import { Preview } from "./components/Preview";
export const App = () => {
  const [index, set] = useState<number | null>(null);
  return (
    <MotionConfig reducedMotion="user">
      <Header />
      <main>
        <Home />
        <About />
        <Experience />
        <Education />
        <Research />
        <Certificates show={() => set(-1)} />
        <Gallery show={set} />
        <Contact />
      </main>
      {index !== null && <Preview index={index} set={set} />}
    </MotionConfig>
  );
};
