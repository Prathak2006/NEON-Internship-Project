
import { motion } from "motion/react";
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { EASE_OUT_CORPORATE, VIEWPORT_CONFIG } from "../common/motionConfig";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "../common/MotionPrimitives";

import {
  Inventory2Outlined,
  HandshakeOutlined,
  ShoppingCartOutlined,
  DescriptionOutlined,
  FactCheckOutlined,
  FlightTakeoffOutlined,
  WarehouseOutlined,
  LocalShippingOutlined,
} from "@mui/icons-material";

const supplySteps = [
  {
    number: "01",
    title: "Product Sourcing",
    description: "Identifying suitable products and sourcing opportunities.",
    icon: Inventory2Outlined,
  },
  {
    number: "02",
    title: "Supplier Coordination",
    description: "Managing supplier communication and requirements.",
    icon: HandshakeOutlined,
  },
  {
    number: "03",
    title: "Purchase Management",
    description: "Coordinating purchase planning and orders.",
    icon: ShoppingCartOutlined,
  },
  {
    number: "04",
    title: "Export Documentation",
    description: "Assisting with essential export paperwork.",
    icon: DescriptionOutlined,
  },
  {
    number: "05",
    title: "Customs Coordination",
    description: "Supporting customs procedures and coordination.",
    icon: FactCheckOutlined,
  },
  {
    number: "06",
    title: "International Shipping",
    description: "Coordinating freight and global transportation.",
    icon: FlightTakeoffOutlined,
  },
  {
    number: "07",
    title: "Warehousing",
    description: "Supporting storage and distribution operations.",
    icon: WarehouseOutlined,
  },
  {
    number: "08",
    title: "Final Delivery",
    description: "Coordinating goods delivery to the destination.",
    icon: LocalShippingOutlined,
  },
];

const SupplyChain = () => {
  return (
    <SectionWrapper padding="compact" className="overflow-hidden bg-white">

    
        <SectionHeading
          eyebrow="END-TO-END SUPPLY CHAIN"
          title="A Connected Journey From Source to Destination"
          description="Coordinated sourcing, procurement, documentation and international logistics."
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">

      
          <Reveal
            variant="slide-right"
            distance={22}
            duration={1.15}
            className="relative h-[240px] overflow-hidden rounded-2xl sm:h-[320px] lg:h-[420px]"
          >

            <img
              src="/supplyChain.png"
              alt="End-to-end international supply chain operations"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />

           
            <Reveal
              variant="fade-up"
              distance={14}
              delay={0.32}
              duration={1.0}
              className="absolute bottom-4 left-4 rounded-lg bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-sm"
            >

              <p className="text-sm font-bold text-primary">
                Global Supply Chain
              </p>

              <p className="mt-0.5 text-[11px] text-gray-500">
                Connecting Markets Worldwide
              </p>

            </Reveal>

          </Reveal>

          {/* Supply Chain Steps */}
          <div>

            <Reveal
              as="span"
              variant="fade-up"
              distance={14}
              duration={1.0}
              className="inline-block text-[11px] font-bold uppercase tracking-[2px] text-secondary"
            >
              OUR SUPPLY CHAIN PROCESS
            </Reveal>

            <Reveal
              as="h3"
              variant="fade-up"
              distance={16}
              delay={0.12}
              duration={1.1}
              className="mt-2 text-xl font-bold text-primary sm:text-2xl"
            >
              From Sourcing to Final Delivery
            </Reveal>

            <Reveal
              as="p"
              variant="fade-up"
              distance={16}
              delay={0.24}
              duration={1.1}
              className="mt-3 text-sm leading-6 text-gray-500"
            >
              We coordinate every stage to support efficient procurement,
              logistics and delivery operations.
            </Reveal>

            {/* Connected Steps */}
            <div className="relative mt-6">

              {/* Vertical Connecting Line */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 1.5, ease: EASE_OUT_CORPORATE }}
                style={{ transformOrigin: "top" }}
                className="absolute bottom-4 left-[15px] top-4 w-[2px] bg-secondary/30"
              />

              <StaggerContainer stagger={0.15} className="space-y-3.5">

                {supplySteps.map((step) => {
                  const Icon = step.icon;

                  return (
                    <StaggerItem
                      key={step.number}
                      variant="fade-up"
                      distance={14}
                      duration={1.0}
                      className="group relative flex items-center gap-3"
                    >

                      {/* Step Icon */}
                      <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-secondary bg-white text-secondary transition-all duration-300 group-hover:bg-secondary group-hover:text-white group-active:bg-secondary group-active:text-white">

                        <Icon sx={{ fontSize: 17 }} />

                      </div>

                      {/* Step Content */}
                      <div className="flex-1">

                        <div className="flex flex-wrap items-center gap-2">

                          <span className="text-[10px] font-bold text-secondary">
                            {step.number}
                          </span>

                          <h4 className="text-sm font-bold text-primary">
                            {step.title}
                          </h4>

                        </div>

                        <p className="mt-0.5 text-xs leading-5 text-gray-500">
                          {step.description}
                        </p>

                      </div>

                    </StaggerItem>
                  );
                })}

              </StaggerContainer>
            </div>

          </div>

        </div>

    </SectionWrapper>
  );
};

export default SupplyChain;
