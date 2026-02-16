/* import needed files */
import React from "react";
import "../../styles/TypographySystem.css";

const Heading = ({ level = 1, children }) => {
  const Tag = `h${level}`;
  return <Tag className={`heading-${level}`}>{children}</Tag>;
};

export default Heading;
