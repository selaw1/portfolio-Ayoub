import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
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

  const experiences = [
    {
      role: 'Laboratory Technician',
      company: 'Semex Canada Inc.',
      location: 'Guelph, ON',
      period: 'November 2024 - November 2025',
      type: 'Current',
      responsibilities: [
        'Executed semen processing protocols for bovine reproductive studies, including sample preparation, cryopreservation, and labeling in accordance with internal AX system procedures and biosecurity standards',
        'Prepared and sterilized culture media; regulated incubation conditions to maintain optimal viability of biological materials',
        'Operated centrifugation systems for sample separation with precise control over temperature and duration settings',
        'Performed flow cytometry to evaluate sperm quality, morphology, and viability, contributing to accurate sex sorting and fertility optimization',
        'Conducted slide preparation and microscopic evaluation for cytological and morphological assessments',
        'Utilized micropipettes, biosafety cabinets, and advanced laboratory instruments while ensuring full compliance with aseptic and sterile technique protocols',
        'Recorded and tracked all sample data using the AX system, maintaining high accuracy in procedural documentation and traceability',
        'Engaged in cross-functional team collaboration to enhance lab workflow efficiency and uphold internal quality standards'
      ]
    },
    {
      role: 'Laboratory Technician',
      company: 'BioLab',
      location: 'Amman, Jordan',
      period: 'January 2022 - March 2023',
      type: 'Laboratory',
      responsibilities: [
        'Prepared reagents, maintained equipment, and managed supplies to support laboratory operations',
        'Performed molecular, cytogenetic, and microbiology techniques to assist in research and diagnostics',
        'Trained junior technicians and interns in laboratory techniques and safety procedures, improving overall efficiency',
        'Managed sample submissions, data entry, and ensured data accuracy using MS Excel',
        'Assisted in resource allocation while adhering to budget requirements',
        'Maintained a sterile environment and operated a range of laboratory and decontamination equipment',
        'Collaborated on grant applications and equipment purchasing to optimize resources'
      ]
    },
    {
      role: 'Laboratory Intern',
      company: 'The Specialty Hospital',
      location: 'Amman, Jordan',
      period: 'July 2020 - September 2020',
      type: 'Internship',
      responsibilities: [
        'Assisted in laboratory processes related to molecular diagnostics and cytogenetic testing',
        'Trained medical interns in basic laboratory techniques, ensuring adherence to safety standards',
        'Supported daily lab tasks including sample preparation, equipment maintenance, and documentation',
        'Contributed to a safe working environment by following established safety protocols and ensuring proper organization'
      ]
    },
    {
      role: 'Volunteer Research Internship',
      company: 'Jordan University of Science and Technology',
      location: 'Amman, Jordan',
      period: 'January 2020 - April 2020',
      type: 'Research',
      responsibilities: [
        'Conducted experiments on gene mutations using molecular and cytogenetic techniques such as PCR, karyotyping, and electrophoresis',
        'Assisted in preparing grant applications and research proposals for future lab funding',
        'Analyzed genomic data and presented findings at research meetings and conferences',
        'Worked under the supervision of Prof. Nizar Harfeil, Department of Biotechnology and Genetics'
      ]
    }
  ];

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-20 lg:py-32 bg-white dark:bg-brand-black overflow-hidden transition-colors"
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
            Professional <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-accent to-brand-secondary">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Hands-on experience in research laboratories and biotechnology applications
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div
              key={i}
              ref={(el) => { cardsRef.current[i] = el; }}
              className="relative group"
            >
              {/* Timeline connector */}
              {i !== experiences.length - 1 && (
                <div className="absolute left-6 top-20 bottom-0 w-px bg-border group-hover:bg-primary/30 transition-colors hidden md:block" style={{ transform: 'translateY(2rem)' }} />
              )}

              <div className="relative bg-card border border-border rounded-2xl p-6 lg:p-8 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500">
                {/* Timeline dot */}
                <div className="absolute -left-3 top-8 w-6 h-6 rounded-full bg-primary border-4 border-background hidden md:block group-hover:scale-125 transition-transform" />

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-3 mb-2">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                        <Briefcase className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl lg:text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                          {exp.role}
                        </h3>
                        <p className="text-base lg:text-lg text-primary font-semibold">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground ml-15">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Responsibilities */}
                <div className="space-y-3 ml-15">
                  {exp.responsibilities.map((resp, j) => (
                    <div key={j} className="flex items-start gap-3 group/item">
                      <ChevronRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5 group-hover/item:translate-x-1 transition-transform" />
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {resp}
                      </p>
                    </div>
                  ))}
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
