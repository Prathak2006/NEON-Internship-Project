
import { useEffect, useRef, useState } from "react";

import {
  ArrowForward,
  KeyboardArrowDown,
} from "@mui/icons-material";

import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";
import { Reveal } from "../common/MotionPrimitives";

const services = [
  {
    number: "01",
    title: "Sea Freight",
    category: "OCEAN FREIGHT SOLUTIONS",
    description:
      "Reliable ocean freight solutions for international cargo movement, supporting efficient transportation across global trade routes.",
    image:
"https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=85&w=2000&auto=format&fit=crop"  },
  {
    number: "02",
    title: "Air Freight",
    category: "AIR CARGO SOLUTIONS",
    description:
      "Fast and secure air cargo solutions designed for time-sensitive shipments and international transportation requirements.",
    image:
"https://images.unsplash.com/photo-1571086291540-b137111fa1c7?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"  },
  {
    number: "03",
    title: "Land Transportation",
    category: "ROAD TRANSPORTATION",
    description:
      "Efficient road transportation and cross-border delivery solutions to support smooth movement of goods.",
    image:
      "https://images.unsplash.com/photo-1711942179703-fce59b6afac6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    number: "04",
    title: "Warehousing & Distribution",
    category: "STORAGE & DISTRIBUTION",
    description:
      "Organized storage, inventory coordination and distribution solutions to support supply chain requirements.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1600&q=90",
  },
  {
    number: "05",
    title: "Customs Clearance",
    category: "CUSTOMS & DOCUMENTATION",
    description:
      "Customs coordination and documentation assistance to help businesses navigate international trade requirements.",
    image:
"https://images.unsplash.com/photo-1790009335467-537bdd2163ef?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"  },

];

const Services = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const stepsRef = useRef([]);

  // Desktop scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index));
          }
        });
      },
      {
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    stepsRef.current.forEach((step) => {
      if (step) observer.observe(step);
    });

    return () => observer.disconnect();
  }, []);

  const activeService = services[activeIndex];

  return (
    <section
      id="services"
      className="overflow-clip bg-surface-light"
    >
      <Container>

   
        <div className="py-14 sm:py-16 lg:py-20">
          <SectionHeading
            eyebrow="WHAT WE DO"
            title="Our Comprehensive Services"
            description="Integrated logistics and trade solutions designed to simplify your global business operations."
            wrapperClassName="max-w-3xl"
            eyebrowClassName="inline-block text-xs font-bold tracking-[0.2em] text-secondary sm:text-sm"
            titleClassName="mt-4 text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl"
            descriptionClassName="mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base"
          />
        </div>

        
        {/* DESKTOP LAYOUT */}
       

        <div className="hidden items-start gap-10 lg:grid lg:grid-cols-2 lg:gap-12">

          {/* Sticky Image */}
          <div className="sticky top-24 h-[75vh] overflow-hidden rounded-2xl bg-primary">

            <img
              key={activeService.image}
              src={activeService.image}
              alt={activeService.title}
              className="absolute inset-0 h-full w-full animate-[fadeIn_0.6s_ease-in-out] object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-navy-scrim via-navy-scrim/20 to-black/10" />

            {/* Top Content */}
            <div className="absolute left-8 right-8 top-8 flex items-center justify-between text-white">
              <span className="text-xs font-semibold tracking-[0.2em]">
                NEON / SERVICES
              </span>

              <span className="text-sm">
                {activeService.number} / 05
              </span>
            </div>

            {/* Image Content */}
            <div
              key={activeService.number}
              className="absolute bottom-12 left-8 right-8 animate-[fadeIn_0.5s_ease-in-out] text-white"
            >
              <p className="text-xs font-bold tracking-[0.2em] text-secondary">
                {activeService.category}
              </p>

              <h3 className="mt-4 text-4xl font-bold leading-tight xl:text-5xl">
                {activeService.title}
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-gray-200">
                {activeService.description}
              </p>

              <div className="mt-7 flex items-center gap-3 text-sm font-semibold">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                  <ArrowForward />
                </span>

                Explore Our Services
              </div>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 flex h-1 w-full">
              {services.map((service, index) => (
                <div
                  key={service.number}
                  className={`flex-1 transition-colors duration-500 ${
                    index <= activeIndex
                      ? "bg-secondary"
                      : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop Scroll Content */}
          <div>
            {services.map((service, index) => (
              <div
                key={service.number}
                ref={(element) => {
                  stepsRef.current[index] = element;
                }}
                data-index={index}
                className="flex min-h-[75vh] items-center py-8"
              >
                <Reveal variant="fade-up" distance={18} duration={1.05} className="w-full">
                  <div
                    className={`w-full rounded-2xl border p-8 transition-all duration-500 ${
                      activeIndex === index
                        ? "border-secondary/40 bg-white shadow-lg"
                        : "border-gray-200 bg-transparent"
                    }`}
                  >
                    <span className="text-5xl font-light text-secondary/40">
                      {service.number}
                    </span>

                    <p className="mt-7 text-xs font-bold tracking-widest text-secondary">
                      {service.category}
                    </p>

                    <h3 className="mt-3 text-3xl font-bold text-primary">
                      {service.title}
                    </h3>

                    <p className="mt-5 leading-7 text-gray-600">
                      {service.description}
                    </p>

                    <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-primary">
                      Scroll to Explore
                      <KeyboardArrowDown className="text-secondary" />
                    </div>
                  </div>
                </Reveal>
              </div>
            ))}
          </div>

        </div>

      </Container>

   


      {/* MOBILE LAYOUT */}
    

      <div className="lg:hidden">

        <div className="relative">

          {services.map((service, index) => (
            <div
              key={service.number}
              className="sticky top-0 h-[100svh] w-full overflow-hidden bg-primary"
              style={{
                zIndex: index + 1,
              }}
            >

              {/* Background Image */}
              <img
                src={service.image}
                alt={service.title}
                loading={index === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover"
              />

      
              <div className="absolute inset-0 bg-gradient-to-t from-navy-scrim via-navy-scrim/25 to-black/10" />

              {/* Top Content */}
              <div className="absolute left-5 right-5 top-24 flex items-center justify-between text-white sm:left-8 sm:right-8">
                <span className="text-[10px] font-semibold tracking-[0.2em] sm:text-xs">
                  NEON / SERVICES
                </span>

                <span className="text-sm font-medium">
                  {service.number} / 05
                </span>
              </div>

              {/* Service Details */}
              <Reveal
                variant="fade-up"
                distance={16}
                duration={1.05}
                className="absolute bottom-20 left-5 right-5 text-white sm:bottom-24 sm:left-8 sm:right-8"
              >

                <p className="text-[10px] font-bold tracking-[0.2em] text-secondary sm:text-xs">
                  {service.category}
                </p>

                <h3 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                  {service.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-gray-200 sm:text-base">
                  {service.description}
                </p>

                <div className="mt-7 flex items-center gap-3 text-sm font-semibold">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary text-primary">
                    <ArrowForward />
                  </span>

                  Explore Services
                </div>

              </Reveal>

              {/* Progress Bar */}
              <div className="absolute bottom-0 left-0 flex h-1 w-full">
                {services.map((item, i) => (
                  <div
                    key={item.number}
                    className={`flex-1 transition-colors duration-300 ${
                      i <= index
                        ? "bg-secondary"
                        : "bg-white/30"
                    }`}
                  />
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Services;
