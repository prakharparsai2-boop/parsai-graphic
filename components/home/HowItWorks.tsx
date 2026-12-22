import React from "react";
import {
  UploadCloud,
  Wand2,
  FileVideo,
  Scissors,
  CheckCircle2,
  Youtube,
  Instagram,
  Music,
  Image as ImageIcon,
  Link as LinkIcon,
  Send,
} from "lucide-react";
import PausableAnimation from "../PausableAnimation";
import "./HowItWorks.css";

const HowItWorks: React.FC = () => {
  return (
    <section className="hp-process">
      <div className="hp-wrap">
        <div className="hp-ruler">
          <span className="hp-flag">The Process</span>
        </div>

        <div className="hp-process__head">
          <h2 className="hp-heading">How It Works</h2>
          <p className="hp-process__intro">
            Streamlined workflow designed for speed and quality. From raw
            footage to viral content in four simple steps.
          </p>
        </div>

        <ol className="hp-steps">
          <li className="hp-step">
            <PausableAnimation className="hp-step__body">
              <span className="hp-step__num">01</span>
              <div className="hp-step__visual">
                <div className="hpv-ingest-hub">
                  {/* ... content ... */}
                  <div className="hpv-hub-center">
                    <UploadCloud className="hpv-hub-icon" />
                    <div className="hpv-hub-pulse"></div>
                  </div>

                  {/* Orbiting Sources */}
                  <div className="hpv-source-node hpv-node-1">
                    <div className="hpv-node-icon">
                      <LinkIcon size={14} />
                    </div>
                    <div className="hpv-node-label">Link</div>
                    <div className="hpv-particle hpv-p-1"></div>
                  </div>
                  <div className="hpv-source-node hpv-node-2">
                    <div className="hpv-node-icon">GD</div>
                    <div className="hpv-node-label">Drive</div>
                    <div className="hpv-particle hpv-p-2"></div>
                  </div>
                  <div className="hpv-source-node hpv-node-3">
                    <div className="hpv-node-icon">DB</div>
                    <div className="hpv-node-label">Dropbox</div>
                    <div className="hpv-particle hpv-p-3"></div>
                  </div>

                  {/* Connecting Lines */}
                  <svg className="hpv-hub-lines">
                    <line
                      x1="50%"
                      y1="50%"
                      x2="20%"
                      y2="20%"
                      className="hpv-line-path"
                    />
                    <line
                      x1="50%"
                      y1="50%"
                      x2="80%"
                      y2="25%"
                      className="hpv-line-path"
                    />
                    <line
                      x1="50%"
                      y1="50%"
                      x2="50%"
                      y2="85%"
                      className="hpv-line-path"
                    />
                  </svg>
                </div>
              </div>
              <div className="hp-step__content">
                <h3 className="hp-step__title">Drop Your Footage</h3>
                <p className="hp-step__text">
                  Upload your raw clips via WeTransfer, Google Drive, or
                  Dropbox. Just send the link, and we're ready to roll.
                </p>
              </div>
            </PausableAnimation>
          </li>
          <li className="hp-step">
            <PausableAnimation className="hp-step__body">
              <span className="hp-step__num">02</span>
              <div className="hp-step__visual">
                <div className="hpv-timeline-ui">
                  <div className="hpv-timeline-header">
                    <div className="hpv-time-code">00:00:12:04</div>
                    <div className="hpv-tool-icons">
                      <Scissors size={12} />
                      <Wand2 size={12} />
                    </div>
                  </div>
                  <div className="hpv-track-container">
                    {/* Video Track */}
                    <div className="hpv-track hpv-track-video">
                      <div className="hpv-track-label">
                        <ImageIcon size={10} />
                      </div>
                      <div className="hpv-clip hpv-clip-v1"></div>
                      <div className="hpv-clip hpv-clip-v2"></div>
                    </div>
                    {/* Audio Track */}
                    <div className="hpv-track hpv-track-audio">
                      <div className="hpv-track-label">
                        <Music size={10} />
                      </div>
                      <div className="hpv-clip hpv-clip-a1"></div>
                      <div className="hpv-waveform"></div>
                    </div>
                    {/* Effects Track */}
                    <div className="hpv-track hpv-track-fx">
                      <div className="hpv-track-label">FX</div>
                      <div className="hpv-clip hpv-clip-fx1"></div>
                    </div>

                    {/* Playhead */}
                    <div className="hpv-playhead">
                      <div className="hpv-playhead-line"></div>
                      <div className="hpv-playhead-head"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="hp-step__content">
                <h3 className="hp-step__title">We Do Our Magic</h3>
                <p className="hp-step__text">
                  We cut, trim, color-grade, and add engaging transitions and
                  sound effects to create a polished narrative.
                </p>
              </div>
            </PausableAnimation>
          </li>
          <li className="hp-step">
            <PausableAnimation className="hp-step__body">
              <span className="hp-step__num">03</span>
              <div className="hp-step__visual">
                <div className="hpv-feedback-ui">
                  <div className="hpv-chat-interface">
                    <div className="hpv-chat-header">
                      <div className="hpv-chat-header-dots">
                        <span className="hpv-dot hpv-dot-red"></span>
                        <span className="hpv-dot hpv-dot-yellow"></span>
                        <span className="hpv-dot hpv-dot-green"></span>
                      </div>
                      <span className="hpv-chat-header-title">
                        Project Chat
                      </span>
                    </div>
                    <div className="hpv-chat-messages">
                      {/* Message 1: Client Request */}
                      <div className="hpv-chat-row hpv-left hpv-msg-1">
                        <div className="hpv-chat-avatar hpv-client-avatar">
                          C
                        </div>
                        <div className="hpv-chat-bubble">
                          Make the intro faster?
                        </div>
                      </div>

                      {/* Message 2: Editor Response */}
                      <div className="hpv-chat-row hpv-right hpv-msg-2">
                        <div className="hpv-chat-bubble hpv-primary">
                          On it! Check v2 ⚡️
                        </div>
                        <div className="hpv-chat-avatar hpv-editor-avatar">
                          Me
                        </div>
                      </div>

                      {/* Message 3: Client Approval */}
                      <div className="hpv-chat-row hpv-left hpv-msg-3">
                        <div className="hpv-chat-avatar hpv-client-avatar">
                          C
                        </div>
                        <div className="hpv-chat-bubble hpv-success">
                          I am satisfied! Approved.
                        </div>
                      </div>
                    </div>
                    <div className="hpv-chat-input-area">
                      <div className="hpv-fake-input"></div>
                      <Send size={12} className="hpv-input-icon" />
                    </div>
                  </div>

                  {/* Floating Status Badge */}
                  <div className="hpv-approval-stamp">
                    <CheckCircle2 size={16} className="hpv-stamp-icon" />
                    <span className="hpv-stamp-text">APPROVED</span>
                  </div>
                </div>
              </div>
              <div className="hp-step__content">
                <h3 className="hp-step__title">Feedback? Easy</h3>
                <p className="hp-step__text">
                  Want something changed? We offer smooth revision rounds to
                  make sure everything fits your vision perfectly.
                </p>
              </div>
            </PausableAnimation>
          </li>
          <li className="hp-step">
            <PausableAnimation className="hp-step__body">
              <span className="hp-step__num">04</span>
              <div className="hp-step__visual">
                <div className="hpv-growth-ui">
                  <div className="hpv-chart-container">
                    <div className="hpv-chart-grid"></div>
                    <svg
                      className="hpv-chart-line-svg"
                      viewBox="0 0 100 50"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M0,50 Q20,45 40,25 T100,5"
                        className="hpv-chart-path"
                      />
                      <path
                        d="M0,50 Q20,45 40,25 T100,5 V50 H0 Z"
                        className="hpv-chart-area"
                      />
                    </svg>
                    <div className="hpv-chart-tooltip">
                      <span className="hpv-views-label">1.2M Views</span>
                    </div>
                  </div>

                  <div className="hpv-platform-dock">
                    <div className="hpv-platform-icon hpv-youtube">
                      <Youtube size={16} />
                    </div>
                    <div className="hpv-platform-icon hpv-instagram">
                      <Instagram size={16} />
                    </div>
                    <div className="hpv-platform-icon hpv-tiktok">
                      <svg
                        viewBox="0 0 24 24"
                        width="16"
                        height="16"
                        fill="currentColor"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                      </svg>
                    </div>
                  </div>

                  <div className="hpv-final-file">
                    <FileVideo size={14} />
                    <span>Final_v2.mp4</span>
                  </div>
                </div>
              </div>
              <div className="hp-step__content">
                <h3 className="hp-step__title">Upload &amp; Grow</h3>
                <p className="hp-step__text">
                  We deliver your final video in optimized formats. Ready to
                  upload, engage your audience, and grow your channel.
                </p>
              </div>
            </PausableAnimation>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
