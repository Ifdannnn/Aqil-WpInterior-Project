import Button from '../common/Button';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import SectionBackground from '../../data/BackgroundScroll.jsx';
import { homeData } from '../../data/home.js';

const CTASection = () => {
    return (
        <section className="py-24 relative w-full">
            <div className="absolute inset-0 z-0 ">
                <SectionBackground src={homeData.hero.bgImage} opacity="opacity-100">
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/95 via-black/60 to-black/80 z-10" />
                </SectionBackground>
            </div>
            <div className=" mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 lg:gap-32 items-center z-20">
                <div className="text-left flex flex-col items-start z-20">
                    <h2 className="text-4xl md:text-3xl lg:text-5xl font-bold font-sans text-light mb-8 leading-tight">
                        Konsultasikan Ruang Impian Anda <span className="text-primary">Sekarang!</span>
                    </h2>
                    <p className="text-lg text-light/80 mb-10 max-w-xl font-sans leading-relaxed">
                        Kami dengan senang hati akan membantu anda untuk memberikan informasi mengenai projek kami.
                    </p>

                </div>
                <div className="flex flex-col gap-8 items-start lg:items-center">

                    {/* 1. Tambahan Ikon Sosial Media di Sini */}
                    <div className="flex gap-6 text-light/60 z-20">
                        <a href="#" className="text-light hover:text-primary transition-all transform hover:scale-110">
                            <Instagram size={24} className="text-lg" />
                        </a>
                        <a href="#" className="text-light hover:text-primary transition-all transform hover:scale-110">
                            <Facebook size={24} className="text-lg" />
                        </a>
                        <a href="#" className="text-light hover:text-primary transition-all transform hover:scale-110">
                            <Twitter size={24} className="text-lg" />
                        </a>
                    </div>

                    {/* 2. Container Button (Tetap Seperti Kode Anda) */}
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-fit z-20">
                        <Button to="/contact" variant="primary" className="px-8 py-4 shadow-lg w-full sm:w-fit whitespace-nowrap">
                            Hubungi Kami
                        </Button>
                        <a
                            href="#"
                            className="inline-flex items-center justify-center px-8 py-4 bg-white text-dark border border-gray-200 hover:border-dark transition-all hover:text-light hover:bg-dark text-sm font-medium uppercase tracking-wider w-full sm:w-fit whitespace-nowrap shadow-sm"
                        >
                            Konsultasi Via WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
