export const THEME_COLORS = {
  primary: "#0B1E36",
  secondary: "#11B8C5",
  white: "#FFFFFF",
  body: "#64748B",
  muted: "#94A3B8",
  textSubtle: "#475569",
  border: "#E2E8F0",
  surfaceSubtle: "#F1F5F9",
};

export const getUnderlineFieldStyles = ({
  fontSize = "14px",
  inputPadding,
  hoverBorderColor = THEME_COLORS.secondary,
} = {}) => ({
  "& .MuiInputLabel-root": {
    color: THEME_COLORS.body,
    fontSize,
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: THEME_COLORS.secondary,
  },
  "& .MuiInputBase-root": {
    fontSize,
    color: THEME_COLORS.primary,
  },
  ...(inputPadding
    ? {
        "& .MuiInputBase-input": {
          padding: inputPadding,
        },
      }
    : {}),
  "& .MuiInput-underline:before": {
    borderBottomColor: THEME_COLORS.border,
  },
  "& .MuiInput-underline:hover:not(.Mui-disabled):before": {
    borderBottomColor: hoverBorderColor,
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: THEME_COLORS.secondary,
  },
});

export const getToggleButtonStyles = (active) => ({
  flex: 1,
  minWidth: 0,
  padding: "7px 6px",
  fontSize: "11px",
  fontWeight: 600,
  textTransform: "none",
  borderRadius: "6px",
  color: active ? THEME_COLORS.white : THEME_COLORS.textSubtle,
  backgroundColor: active ? THEME_COLORS.primary : THEME_COLORS.surfaceSubtle,
  "&:hover": {
    backgroundColor: active ? THEME_COLORS.primary : THEME_COLORS.border,
  },
  "&:active, &:focus-visible": {
    backgroundColor: active ? THEME_COLORS.primary : THEME_COLORS.border,
  },
  "@media (hover: none)": {
    "&:hover": {
      backgroundColor: active ? THEME_COLORS.primary : THEME_COLORS.surfaceSubtle,
    },
  },
});

export const primaryMuiButtonSx = {
  mt: 0.5,
  py: 1,
  backgroundColor: THEME_COLORS.secondary,
  color: THEME_COLORS.primary,
  fontSize: "12px",
  fontWeight: 700,
  textTransform: "none",
  borderRadius: "7px",
  boxShadow: "none",
  "&:hover": {
    backgroundColor: THEME_COLORS.primary,
    color: THEME_COLORS.white,
    boxShadow: "none",
  },
  "&:active, &:focus-visible": {
    backgroundColor: THEME_COLORS.primary,
    color: THEME_COLORS.white,
    boxShadow: "none",
  },
  "@media (hover: none)": {
    "&:hover": {
      backgroundColor: THEME_COLORS.secondary,
      color: THEME_COLORS.primary,
    },
  },
};
