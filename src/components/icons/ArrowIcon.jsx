// components/icons/ArrowIcon.jsx
import React from "react";

const ArrowIcon = ({
  className = "w-4 h-4",
  direction = "right",
  strokeWidth = 2,
}) => {
  const getPath = () => {
    switch (direction) {
      case "left":
        return "M15 19l-7-7 7-7";
      case "up":
        return "M19 15l-7-7-7 7";
      case "down":
        return "M5 9l7 7 7-7";
      case "right":
      default:
        return "M9 5l7 7-7 7";
    }
  };

  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={strokeWidth}
        d={getPath()}
      />
    </svg>
  );
};

export default ArrowIcon;
