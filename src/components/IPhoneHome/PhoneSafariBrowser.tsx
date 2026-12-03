import React, { useMemo, useState, type ReactNode } from "react";
import PhoneInAppIframe from "./PhoneInAppIframe";
import "./PhoneSafariBrowser.css";

function hostFromUrl(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

type PhoneSafariBrowserProps = {
  title: string;
  onClose: () => void;
  src?: string;
  /** Text shown in the URL pill (defaults from `src` hostname). */
  address?: string;
  shareUrl?: string;
  children?: ReactNode;
  /** Bottom Safari toolbar (default: on for iframe pages). */
  showFooter?: boolean;
};

const PhoneSafariBrowser: React.FC<PhoneSafariBrowserProps> = ({
  title,
  onClose,
  src,
  address,
  shareUrl,
  children,
  showFooter,
}) => {
  const footerVisible = showFooter ?? Boolean(src);
  const [reloadKey, setReloadKey] = useState(0);
  const host = useMemo(() => {
    if (address) return address;
    if (src) return hostFromUrl(src);
    try {
      return window.location.hostname.replace(/^www\./, "");
    } catch {
      return "localhost";
    }
  }, [address, src]);

  const refresh = () => setReloadKey((key) => key + 1);

  const share = () => {
    const url = shareUrl ?? src;
    if (!url) return;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className={`iphone-safari${
        footerVisible ? "" : " iphone-safari--no-footer"
      }`}
    >
      <header className="iphone-safari__top">
        <button type="button" className="iphone-safari__done" onClick={onClose}>
          Done
        </button>
        <div className="iphone-safari__address" aria-label={`Address, ${host}`}>
          <span className="iphone-safari__lock" aria-hidden="true">
            <svg viewBox="0 0 12 14" width="10" height="12" fill="currentColor">
              <path d="M10 5.5V4a4 4 0 1 0-8 0v1.5A1.5 1.5 0 0 0 0 7v5.5A1.5 1.5 0 0 0 1.5 14h9A1.5 1.5 0 0 0 12 12.5V7a1.5 1.5 0 0 0-1.5-1.5ZM6 2a2 2 0 0 1 2 2v1.5H4V4a2 2 0 0 1 2-2Z" />
            </svg>
          </span>
          <span className="iphone-safari__host">{host}</span>
        </div>
        {src ? (
          <button
            type="button"
            className="iphone-safari__refresh"
            onClick={refresh}
            aria-label="Refresh page"
          >
            <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden>
              <path
                d="M17 10a7 7 0 1 1-2.05-4.94"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M17 4v4h-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : (
          <span className="iphone-safari__refresh-spacer" aria-hidden="true" />
        )}
      </header>

      <div className="iphone-safari__page">
        {src ? (
          <PhoneInAppIframe key={reloadKey} title={title} src={src} />
        ) : (
          children
        )}
      </div>

      {footerVisible ? (
        <footer className="iphone-safari__toolbar" aria-label="Safari controls">
          <button
            type="button"
            className="iphone-safari__tool iphone-safari__tool--muted"
            disabled
            aria-hidden
            tabIndex={-1}
          >
            <svg viewBox="0 0 14 22" width="13" height="20" fill="currentColor">
              <path d="M11.5 2 2.5 11l9 9" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="iphone-safari__tool iphone-safari__tool--muted"
            disabled
            aria-hidden
            tabIndex={-1}
          >
            <svg viewBox="0 0 14 22" width="13" height="20" fill="currentColor">
              <path d="m2.5 2 9 9-9 9" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            className="iphone-safari__tool"
            onClick={share}
            aria-label="Open in new tab"
            disabled={!shareUrl && !src}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
              <path
                d="M12 16V5m0 0 4 4m-4-4-4 4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M6 20h12a2 2 0 0 0 2-2v-4"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="iphone-safari__tool iphone-safari__tool--muted"
            disabled
            aria-hidden
            tabIndex={-1}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden>
              <path
                d="M6 4h9a2 2 0 0 1 2 2v11H8a2 2 0 0 1-2-2V4Z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <path d="M8 4v13h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <button
            type="button"
            className="iphone-safari__tool iphone-safari__tool--muted"
            disabled
            aria-hidden
            tabIndex={-1}
          >
            <svg viewBox="0 0 24 24" width="23" height="23" fill="none" aria-hidden>
              <rect x="4" y="5" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
              <path d="M9 5V3h6v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </footer>
      ) : null}
    </div>
  );
};

export default PhoneSafariBrowser;