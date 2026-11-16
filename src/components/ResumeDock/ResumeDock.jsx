import React, { useEffect, useRef, useState } from "react";
import "./ResumeDock.css";

function ResumeDock() {
  const [isOpen, setIsOpen] = useState(false);
  const viewerRef = useRef(null);
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  function handleFullscreen() {
    if (!viewerRef.current) return;

    if (viewerRef.current.requestFullscreen) {
      viewerRef.current.requestFullscreen();
    }
  }

  return (
    <>
      <aside className="resume-dock">
        <p className="resume-dock__title">Resume</p>
        <div className="resume-dock__actions">
          <button onClick={() => setIsOpen(true)} type="button">
            Preview
          </button>
          <a href={resumeUrl} target="_blank" rel="noreferrer">
            Open
          </a>
          <a href={resumeUrl} download="Roei-Baram-Resume.pdf">
            Download
          </a>
        </div>
      </aside>

      {isOpen ? (
        <div className="resume-modal" role="dialog" aria-modal="true" aria-labelledby="resume-modal-title">
          <div className="resume-modal__panel" ref={viewerRef}>
            <div className="resume-modal__bar">
              <p id="resume-modal-title">Resume Viewer</p>
              <div>
                <button type="button" onClick={handleFullscreen}>
                  Fullscreen
                </button>
                <a href={resumeUrl} target="_blank" rel="noreferrer">
                  Open
                </a>
                <a href={resumeUrl} download="Roei-Baram-Resume.pdf">
                  Download
                </a>
                <button type="button" onClick={() => setIsOpen(false)}>
                  Close
                </button>
              </div>
            </div>
            <iframe title="Roei Baram Resume" src={resumeUrl} className="resume-modal__frame" />
          </div>
          <button className="resume-modal__backdrop" onClick={() => setIsOpen(false)} aria-label="Close resume modal" />
        </div>
      ) : null}
    </>
  );
}

export default ResumeDock;
