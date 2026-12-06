import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "../i18n";
import s from "./GameEmbed.module.css";

// Plays the Unity WebGL build published at felixdoura.github.io/space-shooter
// inside the portfolio. The build (~50 MB) only downloads after the visitor
// clicks "play", so it never slows down the page itself.
const GAME_URL = "https://felixdoura.github.io/space-shooter/";
const BUILD_URL = GAME_URL + "Build/";
const BUILD_NAME = "docs";
const REPO_URL = "https://github.com/felixdoura/space-shooter";

let loaderPromise = null;

// iPhone Safari has no Fullscreen API for pages, so the button is hidden there.
const canFullscreen =
  typeof document !== "undefined" && !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

function loadUnityLoader() {
  if (window.createUnityInstance) return Promise.resolve();
  if (loaderPromise) return loaderPromise;
  loaderPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${BUILD_URL}${BUILD_NAME}.loader.js`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loaderPromise = null;
      script.remove();
      reject(new Error("loader"));
    };
    document.body.appendChild(script);
  });
  return loaderPromise;
}

export default function GameEmbed() {
  const { t } = useLang();
  const g = t.shooter;
  const canvasRef = useRef(null);
  const instanceRef = useRef(null);
  const [state, setState] = useState("idle"); // idle | loading | running | error
  const [progress, setProgress] = useState(0);

  const quit = useCallback(() => {
    const instance = instanceRef.current;
    instanceRef.current = null;
    if (instance) instance.Quit().catch(() => {});
  }, []);

  // Free the WebGL context and memory if the component goes away.
  useEffect(() => quit, [quit]);

  const start = async () => {
    setState("loading");
    setProgress(0);
    try {
      await loadUnityLoader();
      const instance = await window.createUnityInstance(
        canvasRef.current,
        {
          dataUrl: `${BUILD_URL}${BUILD_NAME}.data`,
          frameworkUrl: `${BUILD_URL}${BUILD_NAME}.framework.js`,
          codeUrl: `${BUILD_URL}${BUILD_NAME}.wasm`,
          streamingAssetsUrl: `${GAME_URL}StreamingAssets`,
          companyName: "Felix Doura",
          productName: "Space Shooter",
          productVersion: "1.0",
        },
        (p) => setProgress(p)
      );
      instanceRef.current = instance;
      setState("running");
      canvasRef.current?.focus();
    } catch {
      setState("error");
    }
  };

  const stop = () => {
    quit();
    setState("idle");
  };

  const fullscreen = () => instanceRef.current?.SetFullscreen(1);

  return (
    <div className={s.wrap}>
      <div className={s.header}>
        <div>
          <span className={s.kicker}>{g.kicker}</span>
          <h3 className={s.title}>Space Shooter</h3>
          <p className={s.desc}>{g.description}</p>
        </div>
        <div className={s.actions}>
          {state === "running" && (
            <>
              {canFullscreen && (
                <button className={s.ghostBtn} onClick={fullscreen}>{g.fullscreen}</button>
              )}
              <button className={s.ghostBtn} onClick={stop}>{g.close}</button>
            </>
          )}
          <a className={s.ghostBtn} href={GAME_URL} target="_blank" rel="noreferrer">{g.newTab} ↗</a>
          <a className={s.ghostBtn} href={REPO_URL} target="_blank" rel="noreferrer">{g.source} ↗</a>
        </div>
      </div>

      <div className={s.stage}>
        {/* The canvas stays mounted so Unity always has its target ready. */}
        <canvas
          ref={canvasRef}
          id="space-shooter-canvas"
          className={s.canvas}
          tabIndex={-1}
          style={{ visibility: state === "running" ? "visible" : "hidden" }}
        />

        {state !== "running" && (
          <div className={s.cover}>
            <div className={s.grid} aria-hidden="true" />
            {state === "idle" && (
              <>
                <button className={s.playBtn} onClick={start}>▶ {g.play}</button>
                <span className={s.hint}>{g.size}</span>
                <span className={s.controls}>{g.controls}</span>
                <span className={s.touchControls}>{g.touchControls}</span>
                <span className={s.mobile}>{g.dataWarning}</span>
              </>
            )}
            {state === "loading" && (
              <div className={s.loading}>
                <span className={s.hint}>{g.loading} {Math.round(progress * 100)}%</span>
                <div className={s.bar}>
                  <div className={s.barFill} style={{ transform: `scaleX(${progress})` }} />
                </div>
              </div>
            )}
            {state === "error" && (
              <>
                <span className={s.hint}>{g.error}</span>
                <button className={s.playBtn} onClick={start}>{g.retry}</button>
              </>
            )}
          </div>
        )}
      </div>

      <div className={s.tags}>
        {["Unity 6", "C#", "WebGL", "Object Pooling", "ScriptableObjects"].map((tag) => (
          <span key={tag} className={s.tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}
