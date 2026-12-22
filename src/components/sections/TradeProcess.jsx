
import { useState, useEffect } from "react";

import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import {
  MarkEmailReadOutlined,
  Inventory2Outlined,
  HandshakeOutlined,
  RequestQuoteOutlined,
  DescriptionOutlined,
  LocalShippingOutlined,
} from "@mui/icons-material";

const processSteps = [
  {
    number: "01",
    title: "Submit Business Enquiry",
    description:
      "Reach out to us with your business enquiry and international trade requirements.",
    icon: MarkEmailReadOutlined,
  },
  {
    number: "02",
    title: "Share Product Requirements",
    description:
      "Share product specifications, quantity and other relevant requirements with our team.",
    icon: Inventory2Outlined,
  },
  {
    number: "03",
    title: "Supplier / Buyer Coordination",
    description:
      "We coordinate with relevant suppliers or buyers based on your business requirements.",
    icon: HandshakeOutlined,
  },
  {
    number: "04",
    title: "Quotation & Confirmation",
    description:
      "Review the proposed quotation, discuss terms and confirm the requirements.",
    icon: RequestQuoteOutlined,
  },
  {
    number: "05",
    title: "Documentation & Shipment",
    description:
      "Coordinate trade documentation and shipment-related arrangements.",
    icon: DescriptionOutlined,
  },
  {
    number: "06",
    title: "Delivery & Business Follow-up",
    description:
      "Coordinate final delivery and follow up on your business requirements.",
    icon: LocalShippingOutlined,
  },
];

const TradeProcess = () => {
  const [activeStep, setActiveStep] = useState(0);

useEffect(() => {
  const steps = document.querySelectorAll(".trade-timeline-step");
  const section = document.getElementById("trade-process");

 
  const stepObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveStep(Number(entry.target.dataset.index));
        }
      });
    },
    {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    }
  );

  steps.forEach((step) => stepObserver.observe(step));

  const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

  let sectionObserver;

  if (isDesktop && section) {
    sectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setActiveStep(0);
        }
      },
      {
        threshold: 0,
      }
    );

    sectionObserver.observe(section);
  }

  return () => {
    stepObserver.disconnect();
    sectionObserver?.disconnect();
  };
}, []);

  const handleStepClick = (index) => {
    setActiveStep(index);
  };

  return (
    <SectionWrapper id="trade-process" className="overflow-hidden bg-slate-50">

        <div className="mx-auto mb-14 max-w-3xl text-center lg:mb-16">
          <SectionHeading
            eyebrow="OUR WORKING PROCESS"
            title="How NEON Global Trade Works"
            description="A simple and coordinated process designed to make your international trade journey smoother."
            centered={true}
          />
        </div>

        {/* Timeline Wrapper */}
        <div className="relative">

   
          <div className="relative mx-auto max-w-4xl lg:hidden">

            <div className="absolute bottom-8 left-[27px] top-8 w-[2px] bg-gray-200 sm:left-[35px]" />

            <div
              className="absolute left-[27px] top-8 w-[2px] bg-secondary transition-all duration-[1200ms] ease-in-out sm:left-[35px]"
              style={{
                height: "calc(100% - 4rem)",
                transform: `scaleY(${activeStep / (processSteps.length - 1)})`,
                transformOrigin: "top",
              }}
            />

            <div className="space-y-7 sm:space-y-9">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === index;
                const isCompleted = index < activeStep;

                return (
                  <div
                    key={step.number}
                    data-index={index}
                    className="trade-timeline-step group relative flex items-start gap-5 sm:gap-7"
                  >

                    {/* Icon */}
                    <div
                      className={`relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border-2 transition-all duration-[900ms] ease-in-out sm:h-[72px] sm:w-[72px] sm:rounded-2xl ${
                        isActive
                          ? "scale-105 border-cyan-border bg-secondary text-primary shadow-lg shadow-secondary/20"
                          : isCompleted
                            ? "border-secondary/30 bg-cyan-tint text-secondary"
                            : "border-white bg-cyan-soft text-secondary"
                      }`}
                    >
                      <Icon sx={{ fontSize: 28 }} />

                      <span
                        className={`absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white ${
                          isActive || isCompleted
                            ? "bg-primary"
                            : "bg-gray-400"
                        }`}
                      >
                        {step.number}
                      </span>
                    </div>

                    {/* Content */}
                    <Reveal variant="fade-up" distance={14} duration={1.0} className="min-w-0 flex-1">
                      <div
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        onClick={() => handleStepClick(index)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleStepClick(index);
                          }
                        }}
                        className={`min-w-0 flex-1 touch-manipulation cursor-pointer rounded-xl p-3 transition-all duration-[900ms] ease-in-out sm:p-5 ${
                          isActive
                            ? "-translate-y-1 bg-cyan-soft/80 shadow-sm"
                            : "bg-transparent hover:bg-white/60 active:bg-white/60"
                        }`}
                      >
                        <span
                          className={`text-[10px] font-bold tracking-[0.18em] transition-colors duration-700 sm:text-xs ${
                            isActive ? "text-secondary" : "text-gray-400"
                          }`}
                        >
                          STEP {step.number}
                        </span>

                        <h3 className="mt-1 text-base font-bold leading-snug text-primary sm:text-lg">
                          {step.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                          {step.description}
                        </p>

                        {/* Bottom Accent */}
                        <div
                          className={`mt-4 h-1 rounded-full bg-secondary transition-all duration-[900ms] ease-in-out ${
                            isActive ? "w-16" : "w-0"
                          }`}
                        />
                      </div>
                    </Reveal>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Destktop Timeline */}
          <div className="relative hidden lg:block">

            
            <div className="absolute left-[8.33%] right-[8.33%] top-[34px] h-[2px] bg-gray-200" />
     
            <div
              className="absolute left-[8.33%] top-[34px] h-[2px] bg-secondary transition-all duration-[1200ms] ease-in-out"
              style={{
                width: `${(activeStep / (processSteps.length - 1)) * 83.33}%`,
              }}
            />

            <StaggerContainer stagger={0.16} className="grid grid-cols-6 gap-5">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === index;
                const isCompleted = index < activeStep;

                return (
                  <StaggerItem
                    key={step.number}
                    variant="fade-up"
                    distance={16}
                    duration={1.05}
                    className="h-full"
                  >
                    <div
                      data-index={index}
                      className="trade-timeline-step group relative h-full"
                    >
                      <div
                        role="button"
                        tabIndex={0}
                        aria-pressed={isActive}
                        onClick={() => handleStepClick(index)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleStepClick(index);
                          }
                        }}
                        className={`relative z-10 flex h-full touch-manipulation cursor-pointer flex-col items-center rounded-2xl p-3 text-center transition-all duration-[900ms] ease-in-out ${
                          isActive
                            ? "-translate-y-1 bg-cyan-soft/80 shadow-sm"
                            : "bg-transparent hover:-translate-y-1 active:-translate-y-1"
                        }`}
                      >

                        {/* Icon */}
                        <div
                          className={`relative flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-full border-2 transition-all duration-[900ms] ease-in-out ${
                            isActive
                              ? "scale-105 border-cyan-border bg-secondary text-primary shadow-lg shadow-secondary/20"
                              : isCompleted
                                ? "border-secondary/30 bg-cyan-tint text-secondary"
                                : "border-white bg-cyan-soft text-secondary group-hover:bg-secondary group-hover:text-primary group-active:bg-secondary group-active:text-primary"
                          }`}
                        >
                          <Icon sx={{ fontSize: 28 }} />
                        </div>

                        <span
                          className={`mt-4 text-xs font-bold tracking-widest transition-colors duration-700 ${
                            isActive || isCompleted
                              ? "text-secondary"
                              : "text-gray-400"
                          }`}
                        >
                          STEP {step.number}
                        </span>

                        <h3 className="mt-3 text-base font-bold leading-snug text-primary transition-colors duration-700 group-hover:text-secondary group-active:text-secondary">
                          {step.title}
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                          {step.description}
                        </p>

                        {/* Bottom Accent */}
                        <div
                          className={`mt-4 h-1 rounded-full bg-secondary transition-all duration-[900ms] ease-in-out ${
                            isActive ? "w-16" : "w-0"
                          }`}
                        />
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>

        </div>
    </SectionWrapper>
  );
};

export default TradeProcess;
