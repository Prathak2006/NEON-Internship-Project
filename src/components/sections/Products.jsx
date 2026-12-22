
import { useRef, useEffect, useState } from "react";
import SectionWrapper from "../common/SectionWrapper";
import SectionHeading from "../common/SectionHeading";
import { Reveal } from "../common/MotionPrimitives";

import {
  ArrowOutward,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";

const products = [
  {
    title: "Agricultural Products",
    description: "Quality agricultural commodities for international markets.",
    image: "https://images.unsplash.com/photo-1563201515-adbe35c669c5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    title: "Industrial Machinery",
    description: "Industrial equipment and machinery solutions.",
    image: "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    title: "Textiles & Garments",
    description: "Textile materials, fabrics and garment products.",
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
  {
    title: "Electronics & Electrical",
    description: "Electronic components and electrical equipment.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900",
  },
  {
    title: "Raw Materials",
    description: "Industrial raw materials for various applications.",
    image: "https://images.unsplash.com/photo-1567789884554-0b844b597180?w=900",
  },
  {
    title: "Consumer Goods",
    description: "Everyday consumer products for global trade.",
    image: "https://images.unsplash.com/photo-1607977027972-e2aae2b5b1e0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
  },
];

const Products = () => {
  const productsRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Scroll according to actual product card width
  const scrollProducts = (direction) => {
    const container = productsRef.current;

    if (!container) return;

    const firstCard = container.firstElementChild;

    if (!firstCard) return;

    const gap = parseFloat(
      window.getComputedStyle(container).columnGap
    ) || 0;

    const scrollAmount = firstCard.offsetWidth + gap;

    container.scrollBy({
      left:
        direction === "right"
          ? scrollAmount
          : -scrollAmount,
      behavior: "smooth",
    });
  };

  // Check whether products section is visible
  useEffect(() => {
    const container = productsRef.current;

    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  // Automatic Product Scrolling
  useEffect(() => {
    if (isPaused || !isVisible) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (reducedMotion.matches) return;

    const interval = setInterval(() => {
      const container = productsRef.current;

      if (!container || document.hidden) return;

      const maxScroll =
        container.scrollWidth - container.clientWidth;

      if (maxScroll <= 0) return;

      // Return to first product after reaching the end
      if (container.scrollLeft >= maxScroll - 5) {
        container.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        scrollProducts("right");
      }
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, isVisible]);

  return (
    <SectionWrapper id="products" padding="products" className="bg-surface-muted">
        <SectionHeading
          eyebrow="OUR PRODUCT PORTFOLIO"
          title="Explore Our Global Product Portfolio"
          description="Discover a diverse range of products sourced and supplied across international markets."
        />

        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onTouchCancel={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          {/* Navigation Buttons */}
          <Reveal
            variant="fade-up"
            distance={14}
            delay={0.15}
            duration={1.0}
            className="mt-10 mb-5 flex items-center justify-between"
          >
            <p className="text-sm font-medium text-gray-500">
              Explore our product range
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollProducts("left")}
                aria-label="Previous products"
                className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-gray-300 bg-white text-primary transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-white active:border-secondary active:bg-secondary active:text-white focus-visible:border-secondary focus-visible:bg-secondary focus-visible:text-white"
              >
                <ChevronLeft />
              </button>

              <button
                type="button"
                onClick={() => scrollProducts("right")}
                aria-label="Next products"
                className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full bg-primary text-white transition-all duration-300 hover:bg-secondary active:bg-secondary focus-visible:bg-secondary"
              >
                <ChevronRight />
              </button>
            </div>
          </Reveal>

          {/* Horizontal Products Scroll */}
          <div
            ref={productsRef}
            className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide scroll-smooth"
          >
            {products.map((product, index) => (
              <Reveal
                key={product.title}
                variant="scale"
                duration={1.05}
                delay={(index % 3) * 0.16}
                className="group relative h-[380px] min-w-[85%] snap-start overflow-hidden rounded-2xl bg-primary shadow-md sm:min-w-[48%] lg:min-w-[32%]"
              >
                {/* Background Image */}
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 group-active:scale-110"
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-navy-gradient via-navy-gradient/35 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100 group-active:opacity-100" />

                {/* Product Number */}
                <span className="absolute right-6 top-6 text-sm font-semibold tracking-widest text-white/80">
                  0{index + 1}
                </span>

                {/* Text Content */}
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <div className="mb-3 h-[3px] w-10 rounded-full bg-secondary transition-all duration-500 group-hover:w-16 group-active:w-16" />

                  <h3 className="text-2xl font-bold text-white">
                    {product.title}
                  </h3>

                  <p className="mt-3 max-w-[300px] text-sm leading-6 text-white/75">
                    {product.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-secondary">
                    Explore Product

                    <ArrowOutward className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-active:translate-x-1 group-active:-translate-y-1" />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <Reveal
          variant="fade-in"
          delay={0.2}
          duration={1.0}
          className="mt-2 flex items-center justify-center gap-2"
        >
          <span className="h-1 w-10 rounded-full bg-secondary" />

          <span className="text-xs font-medium tracking-wide text-gray-400">
            SCROLL TO EXPLORE
          </span>
        </Reveal>
    </SectionWrapper>
  );
};

export default Products;
