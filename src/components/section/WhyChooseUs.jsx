import ScrollReveal from '../common/ScrollReveal';

const WhyChooseUs = ({ data }) => {
    if (!data) return null;

    return (
        <section className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-4 md:px-8">
                {/* Header */}
                <ScrollReveal animation="fade-up">
                    <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
                        <h2 className="text-3xl md:text-5xl font-bold font-sans text-dark mb-6">
                            {data.title}
                        </h2>
                        <div className="w-16 h-1 bg-primary mx-auto mb-6 rounded-full" />
                        <p className="text-gray-600 text-lg md:text-xl font-light leading-relaxed">
                            {data.subtitle}
                        </p>
                    </div>
                </ScrollReveal>

                {/* Grid */}
                {/* Grid */}
                {/* 1. Tambahkan 'items-stretch' pada grid kontainer */}
                <div className="grid mx-auto grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16 items-stretch">
                    {data.features.map((feature, idx) => (
                        <ScrollReveal
                            key={idx}
                            animation="fade-up"
                            delay={idx * 0.1}
                            /* 2. Tambahkan 'h-full' agar setiap ScrollReveal mengikuti tinggi grid */
                            className="flex flex-col items-center text-center group h-full"
                        >
                            <div className="w-24 h-24 mb-8 relative flex items-center justify-center flex-shrink-0">
                                {/* Decorative Blob */}
                                <div className="absolute inset-0 bg-primary/10 rounded-full scale-0 group-hover:scale-100 transition-transform duration-500 ease-out" />

                                {/* Icon */}
                                <div className="relative z-10 text-dark group-hover:text-primary transition-colors duration-300">
                                    <feature.icon size={64} strokeWidth={1.5} />
                                </div>
                            </div>

                            {/* 3. Berikan 'min-h' pada Title agar deskripsi dimulai dari titik yang sama */}
                            <h3 className="text-xl md:text-2xl font-bold text-dark mb-4 min-h-[3rem] md:min-h-[4rem] flex items-center justify-center">
                                {feature.title}
                            </h3>

                            {/* 4. 'flex-grow' memastikan paragraf mengambil ruang sisa jika perlu */}
                            <p className="text-gray-600 leading-relaxed max-w-xs mx-auto flex-grow">
                                {feature.description}
                            </p>
                        </ScrollReveal>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
