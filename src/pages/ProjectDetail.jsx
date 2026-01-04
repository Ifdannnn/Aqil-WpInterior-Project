import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { projects } from '../data/projects';
import CTASection from '../components/common/CTASection';
import ScrollReveal from '../components/common/ScrollReveal';

const ProjectDetail = () => {
    const { id } = useParams();
    const project = projects.find(p => p.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!project) {
        return (
            <div className="h-screen flex flex-col items-center justify-center">
                <h2 className="text-3xl font-bold mb-4">Project Not Found</h2>
                <Link to="/portfolio" className="text-primary hover:underline">
                    Back to Portfolio
                </Link>
            </div>
        );
    }

    const currentIndex = projects.findIndex(p => p.id === project.id);
    const nextProject = projects[(currentIndex + 1) % projects.length];
    const prevProject = projects[(currentIndex - 1 + projects.length) % projects.length];

    /* ================= NAVIGATION COMPONENT ================= */
    const ProjectNavigation = ({ className = '' }) => (
        <div className={`grid grid-cols-3 items-center gap-2 md:gap-10 ${className}`}>

            {/* Arrow Left */}
            <Link
                to={`/portfolio/${prevProject.id}`}
                className="group flex justify-start gap-3 text-gray-400 hover:text-primary transition"
                aria-label="Previous Project"
            >
                <ArrowLeft size={22} className="text-dark group-hover:text-primary transition" />
                <span className="hidden md:inline text-sm font-medium text-dark transition-colors group-hover:text-primary truncate max-w-[100px] lg:max-w-[150px]">{prevProject.title}</span>
            </Link>

            {/* CTA Button */}
            <div className="flex justify-center">
                <Link
                    to="/portfolio"
                    className="
      px-6 md:px-8 py-2 rounded-full border border-gray-200 bg-light text-dark text-xs md:text-sm font-medium transition-all hover:border-primary hover:text-primary whitespace-nowrap shadow-sm text-center 
    "
                >
                    Lihat Semua Proyek
                </Link>
            </div>


            {/* Arrow Right */}
            <Link
                to={`/portfolio/${nextProject.id}`}
                className="group flex justify-end gap-3 text-gray-400 hover:text-primary transition"
                aria-label="Next Project"
            >
                <span className="hidden md:inline text-sm font-medium text-dark transition-colors group-hover:text-primary truncate max-w-[100px] lg:max-w-[150px]">{nextProject.title}</span>
                <ArrowRight size={22} className="text-dark group-hover:text-primary transition" />
            </Link>

        </div>
    );

    return (
        <>
            <Helmet>
                <title>{project.title} | Aqil WpInterior Portfolio</title>
                <meta name="description" content={project.description} />
            </Helmet>

            {/* ================= HERO ================= */}
            <div className="w-full h-[85vh] relative bg-dark">
                <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-60"
                />
                <ScrollReveal
                    className="absolute inset-0 flex flex-col justify-center items-center text-center p-4"
                    animation="fade-in"
                >
                    <span className="text-white/80 uppercase tracking-[0.2em] mb-4 text-sm font-medium border border-white/30 px-4 py-1 rounded-full">
                        {project.category}
                    </span>
                    <h1 className="text-4xl md:text-6xl font-light text-white mb-4 max-w-4xl">
                        {project.title}
                    </h1>
                    <p className="text-lg text-white/90">{project.location}</p>
                </ScrollReveal>
            </div>

            {/* ================= CONTENT ================= */}
            <section className="py-20 bg-light">
                <div className="container mx-auto px-4 md:px-8 max-w-4xl">
                    <ScrollReveal animation="fade-up">
                        <h2 className="text-3xl text-primary font-semibold mb-8">
                            Tentang Project
                        </h2>

                        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                            <p className="text-lg font-semibold text-dark">
                                {project.scope}
                            </p>

                            <p>{project.description}</p>
                            <p>{project.challenge}</p>
                            <p>{project.solution}</p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>


            <section className="pb-24 bg-light hidden lg:block">
                <div className="w-full px-4 md:px-8">
                    <ScrollReveal animation="fade-up">

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {project.gallery.map((img, idx) => (
                                <div
                                    key={idx}
                                    className="
              relative
              overflow-hidden
              group
              h-[320px] md:h-[420px] lg:h-[520px]
            "
                                >
                                    <img
                                        src={img}
                                        loading="lazy"
                                        decoding="async"
                                        className="
                w-full h-full object-cover
                transition-transform duration-700
                group-hover:scale-105
              "
                                    />

                                    {/* Subtle Overlay */}
                                    <div className="
              absolute inset-0
              bg-gradient-to-t
              from-black/30 via-transparent to-transparent
              opacity-60
              group-hover:opacity-80
              transition-opacity
            " />
                                </div>
                            ))}
                        </div>

                    </ScrollReveal>
                </div>
            </section>

            {/* ================= MOBILE SLIDER + NAV ================= */}
            <section className="lg:hidden py-12 bg-light">
                <div className="container mx-auto px-4">

                    <ScrollReveal animation="fade-up">
                        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-6">
                            {project.gallery.map((img, idx) => (
                                <div
                                    key={idx}
                                    className="relative min-w-[85%] snap-center flex-shrink-0
                                    rounded-lg overflow-hidden border border-primary/20"
                                >
                                    <img src={img} alt="" className="w-full h-64 object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                                </div>
                            ))}
                        </div>
                    </ScrollReveal>

                    <div className="mt-6">
                        <ProjectNavigation />
                    </div>

                </div>
            </section>

            {/* ================= DESKTOP NAV ================= */}
            <section className="hidden lg:block py-12 border-t border-accent bg-light">
                <div className="container mx-auto px-4 md:px-8">
                    <ProjectNavigation />
                </div>
            </section>

            <ScrollReveal animation="fade-up" delay={0.1}>
                <CTASection />
            </ScrollReveal>
        </>
    );
};

export default ProjectDetail;
