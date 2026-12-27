import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import TopBar from "../../components/TopBar/TopBar";
import { projects } from "../../constants/projects";
import { BASE_GROUND, accessRequest, apps, findApp } from "../../constants/site";
import { useDocumentMeta } from "../../hooks/useDocumentMeta";
import { useGround } from "../../hooks/useGround";
import styles from "./ProjectPage.module.scss";

/* eslint-disable react/prop-types */

const Shot = ({ src, width, height, alt, caption, first }) => (
  <figure className={first ? styles.first : styles.shot}>
    <a href={src} aria-label={`See this picture full size: ${caption}`}>
      <img
        {...{ src, width, height, alt }}
        {...(first ? { fetchPriority: "high" } : { loading: "lazy" })}
      />
    </a>
    <figcaption>{caption}</figcaption>
  </figure>
);

/** The app's own 3D model, beside its name on wide screens. It works for five seconds, then rests until pointed at. */
const Model = ({ station }) => {
  const host = useRef(null);
  const scene = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 821px)").matches) return undefined;
    let left = false;
    let rest;
    const ignore = () => {};
    import("../../scene/fiveModels")
      .then(({ createFiveModels }) => {
        if (left) return;
        const events = { onHover: ignore, onPick: ignore, onFail: ignore };
        scene.current = createFiveModels(host.current, { station, ...events });
        rest = setTimeout(() => scene.current?.setPaused(true), 5000);
      })
      .catch(ignore); // the page is complete without it
    return () => {
      left = true;
      clearTimeout(rest);
      scene.current?.dispose();
      scene.current = null;
    };
  }, [station]);

  return (
    <div
      ref={host}
      className={styles.model}
      aria-hidden="true"
      onPointerEnter={() => scene.current?.setPaused(false)}
      onPointerLeave={() => scene.current?.setPaused(true)}
    />
  );
};

const Missing = () => {
  useGround(BASE_GROUND);
  useDocumentMeta({
    title: "Page not found — Sonal Sai",
    description: "There is no page at this address.",
    path: "/",
  });
  return (
    <>
      <TopBar />
      <main className={styles.head}>
        <h1>Nothing here</h1>
        <p className={styles.tagline}>There is no page at this address.</p>
        <div className={styles.row}>
          <Link className="btn full" to="/">
            See my five apps
          </Link>
        </div>
      </main>
    </>
  );
};

const Project = ({ index }) => {
  const app = apps[index];
  const next = apps[(index + 1) % apps.length];
  const project = projects[app.slug];
  const [firstShot, ...otherShots] = project.visuals;

  useGround(app.ground);
  useDocumentMeta({
    title: `${app.name}, built by Sonal Sai`,
    description: project.description,
    path: `/projects/${app.slug}`,
  });
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [app.slug]);

  return (
    <>
      <TopBar />
      <main>
        <div className={styles.head}>
          <Model station={index + 1} />
          <Link className={styles.back} to={`/#${app.slug}`}>
            Back to the {app.name} model
          </Link>
          <h1>{app.name}</h1>
          <p className={styles.tagline}>{app.tagline}</p>
          <p>{project.description}</p>
          <div className={styles.row}>
            <a className="btn full" href={app.liveUrl}>
              Open {app.name}
            </a>
            {app.codeUrl ? (
              <a className="btn" href={app.codeUrl}>
                See the code
              </a>
            ) : (
              <a className="btn" href={accessRequest(app.name)}>
                Ask to see the code
              </a>
            )}
          </div>
        </div>

        <div className={styles.sheet}>
          <Shot {...firstShot} first />

          <div className={styles.why}>
            <section>
              <h2>The problem</h2>
              <p>{project.problemStatement}</p>
            </section>
            <section>
              <h2>What I built</h2>
              <p>{project.solution}</p>
            </section>
          </div>

          <div className={styles.what}>
            <section>
              <h2>What it does</h2>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>Built with</h2>
              <dl>
                {project.technologies.map(({ name, icon, role }) => (
                  <div key={name}>
                    <dt>
                      <span aria-hidden="true">{icon}</span>
                      {name}
                    </dt>
                    <dd>{role}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {otherShots.map((shot) => (
            <Shot key={shot.src} {...shot} />
          ))}

          <section className={styles.rows}>
            <h2>How it fits together</h2>
            {project.architecture.map(({ title, detail }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </section>

          <section className={styles.hard}>
            <h2>The hard parts</h2>
            {project.challenges.map(({ title, detail }) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </section>
        </div>

        <Link className={styles.next} to={`/projects/${next.slug}`} style={{ background: next.ground }}>
          <span>Next app</span>
          <b>{next.name}</b>
          <span>{next.tagline}</span>
        </Link>
      </main>
    </>
  );
};

const ProjectPage = () => {
  const index = findApp(useParams().slug);
  return index < 0 ? <Missing /> : <Project index={index} />;
};

export default ProjectPage;
