
import SectionWrapper from "../common/SectionWrapper";
import BackgroundOverlay from "../common/BackgroundOverlay";
import GlassCard from "../common/GlassCard";
import SectionHeading from "../common/SectionHeading";
import { Reveal, StaggerContainer, StaggerItem } from "../common/MotionPrimitives";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import WarehouseOutlinedIcon from "@mui/icons-material/WarehouseOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";

const warehouseFeatures = [
  {
    icon: <WarehouseOutlinedIcon />,
    title: "Storage Solutions",
    description: "Organized storage coordination for different cargo requirements.",
  },
  {
    icon: <Inventory2OutlinedIcon />,
    title: "Inventory Coordination",
    description: "Structured inventory handling and warehouse coordination.",
  },
  {
    icon: <LocalShippingOutlinedIcon />,
    title: "Distribution Support",
    description: "Coordination for smooth cargo movement and distribution.",
  },
];

const Warehousing = () => {
  return (
    <SectionWrapper className="bg-white">

        <Reveal
          variant="scale"
          duration={1.15}
          className="relative rounded-2xl overflow-hidden"
        >

          <BackgroundOverlay
            useImg
            image="https://media.istockphoto.com/id/1344089225/photo/modern-warehouse-with-automated-goods-movement-system.webp?a=1&b=1&s=612x612&w=0&k=20&c=6yi5jFVu33kCWs8q8xlH7HOBhFdFvuS4t_OdjRWdy4s="
            alt="Modern logistics warehouse"
            overlayClassName="bg-primary/85"
          />

          <div className="relative z-10 p-6 sm:p-10 lg:p-14">

            <SectionHeading
              eyebrow="WAREHOUSING & DISTRIBUTION"
              title="Smarter Storage & Distribution Solutions"
              description="Supporting organized warehousing, inventory coordination and distribution through logistics partners."
              wrapperClassName="max-w-2xl"
              eyebrowClassName="inline-block text-secondary text-xs font-bold tracking-[2px] uppercase"
              titleClassName="text-white text-3xl sm:text-4xl font-bold mt-4"
              descriptionClassName="text-gray-300 text-sm sm:text-base leading-relaxed mt-4"
            />

            <StaggerContainer
              stagger={0.18}
              delayChildren={0.18}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10"
            >

              {warehouseFeatures.map((item) => (
                <StaggerItem key={item.title} variant="fade-up" distance={16}>
                  <GlassCard
                    icon={item.icon}
                    title={item.title}
                    description={item.description}
                    className="bg-white/10 backdrop-blur-md"
                    titleClassName="text-white font-semibold"
                    descriptionClassName="text-gray-300 text-xs leading-relaxed mt-2"
                  />
                </StaggerItem>
              ))}

            </StaggerContainer>

          </div>
        </Reveal>

    </SectionWrapper>
  );
};

export default Warehousing;
