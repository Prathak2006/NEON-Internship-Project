
import { Reveal } from "./MotionPrimitives";

const SectionHeading = ({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
  wrapperClassName,
  eyebrowClassName,
  titleClassName,
  descriptionClassName,
}) => {
  return (
    <div
      className={
        wrapperClassName ?? `mb-8 ${centered ? "text-center" : "text-left"}`
      }
    >
      <Reveal
        as="span"
        variant="fade-up"
        duration={1.0}
        distance={14}
        className={
          eyebrowClassName ??
          "inline-block text-secondary text-xs font-bold uppercase tracking-[2px]"
        }
      >
        {eyebrow}
      </Reveal>

      <Reveal
        as="h2"
        variant="fade-up"
        delay={0.12}
        duration={1.1}
        distance={18}
        className={
          titleClassName ??
          `text-2xl md:text-3xl lg:text-4xl font-bold mt-2 leading-tight ${
            light ? "text-white" : "text-heading"
          }`
        }
      >
        {title}
      </Reveal>

      {description && (
        <Reveal
          as="p"
          variant="fade-up"
          delay={0.24}
          duration={1.1}
          distance={16}
          className={
            descriptionClassName ??
            `mt-3 text-sm md:text-base max-w-2xl leading-relaxed ${
              centered ? "mx-auto" : ""
            } ${light ? "text-gray-300" : "text-body"}`
          }
        >
          {description}
        </Reveal>
      )}
    </div>
  );
};

export default SectionHeading;
