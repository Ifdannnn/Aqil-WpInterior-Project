import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";

import { siteConfig } from '../../config/site';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand */}
                    <div>
                        <Link to="/" className="text-2xl font-bold font-sans tracking-tighter block mb-6">
                            <img src={siteConfig.brand.logo.src} alt={siteConfig.brand.logo.alt} className="w-56" />
                        </Link>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            {siteConfig.footer.details}
                        </p>
                        <div className="flex space-x-4">
                            <a href={siteConfig.socials.instagram} className="w-10 h-10 rounded-full bg-transparent flex items-center justify-center hover:bg-transparent hover:text-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href={siteConfig.socials.facebook} className="w-10 h-10 rounded-full bg-transparent flex items-center justify-center hover:bg-transparent hover:text-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href={siteConfig.socials.Whatsapp} className="w-10 h-10 rounded-full bg-transparent flex items-center justify-center hover:bg-transparent hover:text-primary transition-colors">
                                <FaWhatsapp size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Link</h3>
                        <ul className="space-y-4">
                            {siteConfig.navLinks.map((link) => (
                                <li key={link.name}>
                                    <Link to={link.path} className="text-gray-300 hover:text-primary transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Layanan Kami</h3>
                        <ul className="space-y-4">
                            {siteConfig.footer.services.map((service, idx) => (
                                <li key={idx} className="text-gray-300">{service}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    {/* Contact & Map */}
                    <div className="lg:col-span-1"> {/* Pastikan kolom ini tetap atau gunakan col-span-2 jika ingin map lebih lebar */}
                        <h3 className="text-lg font-semibold mb-6">Kontak Kami</h3>
                        <ul className="space-y-4 mb-6">
                            <li className="flex items-start">
                                <MapPin size={20} className="mr-3 text-primary shrink-0 mt-1" />
                                <span className="text-gray-300">{siteConfig.contact.address}</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={20} className="mr-3 text-primary shrink-0" />
                                <a href={`mailto:${siteConfig.contact.email}`} className="text-gray-300 hover:text-primary transition-colors">
                                    {siteConfig.contact.email}
                                </a>
                            </li>
                            <li className="flex items-center">
                                <Phone size={20} className="mr-3 text-primary shrink-0" />
                                <a href={`tel:${siteConfig.contact.phone}`} className="text-gray-300 hover:text-primary transition-colors">
                                    {siteConfig.contact.phoneDisplay}
                                </a>
                            </li>
                        </ul>

                        {/* Google Maps Embed Mini */}
                        <div className="w-64 h-48 rounded-lg overflow-hidden grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500 border border-white/10">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3970.5925439291027!2d119.66257857498572!3d-5.627008394354091!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNcKwMzcnMzcuMiJTIDExOcKwMzknNTQuNiJF!5e0!3m2!1sen!2sid!4v1767793300216!5m2!1sen!2sid"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="Lokasi Kami"
                            ></iframe>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm">
                    <p>&copy; {new Date().getFullYear()} {siteConfig.footer.copyright}</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

