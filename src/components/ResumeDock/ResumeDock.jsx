import React, { useEffect, useRef, useState } from "react";
import "./ResumeDock.css";

function ResumeDock() {
  const [isOpen, setIsOpen] = useState(false);
  const viewerRef = useRef(null);
  const previewButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !viewerRef.current) return;

      const focusableElements = viewerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        return;
      }

      const focusIsOutsideViewer = !viewerRef.current.contains(document.activeElement);

      if (event.shiftKey && (document.activeElement === firstElement || focusIsOutsideViewer)) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && (document.activeElement === lastElement || focusIsOutsideViewer)) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    closeButtonRef.current?.focus();
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previewButtonRef.current?.focus();
    };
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
          <button ref={previewButtonRef} onClick={() => setIsOpen(true)} type="button">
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
                <button ref={closeButtonRef} type="button" onClick={() => setIsOpen(false)}>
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
