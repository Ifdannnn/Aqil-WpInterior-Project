import CTASection from '../components/common/CTASection';
import PageHero from '../components/common/PageHero';
import { PenTool, Armchair, Building2, CheckCircle } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import ScrollReveal from '../components/common/ScrollReveal';

const processSteps = [
    {
        title: 'Peninjauan',
        desc: 'Memahami kebutuhan, gaya hidup & tujuan klien',
        icon: <PenTool size={32} />
    },
    {
        title: 'Konsep',
        desc: 'Pengembangan ide & arah desain',
        icon: <Armchair size={32} />
    },
    {
        title: 'Development',
        desc: 'Gambaran teknis dan detail material',
        icon: <Building2 size={32} />
    },
    {
        title: 'Eksekusi',
        desc: 'Produksi, instalasi & finishing',
        icon: <CheckCircle size={32} />
    }
];


const Services = () => {
    return (
        <>
            <Helmet>
                <title>Layanan Kami | Aqil WpInterior </title>
            </Helmet>

            <ScrollReveal animation="fade-in">
                <PageHero
                    title="Apa yang Kami Kerjakan"
                    subtitle="Layanan Kami"
                    bgImage="/images/aqil-assets-final/Design-Kitchen-Set-Premium-Aqil-Interior.webp"
                    bgClass="bg-dark" // Or handle via props logic
                />
            </ScrollReveal>

            {/* ServiceList Section */}
            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="py-20">
                    <div className="container mx-auto px-4 md:px-8">
                        <div className="grid grid-cols-1 gap-12">
                            {[
                                {
                                    image: "../images/aqil-assets-final/Design-Ruang-Keluarga-Aqil-Interior.webp",
                                    title: "Interior Design",
                                    desc: "Layanan desain interior menyeluruh mulai dari pengembangan konsep, perencanaan ruang, pemilihan material, hingga tahap realisasi.",
                                    features: ["Kitchen Set Custom", "Interior Apartemen", "Bedroom Set", "Living Room Interior", "Backdrop TV & Backdrop Kamar", "Walk-in Closet & Wardrobe"]
                                },
                                {
                                    image: "../images/aqil-assets-final/Design-Kitchen-Set-Modern-Aqil-Interior.webp",
                                    title: "Custom Furniture",
                                    desc: "Kami menyediakan layanan pembuatan furnitur dan detail interior custom untuk meningkatkan fungsi sekaligus karakter visual ruangan. Setiap detail dikerjakan secara presisi untuk hasil yang menyatu dengan desain keseluruhan.",
                                    features: ["Wardrobe & Lemari Custom", "Backdrop Dekoratif", "Tangga dan Railing Interior", "Moulding Dinding"]
                                },
                                {
                                    image: "../images/aqil-assets-final/Living-room-2-Aqil-Interior.webp",
                                    title: "Kaca dan Partisi Interior",
                                    desc: "Kami menyediakan solusi kaca dan partisi interior untuk menciptakan pembagian ruang yang modern, elegan, dan fungsional.",
                                    features: ["Partisi Kaca Ruangan", "Kaca Bevel", "Kaca Dekoratif Interior", "Kaca untuk Kantor dan Ruang Komersial"]
                                },
                                {
                                    image: "../images/aqil-assets-final/Bevel+Bedroom-6-Aqil-Interior.webp",
                                    title: "Ceiling & Flooring Solution",
                                    desc: "Detail plafon dan lantai berperan besar dalam menciptakan suasana ruang yang nyaman dan berkelas. Kami menangani pengerjaan plafon dan flooring dengan material berkualitas dan hasil yang rapi.",
                                    features: ["Plavon Gypsum", "Plavon PVC", "Vinyl Flooring", "Finishing Lantai Interior"]
                                }
                            ].map((service, idx) => (
                                <div key={idx} className="flex flex-col md:flex-row gap-8 md:gap-16 border-b border-gray-100 pb-16 last:border-0 last:pb-0">
                                    <div className="w-full md:w-1/3">
                                        <h2 className="text-2xl font-bold text-dark mb-4 md:hidden">
                                            {service.title}
                                        </h2>

                                        <div className="w-full md:max-w-[420px] aspect-[4/5] overflow-hidden rounded-lg shadow-md border border-gray-100">
                                            <img
                                                src={service.image}
                                                alt={`${service.title} service by Aqil Interior`}
                                                loading="lazy"
                                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                            />
                                        </div>
                                    </div>
                                    <div className="w-full md:w-2/3 flex flex-col justify-center">
                                        <h2 className="hidden md:block text-3xl font-bold font-sans text-dark mb-6">{service.title}</h2>
                                        <p className="text-gray-600 text-lg leading-relaxed mb-8">{service.desc}</p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                            {service.features.map((feature, fIdx) => (
                                                <div key={fIdx} className="flex items-center text-gray-600 font-medium">
                                                    <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </ScrollReveal>

            {/* ProcessTimeline Section */}
            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="py-20 bg-dark">
                    <div className="container mx-auto px-4 md:px-8 text-center">
                        <h2 className="text-3xl font-bold font-sans text-light mb-16">Proses Kerja</h2>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                            {processSteps.map((step, idx) => (
                                <div key={idx} className="relative text-center">

                                    {/* NUMBER */}
                                    <div className="text-6xl font-black text-gray-200 absolute -top-6 left-1/2 -translate-x-1/2 -z-10">
                                        {idx + 1}
                                    </div>

                                    {/* ICON */}
                                    <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                                        {step.icon}
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="text-xl font-bold text-light mb-2">
                                        {step.title}
                                    </h3>

                                    {/* DESC */}
                                    <p className="text-gray text-lg font-sans leading-relaxed mb-8">{step.desc}</p>

                                    {/* LINE */}
                                    <div className="w-12 h-1 bg-primary mx-auto"></div>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>
            </ScrollReveal>

            <ScrollReveal animation="fade-up" delay={0.1}>
                <CTASection />
            </ScrollReveal>
        </>
    );
};

export default Services;
