import { useState, useRef, useCallback } from "react";
import { Project } from "../data/projects.data";
import { FONTS } from "@/shared/constants/theme";

interface CircularGalleryProps {
  projects: Project[];
}

export function CircularGallery({ projects }: CircularGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [dragging, setDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [dragDelta, setDragDelta] = useState(0);
  const dragThreshold = 60;
  const containerRef = useRef<HTMLDivElement>(null);

  const total = projects.length;

  const prev = useCallback(() => {
    setActiveIndex((i) => (i - 1 + total) % total);
  }, [total]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i + 1) % total);
  }, [total]);

  const getPosition = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const onDragStart = (clientX: number) => {
    setDragging(true);
    setDragStartX(clientX);
    setDragDelta(0);
  };
  const onDragMove = (clientX: number) => {
    if (!dragging) return;
    setDragDelta(clientX - dragStartX);
  };
  const onDragEnd = () => {
    if (!dragging) return;
    if (dragDelta < -dragThreshold) next();
    else if (dragDelta > dragThreshold) prev();
    setDragging(false);
    setDragDelta(0);
  };

  return (
    <>
      <style>{`
        .circular-gallery-container {
          position: relative;
          width: 100%;
          height: 520px;
          display: flex;
          align-items: center;
          justify-content: center;
          user-select: none;
        }
        .gallery-card {
          position: absolute;
          width: 320px;
          height: 420px;
          border-radius: 24px;
          overflow: hidden;
          cursor: pointer;
        }
        .gallery-dots {
          position: absolute;
          bottom: -40px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          align-items: center;
        }
        @media (max-width: 768px) {
          .circular-gallery-container {
            height: 400px;
          }
          .gallery-card {
            width: 220px !important;
            height: 300px !important;
          }
        }
        @media (max-width: 480px) {
          .circular-gallery-container {
            height: 340px;
          }
          .gallery-card {
            width: 180px !important;
            height: 260px !important;
          }
        }
      `}</style>

      <div
        ref={containerRef}
        className="circular-gallery-container"
        onMouseDown={(e) => onDragStart(e.clientX)}
        onMouseMove={(e) => onDragMove(e.clientX)}
        onMouseUp={onDragEnd}
        onMouseLeave={onDragEnd}
        onTouchStart={(e) => onDragStart(e.touches[0].clientX)}
        onTouchMove={(e) => onDragMove(e.touches[0].clientX)}
        onTouchEnd={onDragEnd}
      >
        {projects.map((project, index) => {
          const pos = getPosition(index);
          const isCenter = pos === 0;
          const isVisible = Math.abs(pos) <= 2;

          if (!isVisible) return null;

          const xOffset =
            pos * 260 + (dragging && isCenter ? dragDelta * 0.3 : 0);
          const scale = isCenter ? 1 : Math.max(0.65, 1 - Math.abs(pos) * 0.18);
          const zIndex = 10 - Math.abs(pos);
          const opacity = isCenter
            ? 1
            : Math.max(0.35, 1 - Math.abs(pos) * 0.35);
          const rotateY = pos * 18;
          const blur = isCenter ? 0 : Math.abs(pos) * 2;

          return (
            <div
              key={project.id}
              className="gallery-card"
              onClick={() => {
                if (Math.abs(dragDelta) > 5) return;
                if (isCenter) setSelectedProject(project);
                else pos < 0 ? prev() : next();
              }}
              style={{
                borderRadius: "24px",
                overflow: "hidden",
                cursor: "pointer",
                transform: `translateX(${xOffset}px) scale(${scale}) rotateY(${rotateY}deg)`,
                transformStyle: "preserve-3d",
                transition: dragging
                  ? "none"
                  : "all 0.5s cubic-bezier(0.34, 1.2, 0.64, 1)",
                zIndex,
                opacity,
                filter: `blur(${blur}px)`,
                boxShadow: isCenter
                  ? `0 30px 80px ${project.color}50, 0 0 0 1px ${project.color}40`
                  : "0 10px 30px rgba(0,0,0,0.5)",
              }}
            >
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  draggable={false}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                    transform: isCenter ? "scale(1.04)" : "scale(1)",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: `linear-gradient(135deg, ${project.color}30, ${project.accent}50)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: "48px",
                      color: `${project.color}60`,
                      textAlign: "center",
                      padding: "20px",
                    }}
                  >
                    {project.title}
                  </span>
                </div>
              )}

              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.05) 100%)",
                }}
              />

              {isCenter && (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(135deg, ${project.color}10, transparent)`,
                  }}
                />
              )}

              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(10px)",
                  border: `1px solid ${project.color}50`,
                  borderRadius: "9999px",
                  padding: "4px 10px",
                }}
              >
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: project.color,
                    display: "inline-block",
                    boxShadow: `0 0 6px ${project.color}`,
                  }}
                />
                <span
                  style={{
                    color: project.color,
                    fontSize: "10px",
                    fontFamily: FONTS.body,
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}
                >
                  {project.category}
                </span>
              </div>

              <div style={{ position: "absolute", top: "16px", right: "16px" }}>
                <span
                  style={{
                    background: "rgba(0,0,0,0.6)",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "9999px",
                    padding: "4px 10px",
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "10px",
                    fontFamily: FONTS.body,
                  }}
                >
                  {project.year}
                </span>
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "20px",
                }}
              >
                <h3
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: "36px",
                    lineHeight: 0.95,
                    color: "#fff",
                    margin: "0 0 10px",
                    letterSpacing: "0.03em",
                  }}
                >
                  {project.title}
                </h3>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        background: "rgba(255,255,255,0.08)",
                        backdropFilter: "blur(6px)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "9999px",
                        padding: "2px 8px",
                        color: "rgba(255,255,255,0.55)",
                        fontSize: "10px",
                        fontFamily: FONTS.body,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {isCenter && (
                  <div
                    style={{
                      marginTop: "12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <div
                      style={{
                        height: "1px",
                        flex: 1,
                        background: `linear-gradient(to right, ${project.color}60, transparent)`,
                      }}
                    />
                    <span
                      style={{
                        color: project.color,
                        fontSize: "10px",
                        fontFamily: FONTS.body,
                        fontWeight: 600,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      Tap to view
                    </span>
                    <div
                      style={{
                        height: "1px",
                        flex: 1,
                        background: `linear-gradient(to left, ${project.color}60, transparent)`,
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}

        <NavArrow direction="left" onClick={prev} />
        <NavArrow direction="right" onClick={next} />

        <div className="gallery-dots">
          {projects.map((_, i) => (
            <div
              key={i}
              onClick={() => setActiveIndex(i)}
              style={{
                width: i === activeIndex ? "24px" : "6px",
                height: "6px",
                borderRadius: "9999px",
                background:
                  i === activeIndex
                    ? projects[activeIndex].color
                    : "rgba(255,255,255,0.2)",
                transition: "all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                cursor: "pointer",
                boxShadow:
                  i === activeIndex
                    ? `0 0 10px ${projects[activeIndex].color}80`
                    : "none",
              }}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </>
  );
}

function NavArrow({
  direction,
  onClick,
}: {
  direction: "left" | "right";
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "absolute",
        [direction]: "0px",
        zIndex: 20,
        width: "48px",
        height: "48px",
        borderRadius: "50%",
        background: hovered
          ? "rgba(255,255,255,0.12)"
          : "rgba(255,255,255,0.06)",
        backdropFilter: "blur(12px)",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.1)"}`,
        color: "#fff",
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.2s ease",
        transform: hovered ? "scale(1.1)" : "scale(1)",
      }}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <path
          d={direction === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"}
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "rgba(0,0,0,0.88)",
        backdropFilter: "blur(20px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#0f0f0f",
          border: `1px solid ${project.color}35`,
          borderRadius: "24px",
          maxWidth: "960px",
          width: "100%",
          maxHeight: "90vh",
          overflow: "hidden",
          boxShadow: `0 40px 120px rgba(0,0,0,0.9), 0 0 60px ${project.color}15`,
          animation: "modalIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
        }}
        className="modal-grid"
      >
        {/* LEFT — full image */}
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "24px 0 0 24px",
            minHeight: "560px",
          }}
          className="modal-image-panel"
        >
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                background: "#080808",
              }}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                background: `linear-gradient(135deg, ${project.color}30, ${project.accent}40)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.display,
                  fontSize: "64px",
                  color: `${project.color}50`,
                  textAlign: "center",
                  padding: "24px",
                }}
              >
                {project.title}
              </span>
            </div>
          )}
          {/* subtle side gradient to blend into right panel */}
          <div
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "60px",
              height: "100%",
              background: "linear-gradient(to right, transparent, #0f0f0f)",
            }}
          />
        </div>

        {/* RIGHT — detail panel */}
        <div
          style={{
            overflowY: "auto",
            padding: "36px 32px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            position: "relative",
          }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "16px",
              right: "16px",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#fff",
              fontSize: "15px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
              flexShrink: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.14)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.06)";
            }}
          >
            ✕
          </button>

          {/* Category + year */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
              paddingRight: "40px",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: `${project.color}15`,
                border: `1px solid ${project.color}40`,
                borderRadius: "9999px",
                padding: "4px 12px",
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: project.color,
                  display: "inline-block",
                  boxShadow: `0 0 6px ${project.color}`,
                }}
              />
              <span
                style={{
                  color: project.color,
                  fontSize: "11px",
                  fontFamily: FONTS.body,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {project.category}
              </span>
            </div>
            <span
              style={{
                color: "rgba(255,255,255,0.3)",
                fontSize: "13px",
                fontFamily: FONTS.body,
              }}
            >
              {project.year}
            </span>
          </div>

          {/* Title */}
          <h2
            style={{
              fontFamily: FONTS.display,
              fontSize: "clamp(32px, 3.5vw, 52px)",
              lineHeight: 0.95,
              color: "#fff",
              margin: 0,
              letterSpacing: "0.02em",
            }}
          >
            {project.title}
          </h2>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: `linear-gradient(to right, ${project.color}40, transparent)`,
            }}
          />

          {/* Description */}
          <p
            style={{
              fontFamily: FONTS.body,
              fontSize: "14px",
              color: "rgba(255,255,255,0.55)",
              lineHeight: 1.85,
              margin: 0,
            }}
          >
            {project.description ??
              "Sebuah karya desain yang menggabungkan estetika visual yang kuat dengan komunikasi pesan yang efektif dan berkesan."}
          </p>

          {/* Tags */}
          <div>
            <span
              style={{
                fontFamily: FONTS.body,
                fontSize: "10px",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase" as const,
                color: "rgba(255,255,255,0.25)",
                display: "block",
                marginBottom: "10px",
              }}
            >
              Tags
            </span>
            <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: `${project.color}12`,
                    border: `1px solid ${project.color}35`,
                    borderRadius: "9999px",
                    padding: "5px 12px",
                    color: project.color,
                    fontSize: "11px",
                    fontFamily: FONTS.body,
                    fontWeight: 500,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          {project.tools && (
            <div>
              <span
                style={{
                  fontFamily: FONTS.body,
                  fontSize: "10px",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase" as const,
                  color: "rgba(255,255,255,0.25)",
                  display: "block",
                  marginBottom: "10px",
                }}
              >
                Software Used
              </span>
              <div style={{ display: "flex", gap: "7px", flexWrap: "wrap" }}>
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                      borderRadius: "9999px",
                      padding: "5px 12px",
                      color: "rgba(255,255,255,0.6)",
                      fontSize: "11px",
                      fontFamily: FONTS.body,
                    }}
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Spacer + close btn */}
          <div style={{ flex: 1 }} />
          <button
            onClick={onClose}
            style={{
              width: "100%",
              marginTop: "auto",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              color: "rgba(255,255,255,0.4)",
              fontFamily: FONTS.body,
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "13px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.08)";
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.04)";
              e.currentTarget.style.color = "rgba(255,255,255,0.4)";
            }}
          >
            Close
          </button>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity: 0; transform: scale(0.93) translateY(16px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        @media (max-width: 640px) {
          .modal-grid {
            grid-template-columns: 1fr !important;
            max-height: 90vh;
            overflow-y: auto;
          }
          .modal-image-panel {
            min-height: 220px !important;
            border-radius: 24px 24px 0 0 !important;
            max-height: 260px;
          }
        }
        @media (min-width: 641px) and (max-width: 1024px) {
          .modal-grid {
            grid-template-columns: 1fr 1fr !important;
            max-width: 720px !important;
          }
          .modal-image-panel {
            min-height: 400px !important;
          }
        }
      `}</style>
    </div>
  );
}

export function ProjectCard(_: { project: Project; index: number }) {
  return null;
}
