
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import GavelOutlinedIcon from "@mui/icons-material/GavelOutlined";
import PublicOutlinedIcon from "@mui/icons-material/PublicOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";

const complianceItems = [
  {
    icon: <GavelOutlinedIcon />,
    title: "Customs Coordination",
    description: "Coordination support for customs clearance procedures.",
  },
  {
    icon: <PublicOutlinedIcon />,
    title: "Import / Export Regulations",
    description: "Support in understanding applicable trade requirements.",
  },
  {
    icon: <DescriptionOutlinedIcon />,
    title: "HS Code Classification",
    description: "Assistance with product classification information.",
  },
  {
    icon: <ReceiptOutlinedIcon />,
    title: "Duties & Tax Information",
    description: "Guidance on applicable duties and tax documentation.",
  },
  {
    icon: <VerifiedOutlinedIcon />,
    title: "Compliance Documentation",
    description: "Coordination of relevant trade compliance records.",
  },
];

const Compliance = () => {
  return (
    <SectionWrapper className="bg-slate-50">

        <SectionHeading
          eyebrow="TRADE REGULATIONS"
          title="Customs & Trade Compliance"
          description="Supporting businesses with organized documentation and coordination throughout international trade procedures."
        />

        <StaggerContainer
          stagger={0.15}
          className="mt-10 bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200"
        >

          {complianceItems.map((item, index) => (
            <StaggerItem
              key={item.title}
              variant="fade-up"
              distance={14}
              duration={1.0}
              className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-3 sm:gap-6 items-center p-5 hover:bg-slate-50 active:bg-slate-50 transition-colors"
            >

              <div className="flex items-center gap-3">

                <span className="text-secondary">
                  {item.icon}
                </span>

                <h3 className="text-primary text-sm font-semibold">
                  {item.title}
                </h3>

              </div>

              <div className="flex items-center justify-between gap-4">

                <p className="text-body text-sm">
                  {item.description}
                </p>

                <span className="hidden sm:block text-xs text-secondary font-semibold">
                  0{index + 1}
                </span>

              </div>

            </StaggerItem>
          ))}

        </StaggerContainer>

    </SectionWrapper>
  );
};

export default Compliance;
