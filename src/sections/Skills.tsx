import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Dna, Microscope, FlaskConical, Database, TestTube, Beaker, Binary } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const categoriesRef = useRef<(HTMLDivElement | null)[]>([]);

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

      // Categories stagger
      categoriesRef.current.forEach((category, i) => {
        if (category) {
          ScrollTrigger.create({
            trigger: category,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                category,
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.5)', delay: i * 0.1 }
              );
            },
            once: true
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillCategories = [
    {
      icon: Dna,
      title: 'Molecular Biology',
      color: 'from-primary to-accent',
      skills: [
        'DNA/RNA Extraction & Purification',
        'PCR & qPCR',
        'Gel Electrophoresis',
        'Gene Cloning',
        'DNA Sequencing',
        'Southern/Northern Blotting'
      ]
    },
    {
      icon: Microscope,
      title: 'Cellular & Microbiology',
      color: 'from-accent to-brand-secondary',
      skills: [
        'Cell Culture Techniques',
        'Microscopy (Light & Fluorescence)',
        'Bacterial & Fungal Culture',
        'Aseptic Techniques',
        'Cell Viability Assays',
        'Microbiological Analysis'
      ]
    },
    {
      icon: FlaskConical,
      title: 'Biochemistry',
      color: 'from-brand-secondary to-primary',
      skills: [
        'Protein Purification',
        'Enzyme Assays',
        'Chromatography (HPLC, GC)',
        'Spectrophotometry',
        'Western Blotting',
        'ELISA'
      ]
    },
    {
      icon: TestTube,
      title: 'Genetic Engineering',
      color: 'from-primary to-accent',
      skills: [
        'CRISPR-Cas9 Gene Editing',
        'Plasmid Construction',
        'Transformation Techniques',
        'Gene Expression Analysis',
        'Mutagenesis',
        'Recombinant DNA Technology'
      ]
    },
    {
      icon: Database,
      title: 'Bioinformatics',
      color: 'from-accent to-brand-secondary',
      skills: [
        'Sequence Analysis (BLAST, NCBI)',
        'Phylogenetic Analysis',
        'Protein Structure Prediction',
        'Genomic Data Analysis',
        'Statistical Analysis',
        'Database Management'
      ]
    },
    {
      icon: Beaker,
      title: 'Laboratory Management',
      color: 'from-brand-secondary to-primary',
      skills: [
        'Lab Safety & Protocols',
        'Equipment Maintenance',
        'Quality Control',
        'Documentation & Record Keeping',
        'Inventory Management',
        'Good Laboratory Practice (GLP)'
      ]
    }
  ];

  return (
    <section
      id="skills"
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
            className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-4"
          >
            Laboratory & Research <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-brand-secondary">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive laboratory techniques and scientific methodologies
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, i) => (
            <div
              key={i}
              ref={(el) => { categoriesRef.current[i] = el; }}
              className="relative group"
            >
              <div className="relative h-full bg-card border border-border rounded-2xl p-6 lg:p-8 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-7 h-7 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl lg:text-2xl font-serif font-bold text-foreground mb-4">
                  {category.title}
                </h3>

                {/* Skills List */}
                <ul className="space-y-2.5">
                  {category.skills.map((skill, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-2 text-sm text-muted-foreground group/item hover:text-foreground transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0 group-hover/item:scale-150 transition-transform" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>

                {/* Decorative element */}
                <div className={`absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl ${category.color} opacity-5 rounded-tl-full -z-10 group-hover:opacity-10 transition-opacity`} />
              </div>
            </div>
          ))}
        </div>

        {/* Software/Tools Section */}
        <div className="mt-16 lg:mt-20 p-8 lg:p-10 bg-gradient-to-br from-primary/5 to-accent/5 dark:from-primary/10 dark:to-accent/10 rounded-2xl border border-primary/20">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Binary className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-foreground mb-2">
              Software & Tools
            </h3>
            <p className="text-sm text-muted-foreground">
              Proficient in various laboratory and analytical software
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Microsoft Office Suite',
              'ImageJ',
              'PyMOL',
              'MEGA',
              'SnapGene',
              'GraphPad Prism',
              'R / Python (Basic)',
              'ChemDraw',
              'SPSS',
              'EndNote'
            ].map((tool, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-white/60 dark:bg-brand-dark-gray/60 border border-border rounded-full text-sm font-medium text-foreground hover:border-primary/50 hover:shadow-md transition-all duration-300"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-primary/10 rounded-tr-3xl" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-accent/10 rounded-bl-3xl" />
    </section>
  );
}
