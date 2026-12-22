import React, { useRef, useState, useEffect } from "react";
import Player from "@vimeo/player";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "./Showreel.css";

const VIDEOS = [
  {
    id: "1233713919",
    title: "Your Brand Presence Matters",
    subtitle: "Our work in motion",
    desc: "We help brands build a strong digital presence through clean visuals, sharp edits, and motion that grabs attention. This video shows what we do in motion.",
  },
  {
    id: "1233713723", // Replaced invalid ID with a working one
    title: "Video Editor Showreel",
    subtitle: "Hi, I'm Prakhar — a Video Editor and Motion Designer.",
    desc: "This showreel showcases my video editing, motion graphics, transitions, visual storytelling, and creative work created in DaVinci Resolve.",
  },
];

const Showreel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Player | null>(null);

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentVideo = VIDEOS[currentVideoIndex];

  // Initialize Player
  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.innerHTML = ""; // Clear previous

    const player = new Player(containerRef.current, {
      id: parseInt(currentVideo.id),
      controls: false,
      responsive: true,
      title: false,
      byline: false,
      portrait: false,
      dnt: true,
      muted: false,
    });

    playerRef.current = player;

    // Listen for events
    player.on("loaded", async () => {
      const d = await player.getDuration();
      setDuration(d);
      const v = await player.getVolume();
      const m = await player.getMuted();
      setIsMuted(m || v === 0);
    });

    player.on("play", () => setIsPlaying(true));
    player.on("pause", () => setIsPlaying(false));
    player.on("timeupdate", (data) => {
      setCurrentTime(data.seconds);
      if (data.duration && data.duration !== duration) {
        setDuration(data.duration);
      }
    });

    player.on("volumechange", (data) => {
      setIsMuted(data.muted || data.volume === 0);
    });

    player.on("ended", () => {
      setIsPlaying(false);
      handleNextVideo();
    });

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy().catch(() => {});
      }
    };
  }, [currentVideoIndex]);

  // Controls Handlers
  const togglePlay = () => {
    if (!playerRef.current) return;
    playerRef.current.getPaused().then((paused) => {
      if (paused) {
        playerRef.current?.play().catch(() => {});
      } else {
        playerRef.current?.pause().catch(() => {});
      }
    });
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!playerRef.current || duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = percentage * duration;
    playerRef.current.setCurrentTime(newTime);
    setCurrentTime(newTime);
  };

  const toggleMute = () => {
    if (!playerRef.current) return;
    playerRef.current.getMuted().then((muted) => {
      playerRef.current?.setMuted(!muted);
      setIsMuted(!muted);
    });
  };

  const handleNextVideo = () => {
    setCurrentVideoIndex((prev) => (prev + 1) % VIDEOS.length);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handlePrevVideo = () => {
    setCurrentVideoIndex((prev) => (prev - 1 + VIDEOS.length) % VIDEOS.length);
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const toggleFullscreen = () => {
    if (!videoWrapperRef.current) return;

    if (!document.fullscreenElement) {
      videoWrapperRef.current
        .requestFullscreen()
        .then(() => {
          setIsFullscreen(true);
        })
        .catch((err) => {
          console.error(
            `Error attempting to enable fullscreen: ${err.message}`,
          );
        });
    } else {
      document.exitFullscreen().then(() => {
        setIsFullscreen(false);
      });
    }
  };

  // Listen for fullscreen change via Esc key
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  // Helper for formatting time
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  /**
   * Custom controls. Rendered via a plain function (not a nested component)
   * so the buttons keep keyboard focus while `timeupdate` re-renders.
   */
  const renderControls = (isMobile: boolean) => (
    <div
      className={`hp-controls ${isMobile ? "hp-controls--mobile" : "hp-controls--desktop"}`}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Navigation Buttons */}
      <div className="hp-controls__nav">
        <button
          type="button"
          className="hp-ctl hp-ctl--nav"
          onClick={handlePrevVideo}
          aria-label="Previous"
        >
          <ChevronLeft size={isMobile ? 18 : 20} />
        </button>
        <button
          type="button"
          className="hp-ctl hp-ctl--play"
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? (
            <Pause size={isMobile ? 20 : 24} fill="currentColor" />
          ) : (
            <Play size={isMobile ? 20 : 24} fill="currentColor" />
          )}
        </button>
        <button
          type="button"
          className="hp-ctl hp-ctl--nav"
          onClick={handleNextVideo}
          aria-label="Next"
        >
          <ChevronRight size={isMobile ? 18 : 20} />
        </button>
      </div>

      <div className="hp-controls__time">
        <span>{formatTime(currentTime)}</span> /{" "}
        <span>{formatTime(duration)}</span>
      </div>

      <div className="hp-scrub" onClick={handleSeek}>
        <div className="hp-scrub__track">
          <div
            className="hp-scrub__fill"
            style={{
              width: `${duration ? (currentTime / duration) * 100 : 0}%`,
            }}
          />
        </div>
      </div>

      <div className="hp-controls__tools">
        <button
          type="button"
          className="hp-ctl"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute" : "Mute"}
        >
          {isMuted ? (
            <VolumeX size={isMobile ? 18 : 20} />
          ) : (
            <Volume2 size={isMobile ? 18 : 20} />
          )}
        </button>

        <button
          type="button"
          className="hp-ctl"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
        >
          {isFullscreen ? (
            <Minimize size={isMobile ? 18 : 20} />
          ) : (
            <Maximize size={isMobile ? 18 : 20} />
          )}
        </button>
      </div>
    </div>
  );

  return (
    <section className="hp-showreel">
      <div className="hp-wrap">
        {/* Video + viewfinder marks */}
        <div className="hp-showreel__frame">
          <div
            ref={videoWrapperRef}
            className="hp-video"
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            {/* Vimeo iframe container */}
            <div ref={containerRef} className="hp-video__embed"></div>

            {/* Click to play/pause */}
            <div className="hp-video__surface" onClick={togglePlay}></div>

            {/* Desktop overlay controls */}
            <div
              className={`hp-video__overlay ${isHovering || !isPlaying ? "is-visible" : ""}`}
            >
              {/* Centre play button (only while paused) */}
              {!isPlaying && (
                <button
                  type="button"
                  className="hp-video__play"
                  onClick={togglePlay}
                  aria-label="Play"
                >
                  <Play size={36} fill="currentColor" />
                </button>
              )}

              <div className="hp-video__bar">{renderControls(false)}</div>
            </div>
          </div>
        </div>

        {/* Mobile / tablet controls (below the video) */}
        <div className="hp-showreel__mobile-controls">
          {renderControls(true)}
        </div>

        {/* Info */}
        <div className="hp-showreel__info">
          <div className="hp-showreel__info-main">
            <div className="hp-showreel__title-row">
              <h2 className="hp-showreel__title">{currentVideo.title}</h2>
              <span className="hp-showreel__count">
                {currentVideoIndex + 1} / {VIDEOS.length}
              </span>
            </div>

            <span className="hp-showreel__subtitle">
              {currentVideo.subtitle}
            </span>
          </div>

          <p className="hp-showreel__desc">{currentVideo.desc}</p>
        </div>
      </div>
    </section>
  );
};

export default Showreel;
