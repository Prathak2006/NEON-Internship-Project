import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Button as MuiButton, TextField } from "@mui/material";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";

import OptionToggleGroup from "./OptionToggleGroup";
import { EASE_OUT_CORPORATE } from "./motionConfig";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";

import {
  THEME_COLORS,
  getUnderlineFieldStyles,
  primaryMuiButtonSx,
} from "./muiStyles";

const inputStyles = getUnderlineFieldStyles({
  fontSize: "12px",
  inputPadding: "7px 0",
  hoverBorderColor: THEME_COLORS.muted,
});

const INITIAL_FORM_DATA = {
  inquiry: "Export",
  email: "",
  product: "",
  origin: "",
  destination: "",
  transportation: "Sea",
};

const fields = [
  {
    name: "email",
    label: "Business Email",
    type: "email",
    placeholder: "name@company.com",
    htmlInput: {
      maxLength: 254,
    },
  },
  {
    name: "product",
    label: "Product or Commodity",
    htmlInput: {
      minLength: 2,
      maxLength: 100,
      pattern: ".*\\S.*",
    },
  },
  {
    name: "origin",
    label: "Origin Country",
    htmlInput: {
      minLength: 2,
      maxLength: 80,
      pattern: ".*\\S.*",
    },
  },
  {
    name: "destination",
    label: "Destination Country",
    htmlInput: {
      minLength: 2,
      maxLength: 80,
      pattern: ".*\\S.*",
    },
  },
];

const animationProps = {
  variant: "fade-up",
  distance: 10,
  duration: 0.75,
};

const EnquiryForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [submitted, setSubmitted] = useState(false);

  // Update form data
  const updateField = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitted(false);
  };

  // Handle form submission
  const handleSubmit = (event) => {
    event.preventDefault();

    console.log("Enquiry Details:", formData);

    setSubmitted(true);
  };

  return (
    <div className="w-full max-w-[400px] rounded-xl bg-white p-4 shadow-2xl sm:p-5 lg:ml-20">
    
      <div className="mb-3">
        <h2 className="text-lg font-bold text-primary">
          Trade Enquiry
        </h2>

        <p className="mt-1 text-xs text-gray-500">
          Share your trade requirements with us.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <StaggerContainer
          immediate
          stagger={0.07}
          delayChildren={0.12}
          className="flex flex-col gap-2.5"
        >
          {/* Enquiry Type */}
          <StaggerItem {...animationProps}>
            <OptionToggleGroup
              variant="mui"
              label="Enquiry Type"
              options={["Export", "Import"]}
              value={formData.inquiry}
              layoutClassName="grid grid-cols-2 gap-1"
              labelClassName="mb-1.5 text-[11px] font-medium text-gray-600"
              onChange={(value) => updateField("inquiry", value)}
            />
          </StaggerItem>

          {/* Form Fields */}
          {fields.map(({ htmlInput, ...field }) => (
            <StaggerItem key={field.name} {...animationProps}>
              <TextField
                {...field}
                required
                fullWidth
                variant="standard"
                size="small"
                value={formData[field.name]}
                onChange={(event) =>
                  updateField(field.name, event.target.value)
                }
                slotProps={{ htmlInput }}
                sx={inputStyles}
              />
            </StaggerItem>
          ))}

          {/* Transportation Mode */}
          <StaggerItem {...animationProps}>
            <OptionToggleGroup
              variant="mui"
              label="Transportation Mode"
              options={["Sea", "Air", "Land"]}
              value={formData.transportation}
              className="pt-1"
              layoutClassName="grid grid-cols-3 gap-1"
              labelClassName="mb-1.5 text-[11px] font-medium text-gray-700"
              onChange={(value) =>
                updateField("transportation", value)
              }
            />
          </StaggerItem>

          {/* Submit Button */}
          <StaggerItem {...animationProps}>
            <MuiButton
              type="submit"
              fullWidth
              variant="contained"
              endIcon={<ArrowForwardRoundedIcon />}
              sx={primaryMuiButtonSx}
            >
              Request Quote
            </MuiButton>
          </StaggerItem>

          {/* Success Message */}
          <AnimatePresence>
            {submitted && (
              <motion.p
                role="status"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{
                  duration: 0.3,
                  ease: EASE_OUT_CORPORATE,
                }}
                className="text-center text-xs font-medium text-green-700"
              >
                Your enquiry has been submitted successfully!
              </motion.p>
            )}
          </AnimatePresence>
        </StaggerContainer>
      </form>
    </div>
  );
};

export default EnquiryForm;