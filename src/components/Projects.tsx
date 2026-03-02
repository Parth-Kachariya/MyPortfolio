import { useEffect, useRef } from "react";
import anime from "animejs";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "BorrowLoanCompany",
    tags: ["HTML", "CSS"],
    color: "from-primary/20 to-primary/5",
    github: "https://github.com/Parth-Kachariya/Mq_Borrow-Loan-company-Website_9_10_Parth_Kachariya_8019-",
    live: "https://mq-borrow-loan-company-website-9-10.vercel.app/",
  },
  {
    title: "Sandbox",
    tags: ["HTML", "CSS"],
    color: "from-primary/15 to-primary/5",
    github: "https://github.com/Parth-Kachariya/Css_Sandbox_9_10_Parth_Kachariya_8019",
    live: "https://css-sandbox-9-10-parth-kachariya-80.vercel.app/",
  },
  {
    title: "Beker Website",
    tags: ["HTML", "CSS", "Bootstrap"],
    color: "from-primary/20 to-primary/5",
    github: "https://github.com/Parth-Kachariya/bootstrap_beker-Website_9_10_Parth_Kachariya_8019",
    live: "https://bootstrap-beker-website-9-10-parth.vercel.app/",
  },
  {
    title: "Counter App",
    tags: ["React Js", "Tailwind CSS"],
    color: "from-primary/15 to-primary/5",
    github: "https://github.com/Parth-Kachariya/React_js_Lecture_6_7_Parth_Kachariya_8019/tree/main/React_Js_LMS_Projects/project-1-Counter",
    live: "https://react-js-lecture-6-7-parth-kachariy.vercel.app/",
  },
];

const Projects = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: ".projects-header",
              opacity: [0, 1],
              translateY: [30, 0],
              duration: 800,
              easing: "easeOutExpo",
            });

            anime({
              targets: ".project-item",
              opacity: [0, 1],
              translateY: [50, 0],
              delay: anime.stagger(200, { start: 400 }),
              duration: 1000,
              easing: "easeOutExpo",
            });

            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="section-padding">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="projects-header opacity-0 text-center mb-16">
          <p className="font-mono text-primary text-sm mb-3 uppercase tracking-widest">
            Portfolio
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="project-item opacity-0 project-card group bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
            >
              {/* Top Gradient Box */}
              <div
                className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center`}
              >
                <span className="font-mono text-primary/60 text-6xl font-bold">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  {/* Icons */}
                  <div className="flex gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                    </a>

                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-5 h-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-xs text-primary/80 bg-primary/10 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
