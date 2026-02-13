import React from "react";
import "./Divider.css";

const Divider = ({ direction = "h", className = "", ...props }) => {
  const dir = ["v", "vertical"].includes(direction) ? "v" : "h";

  return (
    <div
      className={`as-divider ${className}`}
      data-direction={dir}
      role="separator"
      {...props}
    />
  );
};

export default Divider;
