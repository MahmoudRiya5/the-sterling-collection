/* import needed files */
import React from "react";
import "../../styles/TypographySystem.css";

const Disable = ({ level = 1, children }) => {
  return <s className={`disable-${level}`}>{children}</s>;
};

export default Disable;
