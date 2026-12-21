import React, { useState } from "react";
import { Clapperboard, Film, Play, Sparkles, Clock } from "lucide-react";
import WebsiteBackgroundWrapper from "../components/WebsiteBackgroundWrapper";
import WorkButton from "../components/WorkButton";
import Contact from "../components/Contact";
import {
  filmCategories,
  selfInitiatedFilms,
  FilmCategory,
  SelfInitiatedFilm,
} from "../data/selfInitiatedFilms";
import "./SelfInitiatedFilms.css";

const getYoutubeThumb = (id: string) =>
  `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

const getEmbedUrl = (film: SelfInitiatedFilm): string | null => {
  if (film.youtubeId) {
    return `https://www.youtube.com/embed/${film.youtubeId}?rel=0&modestbranding=1&showinfo=0&autoplay=1`;
  }
  if (film.vimeoId) {
    return `https://player.vimeo.com/video/${film.vimeoId}?autoplay=1&title=0&byline=0&portrait=0`;
  }
  return null;
};

const SelfInitiatedFilms: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | FilmCategory>(
    "All",
  );
  const [playingIds, setPlayingIds] = useState<Set<string>>(new Set());

  const filteredFilms =
    activeCategory === "All"
      ? selfInitiatedFilms
      : selfInitiatedFilms.filter((film) => film.category === activeCategory);

  const featuredFilm =
    activeCategory === "All"
      ? filteredFilms.find((film) => film.featured)
      : undefined;

  const gridFilms = featuredFilm
    ? filteredFilms.filter((film) => film.id !== featuredFilm.id)
    : filteredFilms;

  const handlePlay = (id: string) => {
    setPlayingIds((prev) => new Set([...prev, id]));
  };

  const renderMediaStage = (film: SelfInitiatedFilm, isFeatured = false) => {
    const embedUrl = getEmbedUrl(film);
    const thumbSrc =
      film.thumbnail ||
      (film.youtubeId ? getYoutubeThumb(film.youtubeId) : undefined);
    const isPlaying = playingIds.has(film.id);

    if (embedUrl && isPlaying) {
      return (
        <div
          className={`film-media-stage ${isFeatured ? "featured-stage" : ""}`}
        >
          <iframe
            className="film-iframe"
            src={embedUrl}
            title={film.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    }

    if (embedUrl && thumbSrc) {
      return (
        <div
          className={`film-media-stage film-playable ${isFeatured ? "featured-stage" : ""}`}
          onClick={() => handlePlay(film.id)}
          role="button"
          tabIndex={0}
          aria-label={`Play ${film.title}`}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handlePlay(film.id);
            }
          }}
        >
          <img
            src={thumbSrc}
            alt={film.title}
            className="film-thumb-img"
            loading="lazy"
          />
          <div className="film-play-overlay">
            <div className="film-play-btn">
              <Play size={isFeatured ? 32 : 24} fill="white" strokeWidth={0} />
            </div>
          </div>
        </div>
      );
    }

    // Atmospheric cinema placeholder frame when no video ID is attached yet
    return (
      <div
        className={`film-media-stage film-placeholder-stage ${isFeatured ? "featured-stage" : ""}`}
      >
        <div className="viewfinder-corner tl" aria-hidden="true" />
        <div className="viewfinder-corner tr" aria-hidden="true" />
        <div className="viewfinder-corner bl" aria-hidden="true" />
        <div className="viewfinder-corner br" aria-hidden="true" />

        <div className="placeholder-center">
          <span className="placeholder-index">{film.index}</span>
          <div className="placeholder-icon-ring">
            {isFeatured ? (
              <Clapperboard size={28} strokeWidth={1.6} />
            ) : (
              <Film size={22} strokeWidth={1.6} />
            )}
          </div>
          <span className="placeholder-ratio">{film.aspectRatio}</span>
        </div>

        <div className="placeholder-footer-bar">
          <span className="placeholder-status-dot" />
          <span className="placeholder-status-text">{film.status}</span>
        </div>
      </div>
    );
  };

  return (
    <WebsiteBackgroundWrapper>
      <div className="films-page">
        {/* ── Header ── */}
        <div className="container">
          <header className="films-header">
            <div className="films-eyebrow anim-films-fade delay-100">
              <Sparkles size={14} />
              <span>Personal Archive &amp; Experiments</span>
            </div>

            <h1 className="films-title anim-films-title delay-100">
              Self-Initiated <span className="text-accent">Films</span>
            </h1>

            <p className="films-subtitle anim-films-fade delay-200">
              No client briefs, no deadlines — just personal films, visual
              essays, and creative experiments exploring storytelling, pacing,
              and sound design.
            </p>
          </header>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="container">
          <div className="films-tabs-container anim-films-fade delay-300">
            {filmCategories.map((category) => (
              <button
                key={category}
                className={`films-tab-btn ${activeCategory === category ? "active" : ""}`}
                onClick={() => {
                  setActiveCategory(category);
                  setPlayingIds(new Set());
                }}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* ── Showcase Content ── */}
        <div className="container" key={activeCategory}>
          {featuredFilm && (
            <article className="film-featured-card anim-films-fade delay-400">
              <div className="film-featured-media">
                {renderMediaStage(featuredFilm, true)}
              </div>

              <div className="film-featured-body">
                <div className="film-meta-row">
                  <span className="film-category-badge">
                    {featuredFilm.category}
                  </span>
                  <span className="film-status-pill">
                    {featuredFilm.status}
                  </span>
                </div>

                <h2 className="film-featured-title">{featuredFilm.title}</h2>
                <p className="film-description">{featuredFilm.description}</p>

                <div className="film-details-strip">
                  <span className="film-detail-item">{featuredFilm.year}</span>
                  <span className="film-detail-sep">•</span>
                  <span className="film-detail-item">
                    <Clock size={14} />
                    {featuredFilm.duration}
                  </span>
                  <span className="film-detail-sep">•</span>
                  <span className="film-detail-item">
                    {featuredFilm.aspectRatio}
                  </span>
                </div>

                <div className="film-tools-list">
                  {featuredFilm.tools.map((tool) => (
                    <span key={tool} className="film-tool-tag">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          )}

          {gridFilms.length > 0 && (
            <div className="films-grid anim-films-fade delay-400">
              {gridFilms.map((film) => (
                <article key={film.id} className="film-card">
                  {renderMediaStage(film, false)}

                  <div className="film-card-body">
                    <div className="film-meta-row">
                      <span className="film-category-badge">
                        {film.category}
                      </span>
                      <span className="film-year-label">{film.year}</span>
                    </div>

                    <h3 className="film-card-title">{film.title}</h3>
                    <p className="film-description">{film.description}</p>

                    <div className="film-tools-list">
                      {film.tools.map((tool) => (
                        <span key={tool} className="film-tool-tag">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* ── Quick Navigation Strip ── */}
          <div className="films-nav-strip anim-films-fade delay-500">
            <p className="films-nav-note">
              Looking for commercial projects and client edits?
            </p>
            <div className="films-nav-actions">
              <WorkButton text="My Work" to="/work" />
              <WorkButton text="Back Home" to="/" />
            </div>
          </div>
        </div>

        {/* ── Contact ── */}
        <div className="films-contact-wrapper anim-films-fade delay-500">
          <Contact />
        </div>
      </div>
    </WebsiteBackgroundWrapper>
  );
};

export default SelfInitiatedFilms;
