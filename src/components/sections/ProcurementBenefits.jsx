
import SectionWrapper from "../common/SectionWrapper";
import BackgroundOverlay from "../common/BackgroundOverlay";
import GlassCard from "../common/GlassCard";
import SectionHeading from "../common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import CategoryOutlinedIcon from "@mui/icons-material/CategoryOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import TimelineOutlinedIcon from "@mui/icons-material/TimelineOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";

const benefits = [
  {
    icon: <VerifiedOutlinedIcon />,
    title: "Verified Supplier Information",
    description:
      "Connect with evaluated suppliers and reliable sourcing partners.",
  },
  {
    icon: <PublicOutlinedIcon />,
    title: "Competitive Sourcing",
    description:
      "Explore sourcing opportunities across global markets.",
  },
  {
    icon: <CategoryOutlinedIcon />,
    title: "Multiple Product Categories",
    description:
      "Access a diverse range of products and commodities.",
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: "Professional Coordination",
    description:
      "Get assistance throughout your procurement journey.",
  },
  {
    icon: <TimelineOutlinedIcon />,
    title: "Transparent Communication",
    description:
      "Maintain clear communication across trade operations.",
  },
  {
    icon: <HandshakeOutlinedIcon />,
    title: "Long-Term Partnerships",
    description:
      "Build dependable relationships with business partners.",
  },
];

const ProcurementBenefits = () => {
  return (
    <SectionWrapper
      className="relative isolate overflow-hidden bg-primary"
      background={
        <BackgroundOverlay
          image="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=2000&q=85"
          className="bg-no-repeat"
          overlayClassName="bg-primary/85"
        />
      }
    >
        <div className="relative z-10">

  
          <div className="mb-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            <SectionHeading
              eyebrow="WHY CHOOSE OUR NETWORK?"
              title="Why Choose Our Procurement Network?"
              description="A dependable procurement network built around transparency, sourcing expertise and business relationships."
              light
            />

            <Reveal
              as="span"
              variant="slide-left"
              distance={18}
              delay={0.2}
              duration={1.05}
              className="text-sm font-semibold text-secondary"
            >
              Reliable. Connected. Efficient.
            </Reveal>

          </div>

          {/* Benefits Grid */}
          <StaggerContainer
            stagger={0.16}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >

            {benefits.map((item) => (
              <StaggerItem key={item.title} variant="fade-up">
                <GlassCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  className="group bg-white/[0.07] backdrop-blur-sm transition-all duration-300 hover:border-secondary/50 hover:bg-white/13 active:border-secondary/50 active:bg-white/13"
                />
              </StaggerItem>
            ))}

          </StaggerContainer>
        </div>
    </SectionWrapper>
  );
};

export default ProcurementBenefits;
