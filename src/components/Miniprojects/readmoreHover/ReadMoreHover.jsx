import { useRef } from "react";
import "./ReadMoreHover.scss";
import vite from "../../../assets/HoverMe.jpg";

export default function ReadMoreHover() {
  const buttonRef = useRef(null);

  function moveButton(e) {
    if (!buttonRef.current) return;

    const x = e.clientX;
    const y = e.clientY;

    buttonRef.current.style.transform =
      `translate(${x}px, ${y}px)`;
  }

  function showButton() {
    if (!buttonRef.current) return;

    buttonRef.current.style.opacity = "1";
  }

  function hideButton() {
    if (!buttonRef.current) return;

    buttonRef.current.style.opacity = "0";
  }

  return (
    <div
      className="hover-container"
      onMouseMove={moveButton}
      onMouseEnter={showButton}
      onMouseLeave={hideButton}
    >
      <img src={vite} alt="Vite" />

      <div
        ref={buttonRef}
        className="follow-btn"
      >
        View More
      </div>
    </div>
  );
}