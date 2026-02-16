/* import needed files */
import React from "react";
import "../../styles/TypographySystem.css";

const Tiny = ({ level = 1, children }) => {
  return <small className={`tiny-${level}`}>{children}</small>;
};

export default Tiny;
