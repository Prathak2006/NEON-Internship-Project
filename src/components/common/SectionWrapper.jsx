import Container from "./Container";

const PADDING_CLASSES = {
  default: "py-16 md:py-20 lg:py-24",
  compact: "py-14 md:py-16 lg:py-20",
  products: "py-20 md:py-24",
  none: "",
};

const SectionWrapper = ({
  id,
  className = "",
  containerClassName = "",
  padding = "default",
  background,
  withContainer = true,
  children,
}) => {
  const paddingClass = PADDING_CLASSES[padding] ?? PADDING_CLASSES.default;

  return (
    <section id={id} className={`${paddingClass} ${className}`.trim()}>
      {background}
      {withContainer ? (
        <Container className={containerClassName}>{children}</Container>
      ) : (
        children
      )}
    </section>
  );
};

export default SectionWrapper;
