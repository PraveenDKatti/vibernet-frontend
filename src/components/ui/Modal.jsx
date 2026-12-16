import { useEffect } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children, onClick }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && onClick) {
        onClick();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClick]);

  return createPortal(
    <div
      onClick={onClick}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-xs transition-opacity duration-300"
    >
      <div onClick={(e) => e.stopPropagation()} className="relative z-50">
        {children}
      </div>
    </div>,
    document.body
  );
}
