
const Button = ({
  children,
  href = "#",
  variant = "primary",
  className = "",
  ...props
}) => {
  const styles = {
    primary:
      "bg-secondary text-primary hover:bg-primary hover:text-white active:bg-primary active:text-white focus-visible:bg-primary focus-visible:text-white",

    primaryLight:
      "bg-secondary text-primary hover:bg-white active:bg-white focus-visible:bg-white",

    secondary:
      "bg-white text-primary hover:bg-secondary active:bg-secondary focus-visible:bg-secondary",

    outline:
      "border border-white text-white hover:bg-white hover:text-primary active:bg-white active:text-primary focus-visible:bg-white focus-visible:text-primary",
  };

  return (
    <a
      href={href}
      {...props}
      className={`inline-flex touch-manipulation items-center justify-center gap-2 px-6 py-3 rounded-button text-sm font-semibold transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
};

export default Button;

