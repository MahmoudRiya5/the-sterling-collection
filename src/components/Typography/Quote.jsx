/* import needed files */
import React from "react";
import "../../styles/TypographySystem.css";

const Quote = ({ level = 1, children }) => {
  return <q className={`quote-${level}`}>{children}</q>;
};

export default Quote;
