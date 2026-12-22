import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Button from "../common/Button";
import Container from "../common/Container";
import { EASE_OUT_CORPORATE } from "../common/motionConfig";
import { Reveal } from "../common/MotionPrimitives";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Services", href: "#services" },
  { name: "Global Network", href: "#global-network" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-white shadow-sm">
   
      <Container className="max-w-360! mx-auto! flex h-19 items-center justify-between">

        <Reveal
          as="a"
          href="#home"
          variant="fade-in"
          duration={0.85}
          immediate
          className="flex shrink-0 touch-manipulation items-center gap-2.5"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary">
            <span className="text-3xl font-extrabold text-secondary">N</span>
          </div>

          <div className="flex flex-col">
            <span className="text-2xl font-extrabold leading-none tracking-widest text-primary">
              NEON
            </span>

            <span className="mt-1 text-[9px] font-semibold tracking-[3px] text-primary">
              GLOBAL TRADE
            </span>
          </div>
        </Reveal>

  
        <Reveal
          as="nav"
          variant="fade-down"
          distance={10}
          duration={0.85}
          delay={0.08}
          immediate
          className="hidden items-center justify-center gap-7 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-heading touch-manipulation transition-colors duration-300 hover:text-secondary active:text-secondary focus-visible:text-secondary"
            >
              {link.name}
            </a>
          ))}
        </Reveal>

       
        <Reveal
          variant="fade-down"
          distance={10}
          duration={0.85}
          delay={0.16}
          immediate
          className="hidden shrink-0 lg:block"
        >
          <Button href="#contact">Request a Quote →</Button>
        </Reveal>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="touch-manipulation p-2 text-2xl text-primary lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </Container>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.38, ease: EASE_OUT_CORPORATE }}
            className="border-t border-border bg-white shadow-lg lg:hidden"
          >
            <Container className="max-w-360! flex flex-col gap-5 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-heading touch-manipulation transition-colors hover:text-secondary active:text-secondary focus-visible:text-secondary"
                >
                  {link.name}
                </a>
              ))}

              <Button
                href="#contact"
                className="w-full"
                onClick={() => setMenuOpen(false)}
              >
                Request a Quote →
              </Button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
