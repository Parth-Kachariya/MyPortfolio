import { useEffect, useRef, useState } from "react";
import anime from "animejs";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    anime({
      targets: ".nav-item",
      opacity: [0, 1],
      translateY: [-20, 0],
      delay: anime.stagger(100, { start: 300 }),
      easing: "easeOutExpo",
      duration: 800,
    });

    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/80 backdrop-blur-xl border-b border-border" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12 py-5">
        <a href="#" className="nav-item font-black opacity-0 font-mono text-primary font-bold text-xl tracking-tight">
          {"PARTH"}
        </a>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="nav-item opacity-0 nav-link">
              {item.label}
            </a>
          ))}
        </div>
        <a href="#contact" className="nav-item opacity-0 btn-primary text-xs py-2 px-5">
          Hire Me
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
