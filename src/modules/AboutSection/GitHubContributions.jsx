import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaGithub, FaSyncAlt } from "react-icons/fa";
import { prefersReducedMotion } from "../../utils/mangaMotion";
import styles from "./GitHubContributions.module.scss";

const GITHUB_PROFILE_URL = "https://github.com/sonalsai";
const MONTHS_SHORT = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const LEVEL_SCALE = [
  { key: "NONE", label: "NO RECORDED ACTIVITY" },
  { key: "FIRST_QUARTILE", label: "LOW INTENSITY" },
  { key: "SECOND_QUARTILE", label: "MODERATE INTENSITY" },
  { key: "THIRD_QUARTILE", label: "HIGH INTENSITY" },
  { key: "FOURTH_QUARTILE", label: "PEAK INTENSITY" },
];

const LEVEL_LABELS = Object.fromEntries(LEVEL_SCALE.map((item) => [item.key, item.label]));

const formatReadableDate = (isoDate) => {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
};

const formatShortRangeDate = (isoDate) => {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
};

const formatSyncTimestamp = (isoString) => {
  if (!isoString) return "";
  const dt = new Date(isoString);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};

const buildMonthHeaders = (weeks) => {
  const markers = [];
  let prevMonthKey = null;
  let lastPlacedCol = -4;

  weeks.forEach((week, colIdx) => {
    const days = week?.contributionDays || [];
    if (days.length === 0) return;

    let labelMonth = null;
    for (const day of days) {
      const monthKey = day.date.slice(0, 7);
      if (monthKey !== prevMonthKey) {
        labelMonth = monthKey;
        prevMonthKey = monthKey;
        break;
      }
    }

    if (labelMonth && colIdx - lastPlacedCol >= 3) {
      const monthIdx = Number(labelMonth.slice(5, 7)) - 1;
      markers.push({
        colIdx,
        label: MONTHS_SHORT[monthIdx] || "",
      });
      lastPlacedCol = colIdx;
    }
  });

  return markers;
};

const getPeriodRank = (periodKey) =>
  periodKey === "recent" ? Number.MAX_SAFE_INTEGER : Number(periodKey) || 0;

/**
 * Interactive Manga Engineering Archive:
 * live GitHub GraphQL contribution calendar with viewport-paused crimson scanline,
 * sliding chapter year selector, crossfade wipe transitions, and accurate cell tooltips.
 */
const GitHubContributions = () => {
  const moduleRef = useRef(null);
  const outerRef = useRef(null);
  const cacheRef = useRef(new Map());
  const abortRef = useRef(null);
  const prevPeriodRef = useRef("recent");

  const [reduceMotion, setReduceMotion] = useState(() => prefersReducedMotion());
  const [isVisible, setIsVisible] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState("recent");
  const [transitionDir, setTransitionDir] = useState(1);
  const [availableYears, setAvailableYears] = useState([]);
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "ready" | "error"
  const [isSwitching, setIsSwitching] = useState(false);
  const [errorInfo, setErrorInfo] = useState(null);
  const [hoveredDay, setHoveredDay] = useState(null);
  const [tooltipPos, setTooltipPos] = useState(null);

  // Respect live changes to prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(Boolean(mq?.matches));
    syncMotion();
    mq?.addEventListener?.("change", syncMotion);
    return () => mq?.removeEventListener?.("change", syncMotion);
  }, []);

  // Pause scanline and pulse animations smoothly when section is outside viewport
  useEffect(() => {
    const target = moduleRef.current;
    if (!target || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.05 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const loadContributions = useCallback(
    async (periodKey, { forceRefresh = false } = {}) => {
      if (!forceRefresh && cacheRef.current.has(periodKey)) {
        const cached = cacheRef.current.get(periodKey);
        setData(cached);
        setStatus("ready");
        setIsSwitching(false);
        setErrorInfo(null);
        setHoveredDay(null);
        setTooltipPos(null);
        return;
      }

      if (abortRef.current) {
        abortRef.current.abort();
      }
      const controller = new AbortController();
      abortRef.current = controller;

      setIsSwitching(true);
      setStatus((prev) => (prev === "ready" ? "ready" : "loading"));
      setErrorInfo(null);
      setHoveredDay(null);
      setTooltipPos(null);

      try {
        const params = new URLSearchParams();
        if (periodKey !== "recent") params.set("year", periodKey);
        if (forceRefresh) params.set("refresh", "1");
        const query = params.toString();

        const res = await fetch(
          `/api/github-contributions${query ? `?${query}` : ""}`,
          { signal: controller.signal }
        );
        const json = await res.json().catch(() => null);

        if (!res.ok || !json?.ok) {
          throw new Error(
            json?.message || `GitHub telemetry unavailable (HTTP ${res.status}).`
          );
        }

        cacheRef.current.set(periodKey, json);
        setData(json);
        if (Array.isArray(json.availableYears) && json.availableYears.length > 0) {
          setAvailableYears(json.availableYears);
        }
        setStatus("ready");
        setIsSwitching(false);
      } catch (err) {
        if (err?.name === "AbortError") return;
        setIsSwitching(false);
        setStatus("error");
        setErrorInfo({
          message:
            err?.message || "Unable to reach GitHub contributions API right now.",
        });
      }
    },
    []
  );

  useEffect(() => {
    loadContributions(selectedPeriod);
    return () => {
      abortRef.current?.abort();
    };
  }, [selectedPeriod, loadContributions]);

  const handleSelectPeriod = (nextPeriod) => {
    if (nextPeriod === selectedPeriod) return;
    const prevRank = getPeriodRank(prevPeriodRef.current);
    const nextRank = getPeriodRank(nextPeriod);
    setTransitionDir(nextRank < prevRank ? 1 : -1);
    prevPeriodRef.current = nextPeriod;
    setSelectedPeriod(nextPeriod);
  };

  const weeks = useMemo(() => data?.weeks || [], [data]);
  const monthMarkers = useMemo(() => buildMonthHeaders(weeks), [weeks]);

  const inspectDay = useCallback((day, targetEl) => {
    setHoveredDay(day);
    if (!outerRef.current || !targetEl) return;

    const outerRect = outerRef.current.getBoundingClientRect();
    const cellRect = targetEl.getBoundingClientRect();
    const rawX = cellRect.left - outerRect.left + cellRect.width / 2;
    const clampedX = Math.max(96, Math.min(outerRect.width - 96, rawX));
    const cellTop = cellRect.top - outerRect.top;
    const placeBelow = cellTop < 68;

    setTooltipPos({
      x: clampedX,
      y: placeBelow ? cellTop + cellRect.height + 8 : cellTop - 8,
      placeBelow,
    });
  }, []);

  const clearInspection = useCallback(() => {
    setHoveredDay(null);
    setTooltipPos(null);
  }, []);

  const periodYears = useMemo(() => {
    const years =
      availableYears.length > 0 ? availableYears : data?.availableYears || [];
    return years.slice(0, 6);
  }, [availableYears, data]);

  // Only surface a concrete contribution type in the tooltip when factually verified
  const verifiedDayType = useMemo(() => {
    if (!hoveredDay || hoveredDay.contributionCount === 0 || !data) return null;
    if (
      data.totalContributions > 0 &&
      data.totalCommitContributions === data.totalContributions &&
      data.restrictedContributionsCount === 0
    ) {
      return "COMMITS ONLY";
    }
    return LEVEL_LABELS[hoveredDay.contributionLevel] || null;
  }, [hoveredDay, data]);

  const streakCurrentMeta = useMemo(() => {
    const current = data?.streaks?.current;
    if (!current) return "Awaiting telemetry";
    if (current.days === 0) return "No unbroken run at period end";
    if (current.status === "active_today") {
      return `Active today · from ${formatShortRangeDate(current.startDate)}`;
    }
    if (current.status === "active_yesterday") {
      return `Active through yesterday · from ${formatShortRangeDate(current.startDate)}`;
    }
    return `Ended ${formatShortRangeDate(current.endDate)}`;
  }, [data]);

  const streakLongestMeta = useMemo(() => {
    const longest = data?.streaks?.longest;
    if (!longest || longest.days === 0) return "No streak recorded";
    if (longest.startDate === longest.endDate) {
      return formatReadableDate(longest.startDate);
    }
    return `${formatShortRangeDate(longest.startDate)} – ${formatShortRangeDate(
      longest.endDate
    )}`;
  }, [data]);

  const ambientActive = isVisible && !reduceMotion;

  return (
    <div
      ref={moduleRef}
      className={`${styles.githubModule} ${
        ambientActive ? "" : styles.animationsPaused
      }`}
      aria-labelledby="github-telemetry-heading"
    >
      {/* Subtle paper-grain print overlay */}
      <div className={styles.paperGrain} aria-hidden="true" />

      {/* Header row: Chapter badge, pulsing live status indicator, sliding year selector & profile link */}
      <div className={styles.moduleHeader}>
        <div className={styles.titleBlock}>
          <div className={styles.kickerRow}>
            <span className={styles.chapterMarker}>{"LOG // 02"}</span>
            <span className={styles.liveStatusGroup}>
              <span className={styles.telemetryDot} aria-hidden="true" />
              <span className={styles.moduleKicker}>
                {"LIVE TELEMETRY // 貢献履歴アーカイブ"}
              </span>
            </span>
          </div>
          <h4 id="github-telemetry-heading" className={styles.moduleTitle}>
            GITHUB CONTRIBUTION ARCHIVE
          </h4>
        </div>

        <div className={styles.headerControls}>
          <div
            className={styles.yearTabs}
            role="group"
            aria-label="Select GitHub contribution period"
          >
            {["recent", ...periodYears.map(String)].map((periodKey) => {
              const isSelected = selectedPeriod === periodKey;
              const label = periodKey === "recent" ? "LAST 12 MO" : periodKey;

              return (
                <button
                  key={periodKey}
                  type="button"
                  className={`${styles.yearBtn} ${
                    isSelected ? styles.yearBtnActive : ""
                  }`}
                  onClick={() => handleSelectPeriod(periodKey)}
                  aria-pressed={isSelected}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="githubYearIndicator"
                      className={styles.yearBtnActiveBg}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 360, damping: 32 }
                      }
                    />
                  )}
                  <span className={styles.yearBtnText}>{label}</span>
                </button>
              );
            })}
          </div>

          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.profileLink}
          >
            <FaGithub aria-hidden="true" />
            <span>@sonalsai</span>
            <span className={styles.extArrow} aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Initial Loading State */}
      {status === "loading" && !data && (
        <div className={styles.stateBox} role="status" aria-live="polite">
          <div className={styles.skeletonStats} aria-hidden="true">
            {[0, 1, 2, 3].map((slot) => (
              <div key={slot} className={styles.skeletonCard} />
            ))}
          </div>
          <div className={styles.skeletonGrid} aria-hidden="true" />
          <p className={styles.stateCaption}>
            {"SYNCING GITHUB GRAPHQL TELEMETRY // @sonalsai..."}
          </p>
        </div>
      )}

      {/* Error / Unconfigured Token Graceful Fallback (zero fake stats) */}
      {status === "error" && (
        <div className={styles.errorState} role="alert">
          <div className={styles.errorCopy}>
            <span className={styles.errorTag}>
              {"TELEMETRY OFFLINE // API NOTICE"}
            </span>
            <p className={styles.errorMessage}>{errorInfo?.message}</p>
            <p className={styles.errorNote}>
              Contribution figures are never simulated offline. View verified
              activity directly on GitHub or retry synchronization.
            </p>
          </div>

          <div className={styles.errorActions}>
            <button
              type="button"
              className={styles.retryBtn}
              onClick={() =>
                loadContributions(selectedPeriod, { forceRefresh: true })
              }
            >
              <FaSyncAlt aria-hidden="true" />
              <span>RETRY SYNC</span>
            </button>
            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.fallbackProfileBtn}
            >
              <FaGithub aria-hidden="true" />
              <span>GITHUB.COM/SONALSAI ↗</span>
            </a>
          </div>
        </div>
      )}

      {/* Ready State with Smooth Manga-Panel Year Crossfade Transition */}
      {status !== "error" && data && (
        <div className={styles.readyBody}>
          {isSwitching && (
            <div className={styles.switchingBanner} role="status" aria-live="polite">
              {`LOADING ARCHIVE // ${
                selectedPeriod === "recent" ? "LAST 12 MONTHS" : selectedPeriod
              }...`}
            </div>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${data.period?.key}-${data.updatedAt}`}
              className={styles.periodTransitionPanel}
              initial={
                reduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      x: transitionDir * 14,
                      clipPath: "inset(0 6% 0 0)",
                    }
              }
              animate={{
                opacity: 1,
                x: 0,
                clipPath: "inset(0 0% 0 0%)",
              }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      x: transitionDir * -14,
                      clipPath: "inset(0 0 0 6%)",
                    }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* Four Live Metric Cells — distinguishing total contributions vs commit-only counts */}
              <div className={styles.metricsRow}>
                <div className={styles.metricCell}>
                  <div className={styles.metricHead}>
                    <span className={styles.metricNum}>01</span>
                    <span className={styles.metricLabel}>TOTAL CONTRIBUTIONS</span>
                  </div>
                  <span className={styles.metricValue}>
                    {data.totalContributions.toLocaleString()}
                  </span>
                  <span className={styles.metricSub}>
                    Commits, PRs, Issues &amp; Reviews
                  </span>
                </div>

                <div className={styles.metricCell}>
                  <div className={styles.metricHead}>
                    <span className={styles.metricNum}>02</span>
                    <span className={styles.metricLabel}>COMMIT CONTRIBUTIONS</span>
                  </div>
                  <span className={styles.metricValue}>
                    {data.totalCommitContributions.toLocaleString()}
                  </span>
                  <span className={styles.metricSub}>
                    Commit-only count ({data.period?.label})
                  </span>
                </div>

                <div className={styles.metricCell}>
                  <div className={styles.metricHead}>
                    <span className={styles.metricNum}>03</span>
                    <span className={styles.metricLabel}>
                      {data.period?.isCurrentPeriod
                        ? "CURRENT STREAK"
                        : "YEAR-END STREAK"}
                    </span>
                  </div>
                  <span className={styles.metricValue}>
                    {data.streaks.current.days}
                    <small className={styles.metricUnit}>D</small>
                  </span>
                  <span className={styles.metricSub}>{streakCurrentMeta}</span>
                </div>

                <div className={styles.metricCell}>
                  <div className={styles.metricHead}>
                    <span className={styles.metricNum}>04</span>
                    <span className={styles.metricLabel}>LONGEST STREAK</span>
                  </div>
                  <span className={styles.metricValue}>
                    {data.streaks.longest.days}
                    <small className={styles.metricUnit}>D</small>
                  </span>
                  <span className={styles.metricSub}>{streakLongestMeta}</span>
                </div>
              </div>

              {data.totalContributions === 0 && (
                <div className={styles.emptyNotice}>
                  {`NO RECORDED CONTRIBUTIONS IN ${data.period?.label}${
                    data.restrictedContributionsCount === 0
                      ? " — scope reflects permitted GitHub account visibility."
                      : "."
                  }`}
                </div>
              )}

              {/* Square Calendar Heatmap + Continuous Manga Scanline Sweep */}
              <div
                ref={outerRef}
                className={styles.heatmapOuter}
                onMouseLeave={clearInspection}
              >
                <div className={styles.heatmapLayout}>
                  <div className={styles.weekdayRail} aria-hidden="true">
                    <span className={styles.weekdaySpacer} />
                    <div className={styles.weekdayLabels}>
                      <span style={{ gridRowStart: 2 }}>MON</span>
                      <span style={{ gridRowStart: 4 }}>WED</span>
                      <span style={{ gridRowStart: 6 }}>FRI</span>
                    </div>
                  </div>

                  <div
                    className={styles.heatmapScroll}
                    role="region"
                    aria-label={`GitHub contribution calendar for ${data.period?.label}`}
                    tabIndex={0}
                    onScroll={clearInspection}
                  >
                    <div
                      className={styles.calendarTrack}
                      style={{ "--week-cols": Math.max(weeks.length, 1) }}
                    >
                      <div className={styles.monthsRow} aria-hidden="true">
                        {monthMarkers.map((marker) => (
                          <span
                            key={`${marker.colIdx}-${marker.label}`}
                            className={styles.monthLabel}
                            style={{ gridColumnStart: marker.colIdx + 1 }}
                          >
                            {marker.label}
                          </span>
                        ))}
                      </div>

                      <div className={styles.weeksStage}>
                        <div className={styles.weeksRow}>
                          {weeks.map((week, wIdx) => (
                            <div key={wIdx} className={styles.weekCol}>
                              {(week?.contributionDays || []).map((day) => {
                                const isInspected = hoveredDay?.date === day.date;
                                return (
                                  <button
                                    key={day.date}
                                    type="button"
                                    style={{ gridRowStart: day.weekday + 1 }}
                                    className={`${styles.daySquare} ${
                                      styles[`level${day.contributionLevel}`] ||
                                      styles.levelNONE
                                    } ${isInspected ? styles.daySquareActive : ""}`}
                                    aria-label={`${formatReadableDate(day.date)}: ${
                                      day.contributionCount
                                    } ${
                                      day.contributionCount === 1
                                        ? "contribution"
                                        : "contributions"
                                    }`}
                                    onMouseEnter={(e) =>
                                      inspectDay(day, e.currentTarget)
                                    }
                                    onFocus={(e) =>
                                      inspectDay(day, e.currentTarget)
                                    }
                                    onClick={(e) =>
                                      inspectDay(day, e.currentTarget)
                                    }
                                    onKeyDown={(e) => {
                                      if (e.key === "Escape") clearInspection();
                                    }}
                                  />
                                );
                              })}
                            </div>
                          ))}
                        </div>

                        {/* Subtle CSS-driven Manga Scanline traveling smoothly across heatmap */}
                        {!reduceMotion && (
                          <div className={styles.scanlineTrack} aria-hidden="true">
                            <div className={styles.scanlineMover}>
                              <span className={styles.scanlineBeam} />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Unclipped Manga Dossier Tooltip */}
                {hoveredDay && tooltipPos && (
                  <div
                    className={`${styles.tooltipBox} ${
                      tooltipPos.placeBelow ? styles.tooltipBelow : ""
                    }`}
                    style={{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }}
                    role="status"
                    aria-live="polite"
                  >
                    <span className={styles.tooltipDate}>
                      {formatReadableDate(hoveredDay.date).toUpperCase()}
                    </span>
                    <span className={styles.tooltipCount}>
                      {hoveredDay.contributionCount}{" "}
                      {hoveredDay.contributionCount === 1
                        ? "CONTRIBUTION"
                        : "CONTRIBUTIONS"}
                    </span>
                    {verifiedDayType && (
                      <span className={styles.tooltipType}>
                        {verifiedDayType}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Footer Bar: Legend, Touch/Focus Inspection Readout, Scope & Sync Timestamp */}
              <div className={styles.moduleFooter}>
                <div className={styles.legendCluster}>
                  <span className={styles.legendWord}>LESS</span>
                  <div className={styles.legendScale} aria-hidden="true">
                    {LEVEL_SCALE.map((lvl) => (
                      <span
                        key={lvl.key}
                        className={`${styles.legendCell} ${
                          styles[`level${lvl.key}`] || ""
                        }`}
                      />
                    ))}
                  </div>
                  <span className={styles.legendWord}>MORE</span>

                  <span className={styles.inspectReadout}>
                    {hoveredDay
                      ? `${formatReadableDate(hoveredDay.date).toUpperCase()} · ${
                          hoveredDay.contributionCount
                        } ${
                          hoveredDay.contributionCount === 1
                            ? "CONTRIBUTION"
                            : "CONTRIBUTIONS"
                        }${verifiedDayType ? ` · ${verifiedDayType}` : ""}`
                      : `${data.period?.from} → ${data.period?.to}`}
                  </span>
                </div>

                <div className={styles.syncCluster}>
                  <span className={styles.scopeNote}>
                    {data.restrictedContributionsCount > 0
                      ? `INCLUDES ${data.restrictedContributionsCount} PRIVATE`
                      : "PERMITTED GITHUB SCOPE"}
                  </span>
                  <span className={styles.updatedTime}>
                    {"UPDATED // "}
                    {formatSyncTimestamp(data.updatedAt)}
                    {data.stale ? " (CACHED)" : ""}
                  </span>
                  <button
                    type="button"
                    className={styles.syncBtn}
                    onClick={() =>
                      loadContributions(selectedPeriod, { forceRefresh: true })
                    }
                    aria-label="Refresh GitHub contribution history"
                    title="Refresh GitHub data"
                  >
                    <FaSyncAlt aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default GitHubContributions;
