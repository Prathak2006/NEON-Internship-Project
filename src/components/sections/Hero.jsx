import { useState, useEffect } from "react";

import Container from "../common/Container";
import Button from "../common/Button";
import EnquiryForm from "../common/EnquiryForm";
import HeroServices from "../common/HeroServices";
import { Reveal } from "../common/MotionPrimitives";

import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";

const heroSlides = [
  {
    image:
      "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=85&w=2000&auto=format&fit=crop",
    eyebrow: "Your Global Trade Partner",
    heading: "Connecting Businesses Across",
    highlight: " Global Markets.",
    description:
      "Empowering businesses with reliable sourcing, international trade and end-to-end logistics solutions across global markets.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1494412519320-aa613dfb7738?q=85&w=2000&auto=format&fit=crop",
    eyebrow: "Seamless International Trade",
    heading: "Bridging Markets Through",
    highlight: " Global Trade.",
    description:
      "Supporting import and export requirements with coordinated trade solutions and dependable business connections.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=85&w=2000&auto=format&fit=crop",
    eyebrow: "Reliable Logistics Solutions",
    heading: "Moving Your Business",
    highlight: " Beyond Borders.",
    description:
      "Explore coordinated transportation and logistics support designed to connect businesses with international markets.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1622675363311-3e1904dc1885?w=2000&auto=format&fit=crop&q=85&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    eyebrow: "Connecting Global Opportunities",
    heading: "Building Stronger",
    highlight: " Trade Connections.",
    description:
      "Discover sourcing, procurement and trade coordination solutions that support your business across global markets.",
  },
];

const Hero = () => {
  const [activeImage, setActiveImage] = useState(0);
  const [typedText, setTypedText] = useState("");

  const currentSlide = heroSlides[activeImage];
  const fullHeading = currentSlide.heading + currentSlide.highlight;

  // Automatic Image and Content Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setTypedText("");

      setActiveImage(
        (prev) => (prev + 1) % heroSlides.length
      );
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  // Typewriter Animation
  useEffect(() => {
    let index = 0;

    const typingInterval = setInterval(() => {
      index++;

      setTypedText(fullHeading.slice(0, index));

      if (index >= fullHeading.length) {
        clearInterval(typingInterval);
      }
    }, 45);

    return () => clearInterval(typingInterval);
  }, [activeImage, fullHeading]);

  // Next Slide
  const nextImage = () => {
    setTypedText("");

    setActiveImage(
      (prev) => (prev + 1) % heroSlides.length
    );
  };

  // Previous Slide
  const previousImage = () => {
    setTypedText("");

    setActiveImage(
      (prev) =>
        (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  // Select Slide Using Indicators
  const selectImage = (index) => {
    if (activeImage === index) return;

    setTypedText("");
    setActiveImage(index);
  };

  // Separate Normal and Highlighted Heading Text
  const normalText = typedText.slice(
    0,
    currentSlide.heading.length
  );

  const highlightedText = typedText.slice(
    currentSlide.heading.length
  );

  return (
    <section
      id="home"
      className="relative flex flex-col overflow-hidden bg-primary lg:min-h-[calc(100svh-76px)]"
    >
      {/* Background Image Slider */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, index) => (
          <div
            key={slide.image}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              activeImage === index
                ? "opacity-100"
                : "opacity-0"
            }`}
            style={{
              backgroundImage: `url("${slide.image}")`,
            }}
          />
        ))}
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-primary/95 via-primary/80 to-primary/60" />

      {/* Main Hero Content */}
      <Container className="relative z-10 flex flex-1 items-center py-6 lg:min-h-0 lg:py-3">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">

          {/* Left Content */}
          <div className="max-w-2xl">

        
            <span
              key={`eyebrow-${activeImage}`}
              className="mb-4 inline-flex animate-[fadeIn_0.6s_ease-out] items-center gap-2 text-xs font-bold uppercase tracking-[2px] text-secondary sm:text-sm"
            >
              <span className="h-[2px] w-8 bg-secondary" />

              {currentSlide.eyebrow}
            </span>

       
            <h1
              aria-label={fullHeading}
              className="min-h-[120px] text-4xl font-bold leading-[1.1] tracking-tight text-white sm:min-h-[160px] sm:text-5xl xl:min-h-[175px] xl:text-[52px] 2xl:text-6xl"
            >
              {normalText}

              <span className="text-secondary">
                {highlightedText}
              </span>

              <span
                aria-hidden="true"
                className="ml-1 inline-block h-[0.85em] w-[2px] translate-y-1 animate-pulse bg-secondary"
              />
            </h1>

        
            <p
              key={`description-${activeImage}`}
              className="mt-4 max-w-xl animate-[fadeIn_0.7s_ease-out] text-sm leading-relaxed text-gray-300 xl:text-[15px]"
            >
              {currentSlide.description}
            </p>

            <Reveal
              variant="fade-up"
              distance={16}
              duration={1.0}
              delay={0.2}
              immediate
              className="mt-5 flex flex-wrap gap-3"
            >
              <Button href="#contact">
                Request a Quote →
              </Button>

              <Button href="#services" variant="outline">
                Explore Our Services
              </Button>
            </Reveal>

            <Reveal
              variant="fade-up"
              distance={14}
              duration={1.0}
              delay={0.35}
              immediate
              className="mt-6 flex items-center gap-3"
            >
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous slide"
                className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-white/40 text-white transition-all hover:bg-secondary hover:text-primary active:bg-secondary active:text-primary focus-visible:bg-secondary focus-visible:text-primary"
              >
                <ArrowBackIosNewRoundedIcon fontSize="small" />
              </button>

              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => selectImage(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    activeImage === index
                      ? "w-8 bg-secondary"
                      : "w-3 bg-white/50"
                  }`}
                />
              ))}

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next slide"
                className="flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-white/40 text-white transition-all hover:bg-secondary hover:text-primary active:bg-secondary active:text-primary focus-visible:bg-secondary focus-visible:text-primary"
              >
                <ArrowForwardIosRoundedIcon fontSize="small" />
              </button>
            </Reveal>
          </div>

          {/* Right Enquiry Form */}
          <Reveal
            variant="slide-left"
            distance={22}
            duration={1.15}
            delay={0.22}
            immediate
            className="w-full max-w-[500px] lg:ml-auto"
          >
            <EnquiryForm />
          </Reveal>
        </div>
      </Container>

      {/* Bottom Services */}
      <div className="relative z-10 w-full shrink-0 bg-primary/40 backdrop-blur-sm">
        <Container className="max-w-360! sm:px-8! lg:px-10!">
          <HeroServices />
        </Container>
      </div>
    </section>
  );
};

export default Hero;