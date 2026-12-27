import { useEffect, useRef, useState } from "react";
import { GITHUB } from "../../constants/site";
import { showWhole } from "../../utils/scroll";
import styles from "./GitHubActivity.module.scss";

const LEVELS = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];
const RECENT = "recent";

const readDate = (iso, options) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { timeZone: "UTC", ...options });
const longDate = (iso) => readDate(iso, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const count = (n, word) => `${n.toLocaleString("en-GB")} ${word}${n === 1 ? "" : "s"}`;

/** A month's name goes over the first week that starts in it, unless the next name would touch it. */
const monthLabels = (weeks) => {
  const starts = weeks.map((week) => week.contributionDays[0].date.slice(0, 7));
  return starts.flatMap((month, column) => {
    if (column && month === starts[column - 1]) return [];
    if (starts[column + 1] !== month || starts[column + 2] !== month) return [];
    return [{ column, name: readDate(`${month}-01`, { month: "short" }) }];
  });
};

/** Live from /api/github-contributions. If that fails, only the link to GitHub is left. */
const GitHubActivity = () => {
  const [period, setPeriod] = useState(RECENT);
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [pointed, setPointed] = useState(null);
  const scroller = useRef(null);

  useEffect(() => {
    const request = new AbortController();
    fetch(`/api/github-contributions${period === RECENT ? "" : `?year=${period}`}`, {
      signal: request.signal,
    })
      .then((response) => response.json())
      .then((body) => {
        if (!body.ok || !body.weeks?.length) throw new Error("No activity to show");
        setData(body);
        setFailed(false);
      })
      .catch(() => !request.signal.aborted && setFailed(true));
    return () => request.abort();
  }, [period]);

  // On narrow screens the calendar scrolls sideways; start at the newest week.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  const link = (
    <a className="btn" href={GITHUB}>
      See my GitHub profile
    </a>
  );

  if (failed) {
    return (
      <section className={styles.activity} aria-labelledby="activity">
        <h2 id="activity">What I’m building now</h2>
        <div>{link}</div>
      </section>
    );
  }

  const summary = data && [
    count(data.activeDays, "active day"),
    `longest streak ${count(data.streaks.longest.days, "day")}`,
  ];
  const point = (event) => {
    const { date, total } = event.target.dataset;
    setPointed(date ? `${longDate(date)}: ${count(Number(total), "contribution")}` : null);
  };

  return (
    <section className={styles.activity} aria-labelledby="activity" aria-busy={!data}>
      <h2 id="activity">
        {data ? `${count(data.totalContributions, "contribution")} on GitHub` : "On GitHub"}
      </h2>

      <div className={styles.controls}>
        <div className={styles.years} onFocus={showWhole} role="group" aria-label="Choose a period">
          {[RECENT, ...(data?.availableYears ?? [])].map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={key === period}
              onClick={() => setPeriod(key)}
            >
              {key === RECENT ? "Last 12 months" : key}
            </button>
          ))}
        </div>
        {link}
      </div>

      <div
        ref={scroller}
        className={styles.scroller}
        tabIndex={0}
        role="region"
        aria-label="Contribution calendar"
      >
        {data && (
          <div
            className={styles.calendar}
            style={{ "--weeks": data.weeks.length }}
            role="img"
            aria-label={`${count(data.totalContributions, "contribution")}, ${summary.join(", ")}`}
            onPointerOver={point}
            onPointerLeave={() => setPointed(null)}
          >
            {monthLabels(data.weeks).map(({ column, name }) => (
              <span key={column} style={{ gridColumn: `${column + 1} / span 3` }}>
                {name}
              </span>
            ))}
            {data.weeks.map((week, column) =>
              week.contributionDays.map((day) => (
                <i
                  key={day.date}
                  data-date={day.date}
                  data-total={day.contributionCount}
                  data-level={LEVELS.indexOf(day.contributionLevel)}
                  style={{ gridColumn: column + 1, gridRow: day.weekday + 2 }}
                />
              ))
            )}
          </div>
        )}
      </div>

      <p className={styles.readout}>{pointed ?? summary?.join(", ") ?? "Loading my activity…"}</p>
    </section>
  );
};

export default GitHubActivity;
