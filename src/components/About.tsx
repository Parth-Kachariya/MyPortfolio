import { useEffect, useRef } from "react";
import anime from "animejs";

const stats = [
  { value: "-", label: "Fresher" },
  { value: "8+", label: "Projects Completed" }
];

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: ".about-content",
              opacity: [0, 1],
              translateY: [40, 0],
              duration: 1000,
              easing: "easeOutExpo",
            });
            anime({
              targets: ".stat-item",
              opacity: [0, 1],
              translateY: [30, 0],
              delay: anime.stagger(150, { start: 300 }),
              duration: 800,
              easing: "easeOutExpo",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="about-content opacity-0">
            <p className="font-mono text-primary text-sm mb-3 uppercase tracking-widest">About Me</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Building the web, <span className="text-gradient">one pixel</span> at a time
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm a passionate frontend developer with 5+ years of experience creating
              beautiful, performant, and accessible web applications. I specialize in
              React.js ecosystem and modern CSS architectures.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              When I'm not coding, you'll find me exploring new design trends,
              contributing to open-source projects, or mentoring aspiring developers.
              I believe in writing clean, maintainable code that scales.
            </p>
            <a href="#contact" className="btn-outline inline-block">
              Let's Talk
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="stat-item opacity-0 card-elevated p-6 text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.value}</p>
                <p className="text-sm text-muted-foreground font-mono">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
