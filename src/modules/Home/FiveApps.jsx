import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BASE_GROUND, apps } from "../../constants/site";
import { useGround } from "../../hooks/useGround";
import { prefersStill, scrollTopFor, stationAt, showWhole } from "../../utils/scroll";
import styles from "./FiveApps.module.scss";

const COUNT = apps.length + 1; // the first station shows all five

const measure = (section) => ({
  top: section.offsetTop,
  height: section.offsetHeight,
  view: window.innerHeight,
});

/** The tall section whose scroll position chooses an app. The 3D behind it is an extra: every word is here. */
const FiveApps = () => {
  const section = useRef(null);
  const host = useRef(null);
  const dock = useRef(null);
  const scene = useRef(null);
  const [station, setStation] = useState(0);
  const [hover, setHover] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [flat, setFlat] = useState(false);

  const shown = apps[station ? station - 1 : hover];
  useGround(shown?.ground ?? BASE_GROUND, shown?.dark);

  const goTo = useCallback((next) => {
    window.scrollTo({
      top: scrollTopFor(next, measure(section.current), COUNT),
      behavior: prefersStill ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const read = () => setStation(stationAt(window.scrollY, measure(section.current), COUNT));
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
    };
  }, []);

  // The 3D code is large, so it loads after the words are on screen.
  useEffect(() => {
    let left = false;
    import("../../scene/fiveModels")
      .then(({ createFiveModels }) => {
        if (left) return;
        scene.current = createFiveModels(host.current, {
          station: stationAt(window.scrollY, measure(section.current), COUNT),
          onHover: setHover,
          onPick: (index) => goTo(index + 1),
          onFail: () => setFlat(true),
        });
      })
      .catch(() => !left && setFlat(true));
    return () => {
      left = true;
      scene.current?.dispose();
      scene.current = null;
    };
  }, [goTo]);

  useEffect(() => {
    setHover(-1);
    scene.current?.setStation(station);
    const tab = dock.current.querySelector('[aria-current="true"]');
    dock.current.scrollTo({
      left: tab.offsetLeft - (dock.current.clientWidth - tab.offsetWidth) / 2,
      behavior: prefersStill ? "auto" : "smooth",
    });
  }, [station]);
  useEffect(() => {
    scene.current?.setHover(hover);
  }, [hover]);
  useEffect(() => {
    scene.current?.setPaused(paused);
  }, [paused]);

  const panel = (index) => ({
    className: `on-ground ${styles.panel} ${index ? styles.app : styles.intro} ${index === station ? styles.on : ""}`,
    inert: index !== station,
  });

  return (
    <section ref={section} id="apps" className={styles.show} aria-label="Five apps">
      <div className={styles.stick}>
        {flat && station === 0 && <img className={styles.poster} src="/five-models.webp" alt="" />}
        <div ref={host} className={styles.scene} aria-hidden="true" />

        <div {...panel(0)}>
          <h1>I’m Sonal Sai. I build apps front to back.</h1>
          <p>
            Full-stack engineer in Kerala, India. Here are five of my own apps, each made into a
            small model that does what the app does.
          </p>
        </div>

        <div ref={dock} className={styles.dock} onFocus={showWhole}>
          <div className={styles.pill} role="group" aria-label="Choose an app">
            {["All five", ...apps.map((app) => app.name)].map((name, index) => (
              <button
                key={name}
                type="button"
                aria-current={index === station ? "true" : undefined}
                onClick={() => goTo(index)}
                onPointerEnter={() => station === 0 && setHover(index - 1)}
                onPointerLeave={() => setHover(-1)}
                onFocus={() => station === 0 && setHover(index - 1)}
                onBlur={() => setHover(-1)}
              >
                {name}
              </button>
            ))}
          </div>
          {!flat && station > 0 && (
            <div className={`${styles.pill} ${styles.turn}`} role="group" aria-label="Turn the model">
              <button type="button" aria-label="Turn left" onClick={() => scene.current?.turn(-1)}>
                <TurnIcon />
              </button>
              <button type="button" aria-label="Turn right" onClick={() => scene.current?.turn(1)}>
                <TurnIcon right />
              </button>
            </div>
          )}
          {!flat && (
            <div className={`${styles.pill} ${styles.motion}`}>
              <button type="button" onClick={() => setPaused(!paused)}>
                {paused ? "Play motion" : "Pause motion"}
              </button>
            </div>
          )}
        </div>

        {apps.map((app, index) => (
          <article key={app.slug} {...panel(index + 1)}>
            <h2>{app.name}</h2>
            <p className={styles.says}>{app.says}</p>
            <p>{app.about}</p>
            <div className={styles.row}>
              <a className="btn full" href={app.liveUrl}>
                Open {app.name}
              </a>
              <Link className="btn" to={`/projects/${app.slug}`}>
                How {app.name} is built
              </Link>
              {app.codeUrl && (
                <a className="btn" href={app.codeUrl}>
                  See the code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const TurnIcon = ({ right = false }) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={right ? { transform: "scaleX(-1)" } : undefined}
  >
    <path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-2" />
  </svg>
);

export default FiveApps;
