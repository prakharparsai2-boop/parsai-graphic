import React, { useState } from "react";
import WebsiteBackgroundWrapper from "../components/WebsiteBackgroundWrapper";
import Contact from "../components/Contact";
import { portfolioVideos, categories, VideoCategory } from "../data/portfolioVideos";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import "./MyWork.css";

const THUMB = (id: string) =>
  `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

const MyWork: React.FC = () => {
  const [activeTab, setActiveTab] = useState<VideoCategory>("Talking Head");
  // Desktop: tracks which video IDs have been clicked to play
  const [playingIds, setPlayingIds] = useState<Set<string>>(new Set());
  // Mobile: single-view index & play state
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobilePlaying, setMobilePlaying] = useState(false);

  const filteredVideos = portfolioVideos.filter((v) => v.category === activeTab);
  const isVertical = activeTab === "Talking Head" || activeTab === "Reels & Shorts";

  // Reset all play/nav state when switching tabs
  const handleTabChange = (category: VideoCategory) => {
    setActiveTab(category);
    setPlayingIds(new Set());
    setMobileIndex(0);
    setMobilePlaying(false);
  };

  // Desktop: inject iframe for the clicked video
  const handlePlay = (id: string) => {
    setPlayingIds((prev) => new Set([...prev, id]));
  };

  // Mobile: navigate and destroy current iframe
  const handleMobileNav = (dir: "prev" | "next") => {
    setMobilePlaying(false);
    setMobileIndex((prev) => {
      const len = filteredVideos.length;
      return dir === "prev" ? (prev - 1 + len) % len : (prev + 1) % len;
    });
  };

  const currentMobile = filteredVideos[mobileIndex];

  return (
    <WebsiteBackgroundWrapper>
      <div className="my-work-page">

        {/* ── Header ── */}
        <div className="container">
          <div className="my-work-header">
            <h1 className="my-work-title anim-work-title delay-100">
              My <span className="text-accent">Work</span>
            </h1>
            <p className="my-work-subtitle anim-work-fade delay-200">
              A curated selection of commercial projects, documentaries, music
              videos, and creative experiments designed to leave a mark.
            </p>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="container">
          <div className="work-tabs-container anim-work-fade delay-300">
            {categories.map((category) => (
              <button
                key={category}
                className={`work-tab-btn ${activeTab === category ? "active" : ""}`}
                onClick={() => handleTabChange(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* ── Video Content ── */}
        <div className="container" key={activeTab}>
          {isVertical ? (
            <>
              {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                  DESKTOP  ›  Coverflow Swiper
                  (thumbnail-first, click to load iframe)
                  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
              <div className="reel-carousel-container anim-work-fade delay-400 desktop-carousel">
                <Swiper
                  effect="coverflow"
                  grabCursor={true}
                  centeredSlides={true}
                  initialSlide={Math.min(1, filteredVideos.length - 1)}
                  loop={false}
                  slidesPerView="auto"
                  coverflowEffect={{
                    rotate: 0,
                    stretch: 0,
                    depth: 150,
                    modifier: 2.5,
                    slideShadows: true,
                  }}
                  pagination={{ el: ".custom-pagination", clickable: true }}
                  navigation={{
                    nextEl: ".swiper-btn-next",
                    prevEl: ".swiper-btn-prev",
                  }}
                  modules={[EffectCoverflow, Pagination, Navigation]}
                  className="reel-swiper"
                >
                  {filteredVideos.map((video) => (
                    <SwiperSlide key={video.id} className="reel-slide">
                      <div className="video-card vertical-card">
                        {playingIds.has(video.id) ? (
                          <iframe
                            className="video-iframe"
                            src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1&showinfo=0&autoplay=1`}
                            title="YouTube video player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <div
                            className="video-thumbnail"
                            onClick={() => handlePlay(video.id)}
                          >
                            <img
                              src={THUMB(video.youtubeId)}
                              alt="Video thumbnail"
                              loading="lazy"
                            />
                            <div className="play-overlay">
                              <div className="play-btn">
                                <Play size={28} fill="white" strokeWidth={0} />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </SwiperSlide>
                  ))}

                  <div className="slider-controler">
                    <div className="swiper-btn-prev slider-arrow">
                      <ChevronLeft size={24} />
                    </div>
                    <div className="custom-pagination" />
                    <div className="swiper-btn-next slider-arrow">
                      <ChevronRight size={24} />
                    </div>
                  </div>
                </Swiper>
              </div>

              {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
                  MOBILE  ›  Single-short view
                  (one video at a time, arrows to navigate)
                  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
              {currentMobile && (
                <div className="mobile-single-view anim-work-fade delay-400">
                  <div className="mobile-video-wrapper">
                    <div className="video-card vertical-card">
                      {mobilePlaying ? (
                        <iframe
                          className="video-iframe"
                          src={`https://www.youtube.com/embed/${currentMobile.youtubeId}?rel=0&modestbranding=1&showinfo=0&autoplay=1`}
                          title="YouTube video player"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <div
                          className="video-thumbnail"
                          onClick={() => setMobilePlaying(true)}
                        >
                          <img
                            src={THUMB(currentMobile.youtubeId)}
                            alt="Video thumbnail"
                          />
                          <div className="play-overlay">
                            <div className="play-btn">
                              <Play size={28} fill="white" strokeWidth={0} />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mobile-nav-controls">
                    <button
                      className="slider-arrow"
                      onClick={() => handleMobileNav("prev")}
                      disabled={filteredVideos.length <= 1}
                      aria-label="Previous video"
                    >
                      <ChevronLeft size={22} />
                    </button>
                    <span className="mobile-counter">
                      {mobileIndex + 1}&thinsp;/&thinsp;{filteredVideos.length}
                    </span>
                    <button
                      className="slider-arrow"
                      onClick={() => handleMobileNav("next")}
                      disabled={filteredVideos.length <= 1}
                      aria-label="Next video"
                    >
                      <ChevronRight size={22} />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
               HORIZONTAL GRID  (thumbnail-first too)
               ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
            <div className="video-grid horizontal-grid anim-work-fade delay-400">
              {filteredVideos.map((video) => (
                <div key={video.id} className="video-card horizontal-card">
                  {playingIds.has(video.id) ? (
                    <iframe
                      className="video-iframe"
                      src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0&modestbranding=1&showinfo=0&autoplay=1`}
                      title="YouTube video player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div
                      className="video-thumbnail"
                      onClick={() => handlePlay(video.id)}
                    >
                      <img
                        src={THUMB(video.youtubeId)}
                        alt="Video thumbnail"
                        loading="lazy"
                      />
                      <div className="play-overlay">
                        <div className="play-btn">
                          <Play size={24} fill="white" strokeWidth={0} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Contact ── */}
        <div className="my-work-contact-wrapper anim-work-fade delay-500">
          <Contact />
        </div>
      </div>
    </WebsiteBackgroundWrapper>
  );
};

export default MyWork;
