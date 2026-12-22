import React, { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Film, Play, X } from "lucide-react";
import {
  bannerVideo,
  selfInitiatedFilms,
  SelfInitiatedFilm,
} from "../data/selfInitiatedFilms";
import "./SelfInitiatedFilms.css";

const getYoutubeThumb = (id: string, quality: "maxresdefault" | "hqdefault") =>
  `https://img.youtube.com/vi/${id}/${quality}.jpg`;

const getBannerEmbedUrl = (): string | null => {
  if (bannerVideo.youtubeId) {
    const id = bannerVideo.youtubeId;
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&playsinline=1&enablejsapi=1`;
  }
  if (bannerVideo.vimeoId) {
    return `https://player.vimeo.com/video/${bannerVideo.vimeoId}?background=1&autoplay=1&loop=1&muted=1&dnt=1`;
  }
  return null;
};

const getModalEmbedUrl = (youtubeId: string) =>
  `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

const SelfInitiatedFilms: React.FC = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [fallbackThumbs, setFallbackThumbs] = useState<Set<string>>(new Set());

  const hasFilms = selfInitiatedFilms.length > 0;
  const bannerEmbedUrl = getBannerEmbedUrl();
  const activeFilm: SelfInitiatedFilm | null =
    selectedIndex !== null ? selfInitiatedFilms[selectedIndex] ?? null : null;

  const updateScrollButtons = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    setCanScrollLeft(rail.scrollLeft > 4);
    setCanScrollRight(rail.scrollLeft + rail.clientWidth < rail.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);
    return () => window.removeEventListener("resize", updateScrollButtons);
  }, [updateScrollButtons]);

  // Smooth horizontal scrolling when using a vertical mouse wheel over the rail
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maxScroll = rail.scrollWidth - rail.clientWidth;
      if (maxScroll <= 0) return;

      const atStart = rail.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = rail.scrollLeft >= maxScroll - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;

      e.preventDefault();
      rail.scrollBy({ left: e.deltaY * 1.4, behavior: "auto" });
    };

    rail.addEventListener("wheel", handleWheel, { passive: false });
    return () => rail.removeEventListener("wheel", handleWheel);
  }, []);

  // Lock background scroll and wire keyboard controls while modal is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight" && selfInitiatedFilms.length > 1) {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % selfInitiatedFilms.length,
        );
      } else if (e.key === "ArrowLeft" && selfInitiatedFilms.length > 1) {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + selfInitiatedFilms.length) % selfInitiatedFilms.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const scrollRail = (direction: "left" | "right") => {
    const rail = railRef.current;
    if (!rail) return;
    const distance = Math.max(rail.clientWidth * 0.78, 300);
    rail.scrollBy({
      left: direction === "left" ? -distance : distance,
      behavior: "smooth",
    });
  };

  const handleThumbError = (id: string) => {
    setFallbackThumbs((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const openModal = (index: number) => {
    setSelectedIndex(index);
  };

  const closeModal = () => {
    setSelectedIndex(null);
  };

  const stepModal = (direction: "prev" | "next") => {
    if (selfInitiatedFilms.length <= 1) return;
    setSelectedIndex((prev) => {
      if (prev === null) return null;
      return direction === "prev"
        ? (prev - 1 + selfInitiatedFilms.length) % selfInitiatedFilms.length
        : (prev + 1) % selfInitiatedFilms.length;
    });
  };

  return (
    <div className="sif-page">
      {/* ── 1. Full-Width 16:9 Hero Banners Video ── */}
      <section className="sif-banner" aria-label="Self-Initiated Films Banner">
        {bannerEmbedUrl && (
          <div className="sif-banner__media" aria-hidden="true">
            <iframe
              className="sif-banner__video"
              src={bannerEmbedUrl}
              title="Self-Initiated Films background reel"
              allow="autoplay; fullscreen; picture-in-picture"
              tabIndex={-1}
            />
          </div>
        )}

        <div className="sif-banner__gradient" aria-hidden="true" />
        <div className="sif-banner__top-fade" aria-hidden="true" />

        {hasFilms && (
          <div className="sif-banner__count">
            {selfInitiatedFilms.length}{" "}
            {selfInitiatedFilms.length === 1 ? "film" : "films"}
          </div>
        )}

        <div className="sif-banner__content">
          <div className="sif-banner__inner">
            <h1 className="sif-banner__title">
              SELF-INITIATED <span className="sif-banner__accent">FILMS</span>
            </h1>

            {hasFilms && (
              <button
                type="button"
                className="sif-banner__watch-btn"
                onClick={() => openModal(0)}
              >
                <Play size={16} fill="currentColor" strokeWidth={0} />
                <span>Start watching</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. Short Description ── */}
      <section className="sif-intro">
        <div className="sif-intro__inner">
          <p className="sif-intro__text">
            Trying my hand at directing, using my editing skills to turn random
            ideas and concepts into something worth watching.
          </p>
        </div>
      </section>

      {/* ── 3. Horizontal Video Gallery ── */}
      <section className="sif-gallery" aria-label="Films Gallery">
        <div className="sif-gallery__shell">
          {hasFilms && (
            <>
              <button
                type="button"
                className={`sif-rail-arrow sif-rail-arrow--left ${canScrollLeft ? "is-visible" : ""}`}
                onClick={() => scrollRail("left")}
                aria-label="Scroll films left"
                disabled={!canScrollLeft}
              >
                <ChevronLeft size={24} />
              </button>

              <button
                type="button"
                className={`sif-rail-arrow sif-rail-arrow--right ${canScrollRight ? "is-visible" : ""}`}
                onClick={() => scrollRail("right")}
                aria-label="Scroll films right"
                disabled={!canScrollRight}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            className="sif-rail"
            ref={railRef}
            onScroll={updateScrollButtons}
          >
            {hasFilms ? (
              selfInitiatedFilms.map((film, index) => {
                const useFallback = fallbackThumbs.has(film.id);
                const thumbSrc = getYoutubeThumb(
                  film.youtubeId,
                  useFallback ? "hqdefault" : "maxresdefault",
                );

                return (
                  <button
                    key={film.id}
                    type="button"
                    className={`sif-card ${selectedIndex === index ? "is-active" : ""}`}
                    onClick={() => openModal(index)}
                    aria-label={`Watch ${film.title}`}
                  >
                    <div className="sif-card__media">
                      <img
                        src={thumbSrc}
                        alt={film.title}
                        className="sif-card__thumb"
                        loading="lazy"
                        onError={() => handleThumbError(film.id)}
                      />
                      <div className="sif-card__scrim" aria-hidden="true" />
                      <div className="sif-card__play" aria-hidden="true">
                        <Play size={22} fill="white" strokeWidth={0} />
                      </div>
                      <div className="sif-card__meta">
                        <span className="sif-card__title">{film.title}</span>
                        {film.duration && (
                          <span className="sif-card__duration">
                            {film.duration}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })
            ) : (
              <div className="sif-empty-rail">
                <div className="sif-empty-row">
                  {[0, 1, 2, 3].map((slot) => (
                    <div key={slot} className="sif-empty-slot">
                      <Film size={22} strokeWidth={1.5} />
                    </div>
                  ))}
                </div>
                <p className="sif-empty-note">
                  Add your YouTube video links to{" "}
                  <code>data/selfInitiatedFilms.ts</code> to display real
                  thumbnails and playback here.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 4. Cinematic Player Modal ── */}
      {activeFilm && (
        <div
          className="sif-modal"
          role="dialog"
          aria-modal="true"
          aria-label={activeFilm.title}
          onClick={closeModal}
        >
          <div
            className="sif-modal__dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sif-modal__topbar">
              <div className="sif-modal__title-wrap">
                <h2 className="sif-modal__title">{activeFilm.title}</h2>
                {selfInitiatedFilms.length > 1 && selectedIndex !== null && (
                  <span className="sif-modal__counter">
                    {selectedIndex + 1} / {selfInitiatedFilms.length}
                  </span>
                )}
              </div>

              <button
                type="button"
                className="sif-modal__close"
                onClick={closeModal}
                aria-label="Close video player"
              >
                <X size={22} />
              </button>
            </div>

            <div className="sif-modal__player-wrap">
              <iframe
                key={activeFilm.youtubeId}
                className="sif-modal__iframe"
                src={getModalEmbedUrl(activeFilm.youtubeId)}
                title={activeFilm.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {selfInitiatedFilms.length > 1 && (
              <div className="sif-modal__nav">
                <button
                  type="button"
                  className="sif-modal__nav-btn"
                  onClick={() => stepModal("prev")}
                  aria-label="Previous film"
                >
                  <ChevronLeft size={20} />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  className="sif-modal__nav-btn"
                  onClick={() => stepModal("next")}
                  aria-label="Next film"
                >
                  <span>Next</span>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SelfInitiatedFilms;
