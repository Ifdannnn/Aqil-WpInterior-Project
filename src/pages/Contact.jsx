import { Helmet } from 'react-helmet-async';
import ScrollReveal from '../components/common/ScrollReveal';
import PageHero from '../components/common/PageHero';
import { MapPin, Mail, Phone, Instagram, Facebook, Linkedin } from 'lucide-react';
import Button from '../components/common/Button';
import { contactData } from '../data/contact';

const iconMap = {
    MapPin,
    Mail,
    Phone,
    Instagram,
    Facebook,
    Linkedin
};

const Contact = () => {
    const { meta, hero, info, social, form, map } = contactData;

    return (
        <>
            <Helmet>
                <title>{meta.title}</title>
            </Helmet>

            <ScrollReveal animation="fade-in">
                <PageHero
                    title={hero.title}
                    subtitle={hero.subtitle}
                    bgImage={hero.bgImage}
                    bgClass="bg-dark"
                />
            </ScrollReveal>

            <section className="py-20 overflow-hidden">
                <div className="container mx-auto px-4 md:px-8">
                    <div className="flex flex-col lg:flex-row gap-16">
                        <ScrollReveal className="w-full lg:w-1/3" animation="slide-in-left">
                            <h2 className="text-2xl font-bold font-body text-dark mb-8">{info.title}</h2>

                            <div className="space-y-6 mb-12">
                                {info.items.map((item, index) => {
                                    const Icon = iconMap[item.icon];
                                    return (
                                        <div key={index} className="flex items-start">
                                            <div className="w-12 h-12 bg-primary/10 text-primary flex items-center justify-center rounded-sm shrink-0 mr-4">
                                                {Icon && <Icon size={24} />}
                                            </div>
                                            <div>
                                                <h4 className="font-bold font-body text-dark mb-1">{item.title}</h4>
                                                <p className="text-gray-600">
                                                    {item.details.map((line, i) => (
                                                        <span key={i}>
                                                            {line}
                                                            {i < item.details.length - 1 && <br />}
                                                        </span>
                                                    ))}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <h2 className="text-2xl font-bold font-body text-dark mb-6">{social.title}</h2>
                            <div className="flex space-x-4">
                                {social.links.map((link, idx) => {
                                    const Icon = iconMap[link.icon];
                                    return (
                                        <a key={idx} href={link.url} className="w-10 h-10 border border-gray-200 flex items-center justify-center text-dark hover:bg-primary hover:text-white hover:border-primary transition-all">
                                            {Icon && <Icon size={20} />}
                                        </a>
                                    );
                                })}
                            </div>
                        </ScrollReveal>

                        <ScrollReveal className="w-full lg:w-2/3 bg-white p-8 md:p-12 shadow-xl rounded-sm" animation="slide-in-right" delay={0.2}>
                            <h2 className="text-2xl font-bold font-body text-dark mb-8">{form.title}</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">{form.labels.firstName}</label>
                                        <input type="text" className="w-full px-4 py-3 border border-gray-300 focus:border-primary focus:outline-none transition-colors" placeholder={form.placeholders.firstName} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">{form.labels.lastName}</label>
                                        <input type="text" className="w-full px-4 py-3 border border-gray-300 focus:border-primary focus:outline-none transition-colors" placeholder={form.placeholders.lastName} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">{form.labels.email}</label>
                                        <input type="email" className="w-full px-4 py-3 border border-gray-300 focus:border-primary focus:outline-none transition-colors" placeholder={form.placeholders.email} />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">{form.labels.phone}</label>
                                        <input type="tel" className="w-full px-4 py-3 border border-gray-300 focus:border-primary focus:outline-none transition-colors" placeholder={form.placeholders.phone} />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">{form.labels.service}</label>
                                    <select className="w-full px-4 py-3 border border-gray-300 focus:border-primary focus:outline-none transition-colors bg-white">
                                        {form.services.map((service, idx) => (
                                            <option key={idx}>{service}</option>
                                        ))}
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">{form.labels.message}</label>
                                    <textarea rows="4" className="w-full px-4 py-3 border border-gray-300 focus:border-primary focus:outline-none transition-colors" placeholder={form.placeholders.message}></textarea>
                                </div>

                                <Button variant="primary" className="w-full md:w-auto px-12">
                                    {form.submitButton}
                                </Button>
                            </form>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Map Embed (Placeholder) */}
            <ScrollReveal animation="fade-up" delay={0.1}>
                <section className="w-full">
                    <div className="relative w-full h-[400px] overflow-hidden">
                        <iframe
                            title={map.title}
                            src={map.src}
                            className="absolute inset-0 w-full h-full border-0"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </section>
            </ScrollReveal>
        </>
    );
};

export default Contact;
