const GlassCard = ({
  icon,
  title,
  description,
  className = "",
  iconClassName = "mb-4 text-secondary",
  titleClassName = "text-base font-semibold text-white",
  descriptionClassName = "mt-2 text-sm leading-relaxed text-gray-300",
}) => {
  return (
    <div
      className={`h-full rounded-xl border border-white/15 p-5 ${className}`.trim()}
    >
      <div className={iconClassName}>{icon}</div>

      <h3 className={titleClassName}>{title}</h3>

      <p className={descriptionClassName}>{description}</p>
    </div>
  );
};

export default GlassCard;
