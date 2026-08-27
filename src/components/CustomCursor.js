import React, {
  useEffect,
  useState
} from "react";

function CustomCursor() {
  const [position, setPosition] =
    useState({
      x: 0,
      y: 0
    });

  const [hovering, setHovering] =
    useState(false);

  useEffect(() => {

    const moveCursor = (e) => {
      setPosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseOver = (e) => {

      if (
        e.target.closest("a") ||
        e.target.closest("button") ||
        e.target.closest(".project-card") ||
        e.target.closest(".skill-item")
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    document.addEventListener(
      "mouseover",
      handleMouseOver
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );

      document.removeEventListener(
        "mouseover",
        handleMouseOver
      );
    };

  }, []);

  return (
    <>

      {/* Outer cursor */}
      <div
        className={`custom-cursor ${
          hovering
            ? "cursor-hover"
            : ""
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      >

        <span className="cursor-arrow">
          ↗
        </span>

      </div>

      {/* Center dot */}
      <div
        className="cursor-dot"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`
        }}
      />

    </>
  );
}

export default CustomCursor;