
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";

const qualityChecks = [
  "Product Quality Inspection & Documentation",
  "Supplier Verification",
  "Product Specification Checks",
  "Packaging Evaluation",
  "Pre-shipment Inspection Coordination",
];

const QualityAssurance = () => {
  return (
    <SectionWrapper className="bg-white">

        <SectionHeading
          eyebrow="QUALITY ASSURANCE"
          title="Quality at Every Checkpoint"
          description="Maintaining quality-focused coordination throughout sourcing, procurement and shipment preparation."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center mt-10">

          {/* Inspection Image */}
          <Reveal
            variant="slide-right"
            distance={22}
            duration={1.15}
            className="relative h-[280px] sm:h-[380px] rounded-2xl overflow-hidden"
          >

            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1000"
              alt="Professional quality inspection"
              loading="lazy"
              className="w-full h-full object-cover"
            />

            <Reveal
              variant="fade-up"
              distance={14}
              delay={0.32}
              duration={1.0}
              className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm rounded-lg px-5 py-3 shadow-lg"
            >

              <p className="text-primary font-bold text-sm">
                Quality Focused Operations
              </p>

              <p className="text-body text-xs mt-1">
                Attention at every stage.

              </p>

            </Reveal>

          </Reveal>

          {/* Quality Checklist */}
          <div>

            <Reveal
              as="span"
              variant="fade-up"
              distance={14}
              duration={1.0}
              className="inline-block text-secondary text-xs font-bold uppercase tracking-[2px]"
            >
              OUR QUALITY APPROACH
            </Reveal>

            <Reveal
              as="h3"
              variant="fade-up"
              distance={16}
              delay={0.12}
              duration={1.1}
              className="text-primary text-2xl sm:text-3xl font-bold mt-3"
            >
              Confidence Through Careful Coordination
            </Reveal>

            <Reveal
              as="p"
              variant="fade-up"
              distance={16}
              delay={0.24}
              duration={1.1}
              className="text-body text-sm leading-relaxed mt-4"
            >
              We support quality-focused sourcing and shipment
              preparation through structured checks and coordination
              with relevant suppliers and service partners.
            </Reveal>

            <StaggerContainer
              stagger={0.15}
              delayChildren={0.2}
              className="space-y-5 mt-8"
            >

              {qualityChecks.map((check) => (
                <StaggerItem
                  key={check}
                  variant="slide-left"
                  distance={14}
                  duration={1.0}
                  className="flex items-center gap-3"
                >

                  <CheckCircleOutlineRoundedIcon
                    className="text-secondary shrink-0"
                  />

                  <span className="text-primary text-sm font-medium">
                    {check}
                  </span>

                </StaggerItem>
              ))}

            </StaggerContainer>

          </div>

        </div>

    </SectionWrapper>
  );
};

export default QualityAssurance;
