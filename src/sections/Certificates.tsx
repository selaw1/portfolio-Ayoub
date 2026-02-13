import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certificates = [
  {
    title: 'Laboratory Safety & Biosafety Certification',
    issuer: 'Laboratory Safety Institute',
    date: 'March 2023',
    description: 'Comprehensive training in laboratory safety protocols, biosafety levels, hazardous materials handling, and emergency procedures.',
    featured: true,
  },
  {
    title: 'Molecular Biology Techniques Workshop',
    issuer: 'International Molecular Biology Institute',
    date: 'July 2023',
    description: 'Advanced hands-on training in PCR, gel electrophoresis, DNA sequencing, and gene cloning techniques.',
    featured: true,
  },
  {
    title: 'Bioinformatics & Data Analysis Certificate',
    issuer: 'Bioinformatics Academy',
    date: 'November 2022',
    description: 'Training in sequence analysis, phylogenetic studies, protein structure prediction, and genomic data interpretation.',
    featured: true,
  },
  {
    title: 'Good Laboratory Practice (GLP) Certification',
    issuer: 'Quality Assurance Institute',
    date: 'January 2023',
    description: 'Certification in GLP principles, documentation standards, quality control, and regulatory compliance.',
  },
  {
    title: 'Cell Culture Techniques Certification',
    issuer: 'Cell Biology Training Center',
    date: 'September 2022',
    description: 'Specialized training in mammalian cell culture, aseptic techniques, cell line maintenance, and contamination prevention.',
  },
  {
    title: 'CRISPR-Cas9 Gene Editing Workshop',
    issuer: 'Genetic Engineering Institute',
    date: 'May 2023',
    description: 'Introduction to CRISPR-Cas9 technology, guide RNA design, gene knockout techniques, and applications.',
  },
  {
    title: 'Protein Analysis & Purification Course',
    issuer: 'Biochemistry Research Center',
    date: 'February 2022',
    description: 'Training in protein extraction, chromatography techniques, SDS-PAGE, Western blotting, and enzyme assays.',
  },
  {
    title: 'Scientific Writing & Research Communication',
    issuer: 'Academic Publishing Institute',
    date: 'August 2023',
    description: 'Professional development in scientific writing, research paper structure, data presentation, and publication ethics.',
  },
];

export default function Certificates() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const scrollTriggers: ScrollTrigger[] = [];

      // Headline
      scrollTriggers.push(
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
        })
      );

      // Certificate cards
      cardsRef.current.forEach((card, i) => {
        if (card) {
          scrollTriggers.push(
            ScrollTrigger.create({
              trigger: card,
              start: 'top 85%',
              onEnter: () => {
                gsap.fromTo(
                  card,
                  { opacity: 0, y: 50, rotateX: 10 },
                  { opacity: 1, y: 0, rotateX: 0, duration: 0.6, ease: 'power3.out', delay: i * 0.08 }
                );
              },
              once: true
            })
          );
        }
      });

      return () => {
        scrollTriggers.forEach(st => st.kill());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="certificates"
      ref={sectionRef}
      className="relative py-24 lg:py-32 bg-gradient-to-b from-brand-light-bg/30 to-background dark:from-brand-dark-gray dark:to-brand-black overflow-hidden transition-colors"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 
            ref={headlineRef}
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4"
          >
            Certifications & <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">Credentials</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Professional certifications and specialized training in biotechnology, molecular biology, and laboratory techniques
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className={`group relative p-6 bg-card border-2 rounded-xl transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                cert.featured 
                  ? 'border-primary/50 bg-gradient-to-br from-card to-primary/5' 
                  : 'border-border hover:border-primary/30'
              }`}
            >
              {/* Featured Badge */}
              {cert.featured && (
                <div className="absolute -top-3 -right-3 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold rounded-full shadow-lg">
                  Featured
                </div>
              )}

              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                cert.featured ? 'bg-primary/20' : 'bg-primary/10'
              } group-hover:scale-110 transition-transform`}>
                <Award className={`w-7 h-7 ${cert.featured ? 'text-primary' : 'text-primary'}`} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {cert.title}
              </h3>

              {/* Issuer and Date */}
              <div className="space-y-1 mb-4">
                <p className="text-sm font-semibold text-primary">{cert.issuer}</p>
                <p className="text-xs text-muted-foreground">{cert.date}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {cert.description}
              </p>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
