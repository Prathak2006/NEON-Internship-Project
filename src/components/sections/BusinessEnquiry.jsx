import { useState } from "react";
import { TextField } from "@mui/material";

import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import BackgroundOverlay from "../common/BackgroundOverlay";
import OptionToggleGroup from "../common/OptionToggleGroup";
import { getUnderlineFieldStyles } from "../common/muiStyles";

import { Reveal } from "../common/MotionPrimitives";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";

const fieldStyle = getUnderlineFieldStyles();

const enquiryForms = [
  {
    id: "quote",
    button: "Request a Business Quote",
    title: "Request a Business Quote",
    submitText: "Request Quote",
    toggle: {
      name: "tradeType",
      label: "Enquiry Type",
      options: ["Export", "Import"],
    },
    fields: [
      [
        { name: "product", label: "Product or Commodity" },
        { name: "quantity", label: "Required Quantity" },
      ],
      [
        { name: "originCountry", label: "Origin Country" },
        { name: "destinationCountry", label: "Destination Country" },
      ],
    ],
  },
  {
    id: "partnership",
    button: "Become a Business Partner",
    title: "Business Partnership",
    submitText: "Submit Partnership Enquiry",
    toggle: {
      name: "partnershipType",
      label: "Partnership Type",
      options: ["Buyer", "Supplier", "Other"],
    },
    fields: [
      [
        { name: "country", label: "Country" },
        { name: "industry", label: "Business Industry" },
      ],
      [
        {
          name: "businessDetails",
          label: "Tell Us About Your Business",
          multiline: true,
          rows: 3,
        },
      ],
    ],
  },
  {
    id: "general",
    button: "Submit General Enquiry",
    title: "General Enquiry",
    submitText: "Send Enquiry",
    toggle: {
      name: "enquiryType",
      label: "Enquiry Type",
      options: ["Import", "Export", "Other"],
    },
    fields: [
      [{ name: "subject", label: "Subject" }],
      [
        {
          name: "message",
          label: "Your Message",
          multiline: true,
          rows: 3,
        },
      ],
    ],
  },
];

const contactFields = [
  [
    { name: "fullName", label: "Full Name" },
    { name: "companyName", label: "Company Name" },
  ],
  [
    {
      name: "email",
      label: "Business Email",
      type: "email",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      slotProps: {
        htmlInput: {
          pattern: "\\+?[0-9]{7,15}",
          maxLength: 16,
          title: "Enter 7 to 15 digits with an optional + sign.",
        },
      },
    },
  ],
];


const FormFields = ({ fields }) => {
  return fields.map((row) => {
    const inputs = row.map((field) => (
      <TextField
        key={field.name}
        required
        fullWidth
        variant="standard"
        sx={fieldStyle}
        slotProps={{
          htmlInput: {
            pattern: ".*\\S.*",
          },
        }}
        {...field}
      />
    ));

    return row.length > 1 ? (
      <div
        key={row[0].name}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {inputs}
      </div>
    ) : (
      inputs[0]
    );
  });
};


const ToggleField = ({ name, label, options }) => {
  const [value, setValue] = useState(options[0]);

  return (
    <>
      <OptionToggleGroup
        label={label}
        options={options}
        value={value}
        onChange={setValue}
      />

      <input type="hidden" name={name} value={value} />
    </>
  );
};


const EnquiryForm = ({
  item,
  isActive,
  submitted,
  setSubmitted,
  onSubmit,
}) => {
  return (
    <form
      onSubmit={(event) => onSubmit(event, item.id)}
      onChange={() => setSubmitted(false)}
      onClick={() => setSubmitted(false)}
      aria-hidden={!isActive}
      inert={!isActive}
      className={`col-start-1 row-start-1 flex min-w-0 flex-col gap-5 transition-opacity duration-300 ${
        isActive
          ? "visible opacity-100"
          : "invisible pointer-events-none opacity-0"
      }`}
    >
      <h3 className="text-xl font-bold text-primary">
        {item.title}
      </h3>

      {/* Enquiry Type */}
      <ToggleField {...item.toggle} />

      {/* Contact Details */}
      <FormFields fields={contactFields} />

      {/* Enquiry Fields */}
      <FormFields fields={item.fields} />

      {/* Transportation Mode */}
      {item.id === "quote" && (
        <ToggleField
          name="transportMode"
          label="Transportation Mode"
          options={["Sea", "Air", "Land"]}
        />
      )}

      {/* Submit Button */}
      <div className="mt-auto pt-2">
        <button
          type="submit"
          className="flex min-h-[46px] w-full items-center justify-center gap-3 rounded-md bg-secondary px-4 py-3 text-sm font-semibold text-primary transition-all duration-300 hover:bg-primary hover:text-white"
        >
          {item.submitText}

          <SendOutlinedIcon
            fontSize="small"
            className="shrink-0"
          />
        </button>
      </div>

      {/* Success Message */}
      {submitted && isActive && (
        <p
          role="status"
          className="text-center text-sm font-medium text-green-700"
        >
          Your enquiry has been validated successfully!
        </p>
      )}
    </form>
  );
};

// Main Business Enquiry Component
const BusinessEnquiry = () => {
  const [activeForm, setActiveForm] = useState("quote");
  const [submitted, setSubmitted] = useState(false);

  // Change active form
  const handleFormChange = (formId) => {
    setActiveForm(formId);
    setSubmitted(false);

    if (window.innerWidth < 1024) {
      document
        .getElementById("business-enquiry-form")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
    }
  };

  // Handle form submission
  const handleSubmit = (event, formType) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    console.log("Business Enquiry:", {
      formType,
      ...Object.fromEntries(formData),
    });

    setSubmitted(true);
  };

  return (
    <SectionWrapper
      id="contact"
      className="relative isolate overflow-hidden bg-primary"
      background={
        <BackgroundOverlay
          image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&w=2000&q=85"
          overlayClassName="bg-primary/80"
        />
      }
    >
      <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20">

        {/* Left Content */}
        <div>
          <SectionHeading
            wrapperClassName=""
            eyebrow="BUSINESS ENQUIRY"
            title={
              <>
                Ready to Start Your Global
                <span className="text-secondary">
                  {" "}Trade Journey?
                </span>
              </>
            }
            titleClassName="mt-4 max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl"
            description="Tell us what you want to buy, sell or ship. Connect with our team to discuss your international trade requirements and business opportunities."
            descriptionClassName="mt-5 max-w-lg text-sm leading-7 text-gray-300 sm:text-base"
          />

          {/* CTA Buttons */}
          <Reveal
            variant="fade-up"
            distance={16}
            delay={0.32}
            duration={1.05}
            className="mt-8 flex w-full max-w-[340px] flex-col gap-3"
          >
            {enquiryForms.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={activeForm === item.id}
                onClick={() => handleFormChange(item.id)}
                className={`group flex w-full items-center justify-between gap-4 rounded-lg border px-5 py-3.5 text-left text-sm font-semibold transition-all duration-300 ${
                  activeForm === item.id
                    ? "border-secondary bg-secondary text-primary"
                    : "border-white/30 bg-white/10 text-white backdrop-blur-sm hover:border-secondary hover:bg-white/20"
                }`}
              >
                {item.button}

                <ArrowForwardRoundedIcon
                  fontSize="small"
                  className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            ))}
          </Reveal>
        </div>

        {/* Right Dynamic Form */}
        <Reveal
          id="business-enquiry-form"
          variant="slide-left"
          distance={22}
          delay={0.16}
          duration={1.15}
          className="grid min-w-0 w-full scroll-mt-28 rounded-xl bg-white p-5 shadow-2xl sm:p-7 lg:p-8"
        >
          {enquiryForms.map((item) => (
            <EnquiryForm
              key={item.id}
              item={item}
              isActive={activeForm === item.id}
              submitted={submitted}
              setSubmitted={setSubmitted}
              onSubmit={handleSubmit}
            />
          ))}
        </Reveal>

      </div>
    </SectionWrapper>
  );
};

export default BusinessEnquiry;