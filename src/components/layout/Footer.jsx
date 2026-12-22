
import {
  LinkedIn,
  Facebook,
  Instagram,
  ArrowForward,
  EmailOutlined,
  PhoneOutlined,
  LocationOnOutlined,
} from "@mui/icons-material";

import Container from "../common/Container";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "../common/MotionPrimitives";

const quickLinks = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Products", href: "#products" },
  { name: "Global Network", href: "#global-network" },
];

const serviceLinks = [
  { name: "Sea Freight", href: "#services" },
  { name: "Air Freight", href: "#services" },
  { name: "Land Transportation", href: "#services" },
  { name: "Procurement", href: "#procurement" },
  { name: "Trade Documentation", href: "#documentation" },
];

const Footer = () => {
  return (
    <footer id="Footer" className="bg-navy-deep text-white">
      <Container className="max-w-360! px-4! pt-16 sm:px-6! lg:px-10!">
        <StaggerContainer
          stagger={0.16}
          className="grid gap-12 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4"
        >
          {/* Brand Information */}
          <StaggerItem variant="fade-up" distance={16}>
            {/* Logo */}
            <a
              href="#home"
              aria-label="Neon Home"
              className="inline-flex shrink-0 items-center gap-2.5"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-primary">
                <span className="text-3xl font-extrabold text-secondary">
                  N
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-2xl font-extrabold leading-none tracking-widest text-white">
                  NEON
                </span>

                <span className="mt-1 text-[9px] font-semibold tracking-[3px] text-white">
                  GLOBAL TRADE
                </span>
              </div>
            </a>

            {/* Brand Description */}
            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Connecting businesses to global markets through
              international import and export solutions.
            </p>

            {/* Social Media Links */}
            <div className="mt-6 flex gap-3">
              {[LinkedIn, Facebook, Instagram].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  aria-label={`Social link ${index + 1}`}
                  className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-lg bg-white/10 transition hover:bg-secondary hover:text-navy-deep active:bg-secondary active:text-navy-deep focus-visible:bg-secondary focus-visible:text-navy-deep"
                   onClick={(e) => e.preventDefault()}
                >
                  <Icon fontSize="small" />
                </a>
              ))}
            </div>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem variant="fade-up" distance={16}>
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="touch-manipulation transition hover:text-secondary active:text-secondary focus-visible:text-secondary"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Our Services */}
          <StaggerItem variant="fade-up" distance={16}>
            <h3 className="text-lg font-semibold">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-gray-400">
              {serviceLinks.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="touch-manipulation transition hover:text-secondary active:text-secondary focus-visible:text-secondary"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Get In Touch */}
          <StaggerItem variant="fade-up" distance={16}>
            <h3 className="text-lg font-semibold">
              Get In Touch
            </h3>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              Have a business enquiry or a question about our services?
              Connect with our team.
            </p>

            {/* Contact Details */}
            <div className="mt-5 space-y-4 text-sm text-gray-400">
         
              <a
                href="mailto:Neonglobaltrade@example.com"
                className="flex touch-manipulation items-center gap-3 transition hover:text-secondary active:text-secondary focus-visible:text-secondary"
              >
                <EmailOutlined
                  fontSize="small"
                  className="shrink-0 text-secondary"
                />

                <span className="break-all">
                  Neonglobaltrade@example.com
                </span>
              </a>

           
              <div className="flex items-center gap-3">
                <PhoneOutlined
                  fontSize="small"
                  className="shrink-0 text-secondary"
                />

                <span>+91 XXXXX XXXXX</span>
              </div>

              
              <div className="flex items-start gap-3">
                <LocationOnOutlined
                  fontSize="small"
                  className="shrink-0 text-secondary"
                />

                <span>Office address</span>
              </div>
            </div>

           
            <a
              href="mailto:Neonglobaltrade@example.com"
              className="mt-5 inline-flex touch-manipulation items-center gap-2 text-sm font-semibold text-secondary hover:text-white active:text-white focus-visible:text-white"
            >
              Email Us
              <ArrowForward fontSize="small" />
            </a>
          </StaggerItem>
        </StaggerContainer>

        {/* Footer Bottom */}
        <Reveal
          variant="fade-in"
          delay={0.25}
          duration={1.0}
          className="flex flex-col justify-between gap-4 py-6 text-sm text-gray-500 sm:flex-row"
        >
          <p>
            © {new Date().getFullYear()} Neon. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="touch-manipulation hover:text-white active:text-white focus-visible:text-white"
               onClick={(e) => e.preventDefault()}
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="touch-manipulation hover:text-white active:text-white focus-visible:text-white"
               onClick={(e) => e.preventDefault()}
            >
              Terms & Conditions
            </a>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
};

export default Footer;
