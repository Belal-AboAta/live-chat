import "./GlitchText.css";

const GlitchText = ({
  children,
  speed = 1,
  enableShadows = true,
  enableOnHover = true,
  className = "",
}) => {
  const inlineStyles = {
    "--after-duration": `${speed * 3}s`,
    "--before-duration": `${speed * 2}s`,
    "--after-shadow": enableShadows ? "-5px 0 red" : "none",
    "--before-shadow": enableShadows ? "5px 0 cyan" : "none",
  };

  const hoverClass = enableOnHover ? "enable-on-hover" : "";

  return (
    <div className="w-4/5 h-full flex items-center justify-center">
      <div
        className={`glitch ${hoverClass} ${className}`}
        style={inlineStyles}
        data-text={children}
      >
        {children}
      </div>
    </div>
  );
};

export default GlitchText;
