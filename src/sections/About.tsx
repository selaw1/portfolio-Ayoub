import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Microscope, Dna, FlaskConical, Brain, Zap, Target, Award, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const academicRef = useRef<HTMLDivElement>(null);
  const expertiseRef = useRef<HTMLDivElement>(null);

  const academicHighlights = [
    { icon: BookOpen, title: 'Academic Excellence', desc: 'Strong foundation in biological sciences and genetic engineering principles' },
    { icon: Microscope, title: 'Laboratory Proficiency', desc: 'Extensive hands-on experience with advanced laboratory techniques and equipment' },
    { icon: Brain, title: 'Analytical Thinking', desc: 'Skilled in data analysis, problem-solving, and scientific research methodologies' },
    { icon: Target, title: 'Research-Oriented', desc: 'Passionate about innovative research in molecular biology and biotechnology' },
  ];

  const expertiseHighlights = [
    { icon: Dna, title: 'Molecular Biology', desc: 'Expert in DNA/RNA analysis, PCR, gel electrophoresis, and gene expression studies' },
    { icon: FlaskConical, title: 'Biochemistry', desc: 'Proficient in protein purification, enzyme assays, and biochemical analysis techniques' },
    { icon: Microscope, title: 'Cellular Analysis', desc: 'Skilled in cell culture, microscopy, and cellular characterization methods' },
    { icon: Zap, title: 'Biotechnology', desc: 'Knowledge in genetic engineering, cloning, and bioinformatics applications' },
  ];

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

      // Academic section
      ScrollTrigger.create({
        trigger: academicRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(
            academicRef.current,
            { opacity: 0, x: -50 },
            { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }
          );
        },
        once: true
      });

      // Expertise section
      ScrollTrigger.create({
        trigger: expertiseRef.current,
        start: 'top 75%',
        onEnter: () => {
          gsap.fromTo(
            expertiseRef.current,
            { opacity: 0, x: 50 },
            { opacity: 1, x: 0, duration: 0.9, ease: 'power3.out' }
          );
        },
        once: true
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);


  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white dark:bg-brand-black overflow-hidden transition-colors"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.01]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, hsl(var(--primary)) 2px, transparent 2px)`,
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <h2 
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-6"
          >
            About <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-brand-secondary">Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about advancing biotechnology and genetic engineering through innovative research and scientific excellence
          </p>
        </div>

        {/* Split Design - Academic & Expertise */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* ACADEMIC SECTION */}
          <div 
            ref={academicRef}
            className="relative group flex"
          >
            {/* Card */}
            <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-3xl p-8 lg:p-10 border border-primary/20 hover:border-primary/40 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 w-full">{/* Content */}
              
              {/* Icon Badge */}
              <div className="absolute -top-6 left-8 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <div className="pt-6 space-y-6">
                <div>
                  <h3 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">
                    Academic Background
                  </h3>
                  <div className="flex items-center gap-2 text-primary font-semibold">
                    <Award className="w-5 h-5" />
                    <span>Scientific Excellence</span>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed text-base lg:text-lg">
                  With a strong foundation in Biotechnology and Genetic Engineering, I am dedicated to advancing scientific knowledge and contributing to innovative research in molecular biology, genetic analysis, and biotechnological applications.
                </p>

                {/* Highlights Grid */}
                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  {academicHighlights.map((item, i) => (
                    <div 
                      key={i}
                      className="flex gap-3 p-4 rounded-xl bg-white/60 dark:bg-brand-dark-gray/60 border border-border hover:border-primary/50 transition-all duration-300 hover:translate-x-1"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm mb-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Focus Areas */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <Dna className="w-6 h-6 mx-auto mb-2 text-primary" />
                    <div className="text-xs text-muted-foreground">Genetics</div>
                  </div>
                  <div className="text-center">
                    <Microscope className="w-6 h-6 mx-auto mb-2 text-accent" />
                    <div className="text-xs text-muted-foreground">Microbiology</div>
                  </div>
                  <div className="text-center">
                    <FlaskConical className="w-6 h-6 mx-auto mb-2 text-brand-secondary" />
                    <div className="text-xs text-muted-foreground">Biochemistry</div>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-full"></div>
            </div>
          </div>

          {/* EXPERTISE SECTION */}
          <div 
            ref={expertiseRef}
            className="relative group flex"
          >
            {/* Card */}
            <div className="relative bg-gradient-to-br from-accent/5 to-brand-secondary/5 dark:from-accent/10 dark:to-brand-secondary/10 rounded-3xl p-8 lg:p-10 border border-accent/20 hover:border-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/20 w-full">
              
              {/* Icon Badge */}
              <div className="absolute -top-6 left-8 w-16 h-16 bg-gradient-to-br from-accent to-brand-secondary rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Microscope className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <div className="pt-6 space-y-6">
                <div>
                  <h3 className="text-3xl lg:text-4xl font-serif font-bold text-foreground mb-2">
                    Technical Expertise
                  </h3>
                  <div className="flex items-center gap-2 text-accent font-semibold">
                    <FlaskConical className="w-5 h-5" />
                    <span>Laboratory & Research Skills</span>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed text-base lg:text-lg">
                  Equipped with comprehensive technical skills spanning molecular biology techniques, cellular analysis, biochemical assays, and genetic engineering methodologies. Committed to precision, accuracy, and innovation in scientific research.
                </p>

                {/* Highlights Grid */}
                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  {expertiseHighlights.map((item, i) => (
                    <div 
                      key={i}
                      className="flex gap-3 p-4 rounded-xl bg-white/60 dark:bg-brand-dark-gray/60 border border-border hover:border-accent/50 transition-all duration-300 hover:translate-x-1"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-brand-secondary flex items-center justify-center">
                          <item.icon className="w-5 h-5 text-white" />
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm mb-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Techniques */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-accent">PCR</div>
                    <div className="text-xs text-muted-foreground">DNA Amplification</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-brand-secondary">ELISA</div>
                    <div className="text-xs text-muted-foreground">Immunoassays</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl lg:text-3xl font-bold text-primary">CRISPR</div>
                    <div className="text-xs text-muted-foreground">Gene Editing</div>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-accent/10 to-transparent rounded-tl-full"></div>
            </div>
          </div>
        </div>

        {/* Bottom Quote */}
        <div className="mt-16 lg:mt-20 text-center">
          <blockquote className="text-xl lg:text-2xl font-serif italic text-muted-foreground max-w-3xl mx-auto">
            "Science is not only a discipline of reason but also one of romance and passion."
          </blockquote>
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-primary/10 rounded-tr-3xl" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-accent/10 rounded-bl-3xl" />
    </section>
  );
}
