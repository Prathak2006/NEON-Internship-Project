
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import InventoryOutlinedIcon from "@mui/icons-material/InventoryOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import RequestQuoteOutlinedIcon from "@mui/icons-material/RequestQuoteOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";

const documents = [
  {
    icon: <ReceiptLongOutlinedIcon />,
    title: "Commercial Invoice",
    description: "Essential transaction and product value documentation.",
  },
  {
    icon: <InventoryOutlinedIcon />,
    title: "Packing List",
    description: "Detailed shipment contents and packaging information.",
  },
  {
    icon: <WorkspacePremiumOutlinedIcon />,
    title: "Certificate of Origin",
    description: "Documentation identifying the origin of goods.",
  },
  {
    icon: <AccountBalanceOutlinedIcon />,
    title: "Bill of Lading",
    description: "Important shipping and cargo transport documentation.",
  },
  {
    icon: <RequestQuoteOutlinedIcon />,
    title: "Airway Bill",
    description: "Documentation supporting international air shipments.",
  },
  {
    icon: <FactCheckOutlinedIcon />,
    title: "Export / Import Documentation",
    description: "Coordination of relevant trade documentation.",
  },
];

const Documentation = () => {
  return (
    <SectionWrapper className="bg-white" id="documentation">

        <SectionHeading
          eyebrow="TRADE DOCUMENTATION"
          title="Documentation & Compliance"
          description="Organized trade documentation support to help simplify international shipping and business transactions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 mt-10 items-center">

          {/* Document Image */}
          <Reveal
            variant="slide-right"
            distance={22}
            duration={1.15}
            className="relative h-[280px] sm:h-[380px] overflow-hidden rounded-2xl"
          >

            <img
              src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1000"
              alt="Business documentation and paperwork"
              loading="lazy"
              className="w-full h-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />

            <Reveal
              variant="fade-up"
              distance={14}
              delay={0.32}
              duration={1.0}
              className="absolute bottom-6 left-6 right-6"
            >
              <p className="text-white text-xl font-bold">
                Organized Trade Documentation
              </p>
              <p className="text-gray-200 text-sm mt-2">
                Supporting smooth and structured trade operations.
              </p>
            </Reveal>

          </Reveal>

          {/* Document Cards */}
          <StaggerContainer
            stagger={0.15}
            className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          >

            {documents.map((item) => (
              <StaggerItem
                key={item.title}
                variant="fade-up"
                distance={16}
                className="h-full border-b border-slate-200 pb-5"
              >

                <div className="text-secondary mb-3">
                  {item.icon}
                </div>

                <h3 className="text-primary font-semibold text-sm">
                  {item.title}
                </h3>

                <p className="text-body text-xs leading-relaxed mt-2">
                  {item.description}
                </p>

              </StaggerItem>
            ))}

          </StaggerContainer>

        </div>

    </SectionWrapper>
  );
};

export default Documentation;
