import { lazy, Suspense, useState } from "react";
import { MotionConfig } from "framer-motion";

import { Header } from "./components/Header";
import { Home } from "./components/Home";
import { About } from "./components/About";

const Experience = lazy(() =>
  import("./components/Experience").then((module) => ({
    default: module.Experience,
  })),
);

const Education = lazy(() =>
  import("./components/Education").then((module) => ({
    default: module.Education,
  })),
);

const Research = lazy(() =>
  import("./components/Research").then((module) => ({
    default: module.Research,
  })),
);

const Certificates = lazy(() =>
  import("./components/Certificates").then((module) => ({
    default: module.Certificates,
  })),
);

const Gallery = lazy(() =>
  import("./components/Gallery").then((module) => ({
    default: module.Gallery,
  })),
);

const Contact = lazy(() =>
  import("./components/Contact").then((module) => ({
    default: module.Contact,
  })),
);

const Preview = lazy(() =>
  import("./components/Preview").then((module) => ({
    default: module.Preview,
  })),
);

export const App = () => {
  const [index, set] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <Header />

      <main>
        <Home />
        <About />

        <Suspense fallback={<div className="min-h-screen" />}>
          <Experience />
          <Education />
          <Research />
          <Certificates />
          <Gallery show={set} />
          <Contact />
        </Suspense>
      </main>

      {index !== null && (
        <Suspense fallback={null}>
          <Preview index={index} set={set} />
        </Suspense>
      )}
    </MotionConfig>
  );
};