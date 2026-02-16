/* import needed files */
import React from "react";
import "../../styles/TypographySystem.css";

const LinkLabel = ({ level = 1, children }) => {
  return <p className={`body-${level}`}>{children}</p>;
};

export default LinkLabel;
