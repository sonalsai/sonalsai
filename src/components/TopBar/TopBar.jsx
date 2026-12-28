import { Link } from "react-router-dom";
import { CV, WORKS } from "../../constants/site";
import styles from "./TopBar.module.scss";

const TopBar = () => (
  <header className={`on-ground ${styles.bar}`}>
    <Link to="/" className={styles.name}>
      Sonal Sai
    </Link>
    <nav aria-label="Main">
      <a href={WORKS} className={styles.link}>
        All work
      </a>
      <Link to="/#about" className={styles.link}>
        About
      </Link>
      <Link to="/#contact" className={styles.link}>
        Contact
      </Link>
      <a href={CV} className={styles.cv}>
        Download CV
      </a>
    </nav>
  </header>
);

export default TopBar;
