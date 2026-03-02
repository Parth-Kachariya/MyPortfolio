import { useEffect, useRef } from "react";
import anime from "animejs";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = anime.timeline({ easing: "easeOutExpo" });

    tl.add({
      targets: ".hero-greeting",
      opacity: [0, 1],
      translateX: [-30, 0],
      duration: 800,
      delay: 600,
    })
      .add({
        targets: ".hero-name",
        opacity: [0, 1],
        translateY: [40, 0],
        duration: 1000,
      }, "-=400")
      .add({
        targets: ".hero-title",
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
      }, "-=500")
      .add({
        targets: ".hero-desc",
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800,
      }, "-=400")
      .add({
        targets: ".hero-cta",
        opacity: [0, 1],
        translateY: [20, 0],
        scale: [0.9, 1],
        duration: 600,
        delay: anime.stagger(100),
      }, "-=400")
      .add({
        targets: ".hero-scroll",
        opacity: [0, 1],
        translateY: [10, 0],
        duration: 600,
      }, "-=200");
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0" style={{ background: "var(--gradient-glow)", opacity: 0.5 }} />
      <div className="absolute inset-0 bg-background/40" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24 w-full">
        <div className="max-w-3xl">
          <p className="hero-greeting opacity-0 font-mono text-primary text-sm mb-4 tracking-widest uppercase">
            Hello, I'm
          </p>
          <h1 className="hero-name opacity-0 text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4">
            Parth <span className="text-gradient">Kachariya</span>
          </h1>
          <h2 className="hero-title opacity-0 text-2xl md:text-3xl font-light text-muted-foreground mb-6">
            Frontend Developer & UI Engineer
          </h2>
          <p className="hero-desc opacity-0 text-muted-foreground max-w-xl text-lg leading-relaxed mb-10">
            I craft performant, accessible, and visually stunning web experiences
            using modern technologies. Turning ideas into pixel-perfect reality.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="hero-cta opacity-0 btn-primary">
              View Projects
            </a>
            <a href="#contact" className="hero-cta opacity-0 btn-outline">
              Get In Touch
            </a>
          </div>
        </div>
      </div>

      <div className="hero-scroll opacity-0 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
