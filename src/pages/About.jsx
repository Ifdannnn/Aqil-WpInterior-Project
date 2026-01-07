
import CTASection from '../components/common/CTASection';
import PageHero from '../components/common/PageHero';
import { Helmet } from 'react-helmet-async';
import ScrollReveal from '../components/common/ScrollReveal';
import WhyChooseUs from '../components/section/WhyChooseUs';
import { aboutData } from '../data/about';
import { homeData } from '../data/home';

const About = () => {
    return (
        <>
            <Helmet>
                <title>Tentang Kami | Aqil WpInterior</title>
            </Helmet>

            <ScrollReveal animation="fade-in">
                <PageHero
                    title="AQIL WpInterior"
                    subtitle="Tentang Kami"
                    bgImage="/images/aqil-assets-final/Design-Bedroom-2-Aqil-Interior.webp"
                    bgClass="bg-dark" // Or handle via props logic
                />
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="py-20">
                    <div className="container mx-auto px-4 md:px-8 flex flex-col gap-20">

                        {/* HEADER & STATS */}
                        <div className="order-1 md:order-2">
                            <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-start">

                                {/* Headline */}
                                <div className="flex-1">
                                    <h2 className="text-2xl md:text-4xl lg:text-5xl font-body text-dark leading-tight">
                                        {homeData.introGallery.headline}
                                    </h2>
                                </div>

                                {/* Description & Stats */}
                                <div className="flex-1">
                                    <p className="text-gray-600 font-sans text-lg leading-relaxed mb-10 font-light">
                                        {homeData.introGallery.description}
                                    </p>

                                    <div className="flex gap-16 flex-wrap">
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
                        </div>

                        {/* ABOUT STORY */}
                        <div className="order-2 md:order-1">
                            <div className="flex flex-col md:flex-row gap-12 items-center">

                                {/* Image */}
                                <div className="w-full md:w-1/2 bg-dark">
                                    <img
                                        src="/images/aqil-assets-final/Design-Bedroom-Mewah-Aqil-Interior.webp"
                                        alt="Our Studio"
                                        loading="lazy"
                                        className="w-full h-[600px] object-cover rounded-sm shadow-xl opacity-80"
                                    />
                                </div>

                                {/* Text */}
                                <div className="w-full md:w-1/2">
                                    <h2 className="text-3xl font-bold font-sans text-dark mb-6">
                                        Cerita Kami
                                    </h2>

                                    <p className="text-gray-600 mb-6 leading-relaxed">
                                        Aqil WpInterior berdiri dengan keyakinan bahwa desain yang baik
                                        tidak hanya soal tampilan, tetapi juga kenyamanan dan fungsi ruang.
                                    </p>

                                    <p className="text-gray-600 mb-6 leading-relaxed">
                                        Dengan pengalaman bertahun-tahun di bidang desain interior dan
                                        pembuatan furnitur, kami telah menangani berbagai proyek
                                        residensial dan komersial dengan standar kualitas yang konsisten.
                                    </p>

                                    <h3 className="text-3xl font-bold font-sans text-dark mt-8 mb-4">
                                        Misi Kami
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        Menciptakan ruang interior yang berkelas, fungsional,
                                        dan relevan dengan gaya hidup setiap klien.
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>
                </section>
            </ScrollReveal>


            {/*Bridge Section*/}
            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="relative py-20 bg-gray-50 h-[500px] flex flex-col justify-center items-center z-0" style={{ backgroundImage: `url(${aboutData.BridgeSection.images})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                    <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
                    <div className="container max-w-3xl mx-auto px-4 md:px-8 z-20 text-center" >
                        <h2 className="text-2xl sm:text-3xl md:text-4xl
                        font-semibold font-sans tracking-tighter text-light ">{aboutData.BridgeSection.headline},</h2>
                        <h2 className="font-semibold text-2xl sm:text-3xl md:text-4xl
                        font-sans tracking-tighter text-light mb-6">{aboutData.BridgeSection.subheadline}</h2>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl
                        font-semibold font-sans tracking-tighter text-primary mb-6">{aboutData.BridgeSection.subheadline2}</h1>
                    </div>
                </section>
            </ScrollReveal>

            {/* Why Choose Us Section */}
            <WhyChooseUs data={aboutData.whyChooseUs} />

            <ScrollReveal animation="fade-up" delay={0.1}>
                <CTASection />
            </ScrollReveal>
        </>
    );
};

export default About;
