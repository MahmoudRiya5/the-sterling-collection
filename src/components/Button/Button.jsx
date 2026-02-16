/* import needed files */
import React from "react";
import "./Button.css";
import "./Button.css";
import ButtonLabel from "../Typography/ButtonLabel.jsx";

/* intiliaze Button component with its props */
const Button = ({
  buttonLabel,
  leftIconLink,
  rightIconLink,
  variant = "primary",
  link = "#", // New: The URL the button goes to
  target = "_self", // New: Default to opening in the same tab
}) => {
  const styleOptions = {
    primary: "as-primary-button",
    secondary: "as-secondary-button",
    tertiary: "as-tertiary-button",
  };

  const selectedClass = styleOptions[variant] || styleOptions.primary;

  return (
    <button className={selectedClass}>
      <a href={link} target={target}>
        {leftIconLink && <i className="as-button-icon">{leftIconLink}</i>}

        {buttonLabel && (
          <span className="as-button-label">
            <ButtonLabel>{buttonLabel}</ButtonLabel>
          </span>
        )}

        {rightIconLink && <i className="as-button-icon">{rightIconLink}</i>}
      </a>
    </button>
  );
};

export default Button;
