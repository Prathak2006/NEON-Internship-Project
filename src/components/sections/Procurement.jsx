
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { StaggerContainer, StaggerItem } from "../common/MotionPrimitives";

import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";

const procurementSolutions = [
  {
    icon: <Inventory2OutlinedIcon />,
    title: "Global Supplier Sourcing",
    description:
      "Identify reliable suppliers and manufacturers across international markets.",
  },
  {
    icon: <ShoppingCartOutlinedIcon />,
    title: "Product Procurement",
    description:
      "Streamlined product sourcing and purchasing for your business needs.",
  },
  {
    icon: <VerifiedUserOutlinedIcon />,
    title: "Supplier Identification",
    description:
      "Find and evaluate potential suppliers based on your requirements.",
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: "Price Negotiation Support",
    description:
      "Support for competitive pricing and favorable terms.",
  },
  {
    icon: <HandshakeOutlinedIcon />,
    title: "Purchase Coordination",
    description:
      "Coordinate purchasing activities and supplier communication.",
  },
  {
    icon: <LocalShippingOutlinedIcon />,
    title: "Bulk Order Procurement",
    description:
      "Organized procurement coordination for large-volume requirements.",
  },
];

const Procurement = () => {
  return (
    <SectionWrapper id="procurement" className="bg-slate-50">

        <SectionHeading
          eyebrow="PROCUREMENT SOLUTIONS"
          title="Simplifying Global Procurement"
          description="From supplier identification to purchase coordination, we help streamline your procurement operations."
          
        />

        <StaggerContainer
          stagger={0.16}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10"
        >

          {procurementSolutions.map((item) => (
            <StaggerItem key={item.title} variant="fade-up">
              <div className="group h-full bg-white border border-slate-200 rounded-xl p-6 hover:border-secondary hover:shadow-lg active:border-secondary active:shadow-lg transition-all duration-300">

                <div className="w-11 h-11 flex items-center justify-center rounded-lg bg-cyan-50 text-secondary group-hover:bg-secondary group-hover:text-primary group-active:bg-secondary group-active:text-primary transition-all duration-300">
                  {item.icon}
                </div>

                <h3 className="text-primary font-semibold text-base mt-5">
                  {item.title}
                </h3>

                <p className="text-body text-sm leading-relaxed mt-2">
                  {item.description}
                </p>

              </div>
            </StaggerItem>
          ))}

        </StaggerContainer>

    </SectionWrapper>
  );
};

export default Procurement;
