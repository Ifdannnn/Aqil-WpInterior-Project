import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Mail, Phone } from 'lucide-react';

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
                            <a href={siteConfig.socials.instagram} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href={siteConfig.socials.facebook} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href={siteConfig.socials.linkedin} className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                                <Linkedin size={20} />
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
                    <div>
                        <h3 className="text-lg font-semibold mb-6">Kontak Kami</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <MapPin size={20} className="mr-3 text-primary shrink-0 mt-1" />
                                <span className="text-gray-300">{siteConfig.contact.address}</span>
                            </li>
                            <li className="flex items-center">
                                <Mail size={20} className="mr-3 text-primary shrink-0" />
                                <a href={`mailto:${siteConfig.contact.email}`} className="text-gray-300 hover:text-primary">{siteConfig.contact.email}</a>
                            </li>
                            <li className="flex items-center">
                                <Phone size={20} className="mr-3 text-primary shrink-0" />
                                <a href={`tel:${siteConfig.contact.phone}`} className="text-gray-300 hover:text-primary">{siteConfig.contact.phoneDisplay}</a>
                            </li>
                        </ul>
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
