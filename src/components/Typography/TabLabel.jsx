/* import needed files */
import React from "react";
import "../../styles/TypographySystem.css";

const TabLabel = ({ level = "as-primary-tab", children }) => {
  const styleOptions = {
    primary: "as-primary-tab", //a class from TypographySystem.css
    secondary: "as-secondary-tab", //a class from TypographySystem.css
    tertiary: "as-tertiary-tab", //a class from TypographySystem.css
  };

  const selectedClass = styleOptions[Level] || styleOptions.primary;

  return <button className={selectedClass}>{children}</button>;
};

export default TabLabel;
