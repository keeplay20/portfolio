import React, { useCallback, useRef, useState } from "react";
import {
  OPEN_SOURCE_INTRO,
  openSourceContributions,
} from "../../data/openSourceContributions";
import "./AboutMeApp.css";
import "./OpenSourceHub.css";

type OpenSourceHubProps = {
  onClose?: () => void;
  variant?: "default" | "safari";
};

const COLLAPSE_AT = 160;

const OpenSourceHub: React.FC<OpenSourceHubProps> = ({
  onClose,
  variant = "default",
}) => {
  const inSafari = variant === "safari";
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number | null>(null);
  const [collapsed, setCollapsed] = useState(false);

  const handleScroll = useCallback((event: React.UIEvent<HTMLDivElement>) => {
    const top = event.currentTarget.scrollTop;
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      rootRef.current?.style.setProperty("--about-scroll", String(Math.max(0, top)));
      setCollapsed(top > COLLAPSE_AT);
    });
  }, []);

  return (
    <div
      ref={rootRef}
      className={`about-me about-me--oss${
        collapsed ? " about-me--collapsed" : ""
      }${inSafari ? " about-me--safari" : ""}`}
    >
      {!inSafari ? (
        <header className="about-me__chrome about-me__chrome--close-only">
          <h1 className="about-me__title about-me__title--static">
            Open Source
          </h1>
          <button type="button" className="about-me__close" onClick={onClose}>
            Close
          </button>
        </header>
      ) : null}

      <div className="about-me__scroll" onScroll={handleScroll}>
        <section className="about-me__hero about-me__hero--oss" aria-label="Open source">
          <div className="about-me__cover about-me__cover--oss">
            <div className="about-me__cover-shade" aria-hidden="true" />
            <p className="about-me__name">
              <span className="iphone-brand-gradient-text">Contributions</span>
            </p>
          </div>
        </section>

        <div className="about-me__body">
          <section className="about-me__group" aria-label="Overview">
            <div className="about-me__panel about-me__panel--bio">
              <p className="about-me__bio">{OPEN_SOURCE_INTRO}</p>
            </div>
          </section>

          {openSourceContributions.map((item) => (
            <section
              key={item.id}
              className="about-me__group"
              aria-labelledby={`oss-${item.id}-heading`}
            >
              <h2 id={`oss-${item.id}-heading`} className="about-me__group-label">
                {item.project}
              </h2>
              <div className="about-me__panel">
                {item.mergedLabel ? (
                  <p className="oss-hub__meta">{item.mergedLabel}</p>
                ) : null}
                <p className="about-me__edu-degree oss-hub__pr-title">{item.title}</p>
                <p className="about-me__edu-detail">{item.summary}</p>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oss-hub__link"
                >
                  {item.url.replace(/^https:\/\//, "")}
                </a>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OpenSourceHub;