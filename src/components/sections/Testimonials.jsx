
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import {
  FormatQuote,
  GroupsOutlined,
  BusinessOutlined,
  VerifiedOutlined,
} from "@mui/icons-material";

const feedbackTypes = [
  {
    icon: <FormatQuote />,
    title: "Client Testimonials",
    description:
      "Hear from clients about their experience working with Neon and our approach to international trade.",
  },
  {
    icon: <BusinessOutlined />,
    title: "Business Partner Feedback",
    description:
      "Feedback from business partners reflecting their collaboration and professional experience.",
  },
  {
    icon: <GroupsOutlined />,
    title: "Customer Experiences",
    description:
      "Explore customer experiences with our business communication and trade coordination support.",
  },
  {
    icon: <VerifiedOutlined />,
    title: "Verified Reviews",
    description:
      "Genuine and verified reviews shared by clients and business partners, wherever available.",
  },
];

const Testimonials = () => {
  return (
    <SectionWrapper className="bg-white">
       
        <div className="max-w-2xl">
          <SectionHeading
            eyebrow="CLIENT FEEDBACK"
            title="Trusted by Businesses Worldwide"
            description="Building lasting business relationships through professional communication, reliable coordination and meaningful collaboration."
          />
        </div>

        {/* Feedback Cards */}
        <StaggerContainer
          stagger={0.18}
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {feedbackTypes.map((item, index) => (
            <StaggerItem key={item.title} variant="fade-up">
              <div className="group h-full relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-secondary/50 hover:shadow-xl hover:shadow-gray-200/60 active:-translate-y-2 active:border-secondary/50 active:shadow-xl active:shadow-gray-200/60">
              
                <div className="absolute left-0 top-0 h-1 w-0 bg-secondary transition-all duration-300 group-hover:w-full group-active:w-full" />

            
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-soft text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-white group-active:bg-secondary group-active:text-white">
                  {item.icon}
                </div>

    
                <span className="mt-6 block text-xs font-bold tracking-widest text-secondary">
                  0{index + 1}
                </span>

          
                <h3 className="mt-2 text-lg font-semibold text-primary">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Message */}
        <Reveal
          variant="fade-up"
          distance={14}
          delay={0.2}
          duration={1.0}
          className="mt-10 rounded-xl border border-cyan-outline bg-cyan-wash px-6 py-5 text-center"
        >
          <p className="text-sm leading-6 text-gray-600">
            We value every business relationship and look forward to sharing
            genuine client and partner experiences as they become available.
          </p>
        </Reveal>
    </SectionWrapper>
  );
};

export default Testimonials;
