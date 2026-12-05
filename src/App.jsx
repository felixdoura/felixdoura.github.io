import React, { useCallback, useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Projects from "./components/Projects";
import Principles from "./components/Principles";
import Skills from "./components/Skills";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import CvPage from "./components/CvPage";
import SpaceGame from "./components/SpaceGame";
import { useLang, LANGS } from "./i18n";
import "./App.css";

// Routes live in the hash so GitHub Pages never needs a server-side route:
//   #cv      → CV in the current language
//   #cv/es   → CV forced to Spanish (also used to print the PDFs)
//   #play    → opens the mini game
function parseHash() {
  const h = window.location.hash.replace(/^#\/?/, "");
  const [page, lang] = h.split("/");
  return { page, lang };
}

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export default function App() {
  const [route, setRoute] = useState(parseHash);
  const [playing, setPlaying] = useState(() => parseHash().page === "play");
  const { setLang } = useLang();

  useEffect(() => {
    const onHash = () => {
      const r = parseHash();
      setRoute(r);
      if (r.page === "play") setPlaying(true);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    if (route.page === "cv" && LANGS.includes(route.lang)) setLang(route.lang);
    if (route.page === "cv") window.scrollTo(0, 0);
  }, [route, setLang]);

  // Easter egg: the Konami code also opens the game.
  useEffect(() => {
    let i = 0;
    const onKey = (e) => {
      i = e.key === KONAMI[i] ? i + 1 : e.key === KONAMI[0] ? 1 : 0;
      if (i === KONAMI.length) {
        i = 0;
        setPlaying(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openGame = useCallback(() => setPlaying(true), []);
  const closeGame = useCallback(() => {
    setPlaying(false);
    if (parseHash().page === "play") window.history.replaceState(null, "", window.location.pathname);
  }, []);

  if (route.page === "cv") return <CvPage />;

  return (
    <div className="app">
      <Nav onPlay={openGame} />
      <main>
        <Hero onPlay={openGame} />
        <Impact />
        <Projects />
        <Principles />
        <Skills />
        <Timeline />
        <Contact />
      </main>
      {playing && <SpaceGame onClose={closeGame} />}
    </div>
  );
}
