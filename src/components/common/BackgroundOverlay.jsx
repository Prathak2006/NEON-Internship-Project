const BackgroundOverlay = ({
  image,
  alt = "",
  overlayClassName = "bg-primary/85",
  className = "",
  useImg = false,
  loading = "lazy",
}) => {
  if (useImg) {
    return (
      <div className="absolute inset-0">
        <img
          src={image}
          alt={alt}
          loading={loading}
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 ${overlayClassName}`.trim()} />
      </div>
    );
  }

  return (
    <>
      <div
        className={`absolute inset-0 z-0 bg-cover bg-center ${className}`.trim()}
        style={{ backgroundImage: `url('${image}')` }}
      />
      <div className={`absolute inset-0 z-0 ${overlayClassName}`.trim()} />
    </>
  );
};

export default BackgroundOverlay;
