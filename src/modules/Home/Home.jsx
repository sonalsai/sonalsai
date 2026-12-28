import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import Seo from "../../components/Seo/Seo";
import TopBar from "../../components/TopBar/TopBar";
import { profile } from "../../constants/schema";
import { CV, EMAIL, GITHUB, LINKEDIN, WORKS, apps, findApp, history, skills } from "../../constants/site";
import { prefersStill, scrollTopFor } from "../../utils/scroll";
import GitHubActivity from "../GitHubActivity/GitHubActivity";
import FiveApps from "./FiveApps";
import styles from "./Home.module.scss";

/** Follows /#about, /#contact and /#<app>. Glides when already on the page, jumps when arriving. */
const useHashScroll = () => {
  const location = useLocation();
  const type = useNavigationType();
  const arrived = useRef(false);

  useEffect(() => {
    const arriving = !arrived.current;
    arrived.current = true;
    const id = location.hash.slice(1);
    // Going back or forward: the browser returns to where the person was.
    if (type === "POP" && !(arriving && id)) return;

    const behavior = arriving || prefersStill ? "instant" : "smooth";
    const app = findApp(id);
    const section = document.getElementById(id);
    if (app >= 0) {
      const { offsetTop: top, offsetHeight: height } = document.getElementById("apps");
      const box = { top, height, view: window.innerHeight };
      window.scrollTo({ top: scrollTopFor(app + 1, box, apps.length + 1), behavior });
    } else if (section) {
      section.focus({ preventScroll: true });
      section.scrollIntoView({ behavior });
    } else {
      window.scrollTo({ top: 0, behavior });
    }
  }, [location, type]);
};

const Home = () => {
  useHashScroll();

  return (
    <>
      <Seo
        title="Sonal Sai — Full Stack Software Engineer in Kerala, India"
        description="Sonal Sai is a full-stack software engineer in Kerala, India. React, TypeScript, Python and five live apps: Xlernz, GameHub, GitQuest, DevDesk and SwiftDrop."
        path="/"
        data={profile}
      />
      <div className={styles.bar}>
        <TopBar />
      </div>
      <main>
        <FiveApps />

        <div className={styles.sheet}>
          <section className={styles.works} aria-labelledby="works">
            <div>
              <h2 id="works">There are more than five.</h2>
              <p>
                An expense tracker for Android that works offline, party games for friends in one
                room, a tool that moves commits between GitHub accounts, and others.
              </p>
              <a className="btn full" href={WORKS}>
                See all my work
              </a>
            </div>
            <a href={WORKS} tabIndex={-1} aria-hidden="true">
              <img src="/all-work.webp" alt="" width="1320" height="672" loading="lazy" />
            </a>
          </section>

          <section id="about" tabIndex={-1} className={styles.about}>
            <h2>By day I do the same for a living.</h2>
            <img
              src="/sonal-sai.webp"
              alt="Sonal Sai, smiling, chin resting on one hand"
              width="900"
              height="900"
              loading="lazy"
            />
            <dl>
              {history.map(({ title, text }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={styles.skills} aria-labelledby="skills">
            <h2 id="skills">What I work with</h2>
            <dl>
              {skills.map(({ title, items }) => (
                <div key={title}>
                  <dt>{title}</dt>
                  <dd>{items}</dd>
                </div>
              ))}
            </dl>
          </section>

          <GitHubActivity />
        </div>

        <section id="contact" tabIndex={-1} className={`on-ground ${styles.contact}`} aria-labelledby="contact-title">
          <h2 id="contact-title">Have something to build?</h2>
          <a className={styles.mail} href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          <p>In Kerala, India (UTC+5:30). Ready for remote and hybrid work.</p>
          <ul>
            <li>
              <a href={GITHUB}>GitHub</a>
            </li>
            <li>
              <a href={LINKEDIN}>LinkedIn</a>
            </li>
            <li>
              <a href={CV}>Download CV</a>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
};

export default Home;
