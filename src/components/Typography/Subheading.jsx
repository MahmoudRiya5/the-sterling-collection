/* import needed files */
import React from "react";
import "../../styles/TypographySystem.css";

const Subheading = ({ level = 1, children }) => {
  return <strong className={`subheading-${level}`}>{children}</strong>;
};

export default Subheading;
