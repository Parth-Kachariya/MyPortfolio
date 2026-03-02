import { useEffect, useRef } from "react";
import anime from "animejs";

const skillCategories = [
  {
    title: "Frontend",
    skills: ["HTML", "CSS", "Javascript", "Reactjs", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Animation",
    skills: ["Anime.js", "Framer Motion", "GSAP", "CSS Animations", "Three.js"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Vite", "Figma", "Webpack"],
  },
  {
    title: "Other",
    skills: ["Notion", "GoogleSheet"],
  },
];

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: ".skills-header",
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 800,
              easing: "easeOutExpo",
            });
            anime({
              targets: ".skill-category",
              opacity: [0, 1],
              translateY: [40, 0],
              delay: anime.stagger(200, { start: 300 }),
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
    <section id="skills" ref={sectionRef} className="section-padding bg-card/50">
      <div className="max-w-7xl mx-auto">
        <div className="skills-header opacity-0 text-center mb-16">
          <p className="font-mono text-primary text-sm mb-3 uppercase tracking-widest">What I Do</p>
          <h2 className="text-3xl md:text-4xl font-bold">
            My <span className="text-gradient">Tech Stack</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-category opacity-0 card-elevated p-6">
              <h3 className="font-mono text-primary text-sm uppercase tracking-widest mb-5 pb-3 border-b border-border">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
