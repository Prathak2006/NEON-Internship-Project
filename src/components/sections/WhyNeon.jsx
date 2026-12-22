import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import CheckCircleOutlineOutlinedIcon from "@mui/icons-material/CheckCircleOutlineOutlined";

const reasons = [
  "Professional Business Approach",
  "Global Trade Connectivity",
  "Quality-focused Operations",
  "Transparent Communication",
  "Customer-oriented Solutions",
  "Reliable Business Coordination",
];

const WhyNeon = () => {
  return (
    <SectionWrapper className="bg-white">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Left Image */}
          <Reveal
            variant="slide-right"
            distance={22}
            duration={1.15}
            className="relative"
          >
            <img
              src="/airCargo.jpg"
              alt="International shipping and logistics"
              className="h-[350px] sm:h-[420px] w-full rounded-2xl object-cover"
              loading="lazy"
            />

            <Reveal
              variant="fade-up"
              distance={14}
              delay={0.32}
              duration={1.0}
              className="absolute -bottom-5 -right-3 sm:-right-5 rounded-xl bg-primary p-5 sm:p-6 text-white shadow-xl"
            >
              <p className="text-sm text-gray-300">
                Your Trusted Trade Partner
              </p>
              <h3 className="mt-1 text-xl font-semibold">
                Across Borders
              </h3>
            </Reveal>
          </Reveal>

          {/* Right Content */}
          <div>
            <SectionHeading
              eyebrow="WHY CHOOSE NEON"
              title="Why Businesses Choose Neon"
              description="We focus on building reliable business relationships and simplifying international trade through a professional and customer-oriented approach."
            />

          
            <StaggerContainer
              stagger={0.15}
              delayChildren={0.16}
              className="mt-7 space-y-4"
            >
              {reasons.map((reason) => (
                <StaggerItem
                  key={reason}
                  variant="slide-left"
                  distance={14}
                  duration={1.0}
                  className="flex items-center gap-3 group"
                >
                  <CheckCircleOutlineOutlinedIcon
                    className="text-secondary shrink-0"
                    fontSize="medium"
                  />

                  <p className="text-gray-700 text-sm sm:text-base font-medium group-hover:text-primary group-active:text-primary transition-colors duration-300">
                    {reason}
                  </p>
                </StaggerItem>
              ))}
            </StaggerContainer>

    
            
          </div>

        </div>
    </SectionWrapper>
  );
};

export default WhyNeon;
