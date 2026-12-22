
import DirectionsBoatOutlinedIcon from "@mui/icons-material/DirectionsBoatOutlined";
import FlightOutlinedIcon from "@mui/icons-material/FlightOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { StaggerContainer, StaggerItem } from "./MotionPrimitives";

const services = [
  {
    icon: <DirectionsBoatOutlinedIcon />,
    title: "Sea Freight",
    description: "Reliable global ocean shipping solutions.",
  },
  {
    icon: <FlightOutlinedIcon />,
    title: "Air Freight",
    description: "Fast and efficient international air cargo.",
  },
  {
    icon: <LocalShippingOutlinedIcon />,
    title: "Land Transportation",
    description: "Seamless ground transportation solutions.",
  },
];

const HeroServices = () => {
  return (
    <StaggerContainer
      stagger={0.16}
      delayChildren={0.3}
      immediate
      className="grid grid-cols-1 border-t border-white/20 sm:grid-cols-3"
    >
      {services.map((service) => (
        <StaggerItem
          as="a"
          href="#services"
          key={service.title}
          variant="fade-up"
          distance={14}
          duration={1.0}
          className="group flex touch-manipulation items-center justify-between gap-4 border-b border-white/15 px-4 py-4 transition-colors duration-300 hover:bg-white/10 active:bg-white/10 focus-visible:bg-white/10 sm:border-b-0 sm:border-r sm:px-5 last:border-r-0"
        >
          <div className="flex items-center gap-3">
            <div className="text-secondary">
              {service.icon}
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">
                {service.title}
              </h3>

              <p className="mt-1 text-xs text-gray-300">
                {service.description}
              </p>
            </div>
          </div>

          <ArrowOutwardRoundedIcon
            className="text-gray-400 transition-colors group-hover:text-secondary group-active:text-secondary group-focus-visible:text-secondary"
            fontSize="small"
          />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
};

export default HeroServices;
