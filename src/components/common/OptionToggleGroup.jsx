import { Button as MuiButton } from "@mui/material";
import { getToggleButtonStyles } from "./muiStyles";

const OptionToggleGroup = ({
  label,
  name,
  options,
  value,
  onChange,
  variant = "native",
  layoutClassName = "flex gap-1.5",
  labelClassName = "mb-2.5 block text-sm font-medium text-primary",
  className = "",
}) => {
  return (
    <div className={className}>
      {variant === "mui" ? (
        <p className={labelClassName}>{label}</p>
      ) : (
        <label className={labelClassName}>{label}</label>
      )}

      {name && <input type="hidden" name={name} value={value} />}

      <div className={layoutClassName}>
        {options.map((option) => {
          const active = value === option;

          if (variant === "mui") {
            return (
              <MuiButton
                key={option}
                type="button"
                onClick={() => onChange(option)}
                sx={getToggleButtonStyles(active)}
              >
                {option}
              </MuiButton>
            );
          }

          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option)}
              className={`flex-1 touch-manipulation rounded-md px-2 py-3 text-xs font-semibold transition-all duration-300 ${
                active
                  ? "bg-primary text-white"
                  : "bg-surface-subtle text-primary hover:bg-gray-200 active:bg-gray-200 focus-visible:bg-gray-200"
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default OptionToggleGroup;
