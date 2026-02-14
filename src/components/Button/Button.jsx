/* import needed files */
import React from "react";
import "./Button.css";

/* intiliaze Button component with iys props */
const Button = ({
  buttonLabel,
  leftIconLink,
  rightIconLink,
  variant = "primary", // default to 'primary' if no variant is chosen
}) => {
  // define list of classes here
  const styleOptions = {
    primary: "as-primary-button",
    secondary: "as-secondary-button",
    tertiary: "as-tertiary-button",
  };

  // select the class based on the 'variant' prop
  // If the variant doesn't exist, fallback to primary
  const selectedClass = styleOptions[variant] || styleOptions.primary;

  return (
    <button className={selectedClass}>
      {/* only render the left icon if leftIconLink exists */}
      {leftIconLink && <i className="as-button-icon">{leftIconLink}</i>}

      {/* only render the label icon if buttonLabel exists */}
      {buttonLabel && <span className="as-button-label">{buttonLabel}</span>}

      {/* only render the right icon if rightIconLink exists */}
      {rightIconLink && <i className="as-button-icon">{rightIconLink}</i>}
    </button>
  );
};

export default Button;
