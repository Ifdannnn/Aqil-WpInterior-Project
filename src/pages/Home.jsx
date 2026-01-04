import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import CTASection from '../components/common/CTASection';
import ScrollReveal from '../components/common/ScrollReveal';
import Testimonials from "../components/section/testimonialSection";
import { homeData } from '../data/home';
import { siteConfig } from '../config/site';
import SectionBackground from '../data/BackgroundScroll.jsx';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useState } from 'react';
import { useEffect } from 'react';

const GallerySlider = ({ images }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    // ===== PRELOAD IMAGE (INTI PERBAIKAN) =====
    useEffect(() => {
        if (!images || images.length === 0) return;

        const preloadImage = (src) => {
            const img = new Image();
            img.src = src;
        };

        const nextIndex = (currentIndex + 1) % images.length;
        const prevIndex = (currentIndex - 1 + images.length) % images.length;

        preloadImage(images[nextIndex]);
        preloadImage(images[prevIndex]);
    }, [currentIndex, images]);

    // Tetap render 3 image (SAMA PERSIS)
    const getVisibleImages = () => {
        const visible = [];
        for (let i = 0; i < 3; i++) {
            visible.push(images[(currentIndex + i) % images.length]);
        }
        return visible;
    };

    return (
        <div className="relative pb-12 group/slider">
            {/* Side Navigation */}
            <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 text-primary opacity-0 group-hover/slider:opacity-100 transition-all duration-300 hover:scale-125 hover:text-white md:left-4"
            >
                <ChevronLeft size={40} strokeWidth={1.5} />
            </button>

            <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 text-primary opacity-0 group-hover/slider:opacity-100 transition-all duration-300 hover:scale-125 hover:text-white md:right-4"
            >
                <ChevronRight size={40} strokeWidth={1.5} />
            </button>

            {/* Images Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {getVisibleImages().map((img, idx) => (
                    <motion.div
                        key={idx}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className={`relative h-[280px] overflow-hidden rounded-sm shadow-xl ${idx > 0 ? "hidden md:block" : ""
                            }`}
                    >
                        <img
                            src={img}
                            alt={`Gallery ${currentIndex + idx}`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                    </motion.div>
                ))}
            </div>

            {/* Dots Navigation */}
            <div className="flex justify-center gap-3 mt-10 absolute bottom-0 left-1/2 -translate-x-1/2">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                            ? "bg-primary scale-125"
                            : "bg-dark/20 hover:bg-dark/40"
                            }`}
                    />
                ))}
            </div>
        </div>
    );
};

const Home = () => {
    return (
        <>
            <Helmet>
                <title>{siteConfig.meta.title}</title>
                <meta name="description" content={siteConfig.meta.description} />
            </Helmet>

            {/* Hero Section */}
            <ScrollReveal animation="fade-in">
                <section className="relative min-h-screen w-full overflow-hidden isolate">

                    {/* Background */}
                    <div className="absolute inset-0 z-0 ">
                        <SectionBackground src={homeData.hero.bgImage} opacity="opacity-100">
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/95 via-black/60 to-black/80 z-10" />
                        </SectionBackground>

                    </div>

                    {/* Content */}
                    <div className="relative z-20 container mx-auto px-6 pt-32 pb-24 text-center flex flex-col items-center min-h-screen max-w-7xl mb-6">
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, ease: "easeOut" }}
                            className="max-w-2xl"
                        >
                            <span className="inline-block mb-5 text-[18px] tracking-[0.3em] text-primary font-body">
                                {homeData.hero.badge}
                            </span>

                            {/*headline*/}
                            <div className="space-y-2 md:space-y-4 mb-6">
                                <h1 className="text-4xl md:text-5xl lg:text-6xl font-body font-normal text-light leading-tight tracking-wide">
                                    {homeData.hero.headline.line1}
                                </h1>
                            </div>

                            {/* Description - Menggunakan Light Gray dengan opacity untuk kesan minimalis */}
                            <p className="text-base font-sans md:text-xl text-gray/80 mb-10 leading-relaxed max-w-2xl font-light">
                                {homeData.hero.description}
                            </p>

                            {/* CTA */}
                            <div className="item-center justify-center flex flex-col sm:flex-row gap-4">
                                {homeData.hero.cta.map((cta, index) => (
                                    <Button
                                        key={index}
                                        to={cta.link}
                                        variant={cta.variant}
                                        className={cta.variant === 'primary' ? 'shadow-lg shadow-primary/20' : 'border-light/20 text-light'}
                                    >
                                        {cta.text}
                                    </Button>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                    {/* Tambahkan ini di dalam section Hero, setelah div "Content" */}
                    <div className="mt-16">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1 }}
                            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
                        >
                            <span className="text-[10px] uppercase tracking-[0.3em] text-light/50 font-body">
                                Scroll
                            </span>
                            {/* Garis Vertikal Animasi */}
                            <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent relative overflow-hidden">
                                <motion.div
                                    animate={{ y: [0, 48] }}
                                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                                    className="absolute top-0 left-0 w-full h-1/2 bg-primary"
                                />
                            </div>
                        </motion.div>
                    </div>

                    {/* Scroll Indicator Removed */}
                </section>
            </ScrollReveal>

            {/* Intro & Gallery Section */}
            <section className="bg-light py-20 relative z-20">
                <div className="container mx-auto px-6">
                    {/* Header & Stats */}
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-16 items-start">
                        {/* Headline */}
                        <div className="flex-1">
                            <h2 className="text-4xl md:text-5xl lg:text-6xl font-body text-dark leading-tight">
                                {homeData.introGallery.headline}
                            </h2>
                        </div>

                        {/* Description & Stats */}
                        <div className="flex-1">
                            <p className="text-gray-600 font-sans text-lg leading-relaxed mb-10 font-light">
                                {homeData.introGallery.description}
                            </p>

                            <div className="flex gap-16">
                                {homeData.introGallery.stats.map((stat, index) => (
                                    <div key={index}>
                                        <h3 className="text-primary text-5xl md:text-6xl font-sans font-bold mb-2">
                                            {stat.value}
                                        </h3>
                                        <p className="text-dark font-sans text-lg font-normal">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Gallery Slider */}
                    <GallerySlider images={homeData.introGallery.gallery} />
                </div>
            </section>

            {/* AboutMini Section */}
            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="py-20 md:py-32 bg-light">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="flex flex-col lg:flex-row items-center gap-16">
                            <div className="w-full lg:w-1/2 md:hidden">
                                <span className="inline-block py-1 px-4 border border-primary/20 bg-primary/5 rounded-full text-primary text-[10px] tracking-[0.3em] uppercase mb-6 font-body">
                                    {homeData.about.badge}
                                </span>
                                <h2 className="text-4xl md:text-5xl font-body font-normal text-dark mb-8 leading-tight tracking-tight">
                                    {homeData.about.headline.normal} <span className="text-primary font-body font-normal">{homeData.about.headline.highlight}</span>
                                </h2>
                            </div>
                            {/* Image Side */}
                            <div className="w-full lg:w-1/2 relative">
                                <div className="relative z-10">
                                    <img
                                        src={homeData.about.image}
                                        alt={homeData.about.alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-[500px] object-cover rounded-sm shadow-2xl brightness-90 group-hover:brightness-100 transition-all duration-500"
                                    />
                                </div>
                                {/* Dekorasi menggunakan perpaduan Primary (Gold) dan Secondary (Cyan) transparan */}
                                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-secondary/5 blur-2xl -z-0"></div>
                                <div className="absolute -top-6 -left-6 w-32 h-32 border-l-[1px] border-t-[1px] border-primary/40 -z-0"></div>
                            </div>

                            {/* Text Side */}
                            <div className="w-full lg:w-1/2 ">
                                <div className="hidden md:block">
                                    <span className="inline-block py-1 px-4 border border-primary/20 bg-primary/5 rounded-full text-primary text-[10px] tracking-[0.3em] uppercase mb-6 font-body">
                                        {homeData.about.badge}
                                    </span>
                                    <h2 className="text-4xl md:text-5xl font-body font-normal text-dark mb-8 leading-tight tracking-tight">
                                        {homeData.about.headline.normal} <span className="text-primary font-body font-normal">{homeData.about.headline.highlight}</span>
                                    </h2>
                                </div>

                                {homeData.about.description.map((desc, idx) => (
                                    <p key={idx} className="text-gray-600 leading-relaxed text-lg font-sans font-normal mb-6">
                                        {desc}
                                    </p>
                                ))}

                                <ul className="space-y-4 mb-10">
                                    {homeData.about.features.map((item, idx) => (
                                        <li key={idx} className="font-sans flex items-center text-gray-600 font-medium group">
                                            <span className="w-6 h-6 rounded-full border border-primary/30 text-primary flex items-center justify-center mr-3 text-[10px] group-hover:bg-primary group-hover:text-dark transition-colors">✓</span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <Button to={homeData.about.cta.link} variant="ghost" className="pl-0 text-primary text-lg hover:translate-x-2 transition-transform duration-300">
                                    {homeData.about.cta.text} <span className="ml-2">&rarr;</span>
                                </Button>
                            </div>
                        </div>
                    </div>
                </section>
            </ScrollReveal>

            {/* ServicesOverview Section */}
            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="py-20 relative overflow-hidden bg-dark">
                    <div className="absolute inset-0 z-0 ">
                        <SectionBackground src={homeData.services.bgService} opacity="opacity-60">
                            <div className="absolute inset-0 bg-gradient-to-tr from-black/95 via-black/60 to-black/80" />
                        </SectionBackground>

                    </div>
                    <div className="container mx-auto px-4 md:px-8 text-center relative z-10">
                        <div className="max-w-3xl mx-auto mb-16">
                            <span className="text-primary text-[16px] font-bold tracking-[0.3em] uppercase mb-2 block">
                                {homeData.services.badge}
                            </span>
                            {/* 4. Ubah text-dark menjadi text-light karena background sekarang gelap */}
                            <h2 className="text-4xl font-bold font-body text-light mb-4">
                                {homeData.services.title}
                            </h2>
                            <div className="w-12 h-[2px] bg-primary mx-auto mb-6" />
                            <p className="text-gray/80">{homeData.services.description}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {homeData.services.items.map((service, idx) => (
                                <div
                                    key={idx}
                                    className="bg-dark/40 backdrop-blur-md p-8 rounded-sm shadow-sm hover:shadow-2xl transition-all duration-500 text-left group border border-light/5 flex flex-col h-full hover:border-primary/50"
                                >
                                    <div className="w-16 h-16 bg-dark/80 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-dark transition-all duration-300 border border-light/10">
                                        <service.icon size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-light tracking-tight">{service.title}</h3>
                                    <p className="text-gray/70 mb-6 text-sm leading-relaxed">{service.desc}</p>
                                    <Link to="/services" className="mt-auto text-light/40 group-hover:text-primary font-sans font-normal inline-flex items-center text-[10px] uppercase tracking-widest transition-colors">
                                        Selengkapnya <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </ScrollReveal>

            {/* FeaturedProjects Section */}
            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="py-20 md:py-32 bg-light">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12">
                            <div>
                                <span className="text-primary text-bold text-[16px] font-bold tracking-[0.3em] uppercase mb-2 block">{homeData.featuredProjects.badge}</span>
                                <h2 className="text-2xl md:text-5xl font-bold font-sans text-dark">{homeData.featuredProjects.title}</h2>
                            </div>
                            <Button to={homeData.featuredProjects.cta.link} variant="primary" className="hidden md:inline-flex mt-4 md:mt-0 hover:text-light">
                                {homeData.featuredProjects.cta.text}
                            </Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {projects.slice(0, 4).map((project) => (
                                <Link to={`/portfolio/${project.id}`} key={project.id} className="group cursor-pointer relative overflow-hidden block rounded-lg">
                                    <div className="overflow-hidden">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                    </div>
                                    {/* Overlay Gradient Modern */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                                        <span className="text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-2 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                            {project.category}
                                        </span>
                                        <h3 className="text-2xl font-bold text-light mb-1">{project.title}</h3>
                                        <p className="text-gray/60 text-sm font-light">{project.location}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        <div className="text-center mt-12 md:hidden">
                            <Button to={homeData.featuredProjects.cta.link} variant="secondary">
                                {homeData.featuredProjects.cta.text}
                            </Button>
                        </div>
                    </div>
                </section>
            </ScrollReveal>

            {/* Testimonials Section */}
            <Testimonials />

            <ScrollReveal animation="fade-up" delay={0.1}>
                <CTASection />
            </ScrollReveal>
        </>
    );
};

export default Home;