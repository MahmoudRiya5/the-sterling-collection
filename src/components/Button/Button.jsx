import React, { forwardRef } from "react";
import PropTypes from "prop-types";
import "./Button.css";

const PrimaryButton = forwardRef(
  (
    {
      icon,
      children,
      className = "",
      type = "button", // Default to 'button' to prevent accidental form submissions
      ...props
    },
    ref,
  ) => {
    // Merge your base class with any custom classes passed in
    const classes = `as-primary-button ${className}`.trim();

    return (
      <button
        ref={ref}
        type={type}
        className={classes}
        {...props} // Spreads onClick, disabled, aria-labels, etc. automatically
      >
        {/* Icon Wrapper: Only renders if an icon is passed */}
        {icon && (
          <span className="as-btn-icon" aria-hidden="true">
            {icon}
          </span>
        )}

        {/* Label Wrapper */}
        <span className="as-btn-label">{children}</span>
      </button>
    );
  },
);

PrimaryButton.displayName = "PrimaryButton";

PrimaryButton.propTypes = {
  icon: PropTypes.node,
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
};

export default PrimaryButton;
