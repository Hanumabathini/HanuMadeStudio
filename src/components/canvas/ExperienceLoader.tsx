"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// WebGL is client-only; keep three.js out of the server bundle entirely.
const Experience = dynamic(() => import("./Experience"), { ssr: false });

export function ExperienceLoader() {
  const [debug, setDebug] = useState(false);
  useEffect(() => {
    setDebug(new URLSearchParams(window.location.search).has("debug"));
  }, []);
  return <Experience debug={debug} />;
}
