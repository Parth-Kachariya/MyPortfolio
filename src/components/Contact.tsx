import { useEffect, useRef } from "react";
import anime from "animejs";
import { Mail, MapPin, Github, Linkedin, Twitter, icons } from "lucide-react";


const Contact = () => {

  const link=[
    {
      icon:Github,
      url:"https://github.com/Parth-Kachariya"
    },
    {
      icon:Linkedin,
      url:"https://www.linkedin.com/in/parth-kachariya-009273312/"
    },

  ]
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            anime({
              targets: ".contact-content",
              opacity: [0, 1],
              translateY: [40, 0],
              delay: anime.stagger(150),
              duration: 1000,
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
    <section id="contact" ref={sectionRef} className="section-padding bg-card/50">
      <div className="max-w-4xl mx-auto text-center">
        <div className="contact-content opacity-0">
          <p className="font-mono text-primary text-sm mb-3 uppercase tracking-widest">Get In Touch</p>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let's Build Something <span className="text-gradient">Amazing</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            I'm always interested in hearing about new projects and opportunities.
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </div>

        <div className="contact-content opacity-0 flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-4 h-4 text-primary" />
            <span className="font-mono text-sm">parthkachariya668@gmail.com</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="font-mono text-sm">Surat Gujrat</span>
          </div>
        </div>

        <div className="contact-content opacity-0">
          <a href="mailto:alex@devportfolio.com" className="btn-primary inline-block mb-12">
            Say Hello
          </a>
        </div>

        <div className="contact-content opacity-0 flex items-center justify-center gap-6">
          {link.map((Icon, i) => (
            <a
              key={i}
              href={Icon.url}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300"
            >
              <Icon.icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
