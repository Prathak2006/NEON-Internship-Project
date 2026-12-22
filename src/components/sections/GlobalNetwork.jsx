
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import BackgroundOverlay from "../common/BackgroundOverlay";
import GlassCard from "../common/GlassCard";
import Button from "../common/Button";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import LanguageOutlinedIcon from "@mui/icons-material/LanguageOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";

const networkFeatures = [
  {
    icon: <PublicOutlinedIcon />,
    title: "International Buyer Network",
    description: "Connecting businesses with potential buyers across international markets.",
  },
  {
    icon: <LanguageOutlinedIcon />,
    title: "Global Supplier Network",
    description: "Building connections with suppliers for global sourcing requirements.",
  },
  {
    icon: <GroupsOutlinedIcon />,
    title: "Business Partnership Opportunities",
    description: "Exploring strategic partnerships and long-term business collaborations.",
  },
  {
    icon: <BusinessOutlinedIcon />,
    title: "Buyer & Supplier Enquiry",
    description: "A platform for buyers and suppliers to discuss trade requirements.",
  },
  {
    icon: <HandshakeOutlinedIcon />,
    title: "Business Registration & Partnership",
    description: "Get in touch to discuss business registration and partnership opportunities.",
  },
];

const GlobalNetwork = () => {
  return (
    <SectionWrapper
      id="global-network"
      className="relative isolate overflow-hidden bg-primary"
      background={
        <BackgroundOverlay
          image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80"
          overlayClassName="bg-navy-overlay/85"
        />
      }
    >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Left Content */}
          <div>
            <SectionHeading
              wrapperClassName=""
              eyebrow="OUR GLOBAL NETWORK"
              title={
                <>
                  Connecting Businesses Across
                  <span className="text-secondary"> Borders.</span>
                </>
              }
              titleClassName="text-white text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mt-4"
              description="Expanding international trade connections by bringing buyers, suppliers and business partners together through global networking and trade opportunities."
              descriptionClassName="text-gray-300 text-sm sm:text-base leading-relaxed mt-5 max-w-lg"
            />

            <Reveal variant="fade-up" distance={14} delay={0.32} duration={1.0}>
              <Button href="#contact" variant="primaryLight" className="mt-7">
                Connect With Us →
              </Button>
            </Reveal>
          </div>

          {/* Right Features */}
          <StaggerContainer
            stagger={0.16}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >

            {networkFeatures.map((item, index) => (
              <StaggerItem
                key={item.title}
                variant="fade-up"
                distance={16}
                className={index === 4 ? "sm:col-span-2" : ""}
              >
                <GlassCard
                  icon={item.icon}
                  title={item.title}
                  description={item.description}
                  className="group bg-white/[0.07] backdrop-blur-md hover:bg-white/[0.13] hover:border-secondary/50 active:bg-white/[0.13] active:border-secondary/50 transition-all duration-300"
                  iconClassName="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary/10 text-secondary mb-4 group-hover:bg-secondary group-hover:text-primary group-active:bg-secondary group-active:text-primary transition-all duration-300"
                  descriptionClassName="text-gray-400 text-sm leading-relaxed mt-2"
                />
              </StaggerItem>
            ))}

          </StaggerContainer>
        </div>
    </SectionWrapper>
  );
};

export default GlobalNetwork;
