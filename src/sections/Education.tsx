import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, BookOpen, Award, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline animation
      ScrollTrigger.create({
        trigger: headlineRef.current,
        start: 'top 80%',
        onEnter: () => {
          gsap.fromTo(
            headlineRef.current,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
          );
        },
        once: true
      });

      // Cards stagger
      cardsRef.current.forEach((card, i) => {
        if (card) {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                card,
                { opacity: 0, x: i % 2 === 0 ? -30 : 30 },
                { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out', delay: i * 0.1 }
              );
            },
            once: true
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const education = [
    {
      degree: 'Bachelor of Science',
      field: 'Biotechnology and Genetic Engineering',
      institution: 'University',
      period: '2020 - 2024',
      description: 'Comprehensive study of molecular biology, genetic engineering, biochemistry, and biotechnological applications with hands-on laboratory experience.',
      highlights: [
        'Advanced Molecular Biology',
        'Genetic Engineering Techniques',
        'Biochemistry & Cell Biology',
        'Bioinformatics & Data Analysis'
      ]
    }
  ];

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-secondary/30 dark:bg-brand-dark-gray/50 overflow-hidden transition-colors"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.01]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 2px, transparent 2px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-brand-secondary">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Academic foundation in biotechnology and genetic engineering
          </p>
        </div>

        {/* Education Cards */}
        <div className="space-y-6">
          {education.map((edu, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="relative group"
            >
              <div className="relative bg-card border border-border rounded-2xl p-8 lg:p-10 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                {/* Icon Badge */}
                <div className="absolute -top-6 left-8 w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>

                <div className="pt-4 space-y-4">
                  {/* Header */}
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-serif font-bold text-foreground mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-lg text-primary font-semibold mb-2">
                      {edu.field}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        <span>{edu.institution}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{edu.period}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {edu.description}
                  </p>

                  {/* Highlights */}
                  <div className="grid sm:grid-cols-2 gap-3 pt-4">
                    {edu.highlights.map((highlight, j) => (
                      <div
                        key={j}
                        className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/10"
                      >
                        <Award className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-foreground">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative element */}
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-primary/5 to-transparent rounded-tl-full -z-10" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-primary/10 rounded-tl-3xl" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-accent/10 rounded-br-3xl" />
    </section>
  );
}
