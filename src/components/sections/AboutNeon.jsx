
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import Button from "../common/Button";
import { Reveal } from "../common/MotionPrimitives";

const AboutNeon = () => {
  return (
    <SectionWrapper id="about" className="bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

        {/* Left Image */}
        <Reveal
          variant="slide-right"
          distance={22}
          duration={1.15}
          className="relative"
        >
         <img
  src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=85"
  alt="Global trade and international cargo operations"
  className="h-[350px] sm:h-[420px] w-full rounded-2xl object-cover"
  loading="lazy"
/>

          {/* Image Overlay Card */}
          <Reveal
            variant="fade-up"
            distance={14}
            delay={0.32}
            duration={1.0}
            className="absolute -bottom-5 -right-3 sm:-right-5 rounded-xl bg-primary p-5 sm:p-6 text-white shadow-xl"
          >
            <p className="text-sm text-gray-300">
              Connecting Businesses
            </p>

            <h3 className="mt-1 text-xl font-semibold">
              Across Borders
            </h3>
          </Reveal>
        </Reveal>

        {/* Right Content */}
        <div>
          <SectionHeading
            eyebrow="ABOUT NEON"
            title="Connecting Global Markets Through Trade"
            description="Neon focuses on international import and export solutions, helping businesses navigate global trade with a professional and reliable approach."
          />

   
          <Reveal
            variant="fade-up"
            distance={14}
            delay={0.16}
            duration={1.0}
            className="mt-5"
          >
            <p className="leading-7 text-gray-600">
              From product sourcing and procurement coordination to
              logistics and trade documentation support, we aim to
              simplify the complexities of international business.
            </p>
          </Reveal>


          <Reveal
            variant="fade-up"
            distance={14}
            delay={0.3}
            duration={1.0}
            className="mt-8"
          >
            <Button href="#services">
              Explore Our Services
            </Button>
          </Reveal>
        </div>

      </div>
    </SectionWrapper>
  );
};

export default AboutNeon;
