import { motion } from 'framer-motion'
import { Scale, MapPin, Phone, Mail, Linkedin, Instagram, Navigation } from 'lucide-react'

const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Practice Areas', href: '#practice-areas' },
    { label: 'Case Experience', href: '#' },
    { label: 'Booking', href: '#booking' },
    { label: 'Blog', href: '#' },
]

const practiceLinks = [
    'Civil Litigation',
    'Corporate Law',
    'IP Rights',
    'Constitutional Law',
    'Appellate Practice',
]

export default function Footer() {
    return (
        <footer className="bg-dark-surface border-t border-dark-border overflow-hidden">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={{
                    visible: { transition: { staggerChildren: 0.15 } },
                    hidden: {}
                }}
                className="max-w-[1440px] mx-auto px-6 lg:px-14 py-28 lg:py-36"
            >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-16 lg:gap-12">
                    {/* Brand Column */}
                    <motion.div
                        variants={{ hidden: { opacity: 0, x: -30 }, visible: { opacity: 1, x: 0, transition: { duration: 0.6 } } }}
                        className="lg:col-span-1"
                    >
                        <div className="flex items-center gap-3.5 mb-8">
                            <Scale className="w-10 h-10 text-gold" strokeWidth={2.5} />
                            <span className="text-3xl font-black font-heading text-white tracking-widest drop-shadow-md">UNS</span>
                        </div>
                        <p className="text-white font-black text-xl leading-tight">
                            Upendra Nath<br />Samantaray
                        </p>
                        <p className="text-gold text-[13px] font-black tracking-[0.3em] uppercase mt-4 mb-7">
                            Senior Advocate
                        </p>
                        <div className="inline-block border border-dark-border px-5 py-3.5 rounded-sm bg-dark-bg/40 shadow-inner">
                            <p className="text-[11px] text-text-muted tracking-[0.2em] uppercase font-black">Enrollment No.</p>
                            <p className="text-text-secondary text-base font-mono mt-1 font-bold">O-407/85</p>
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                        <h4 className="text-lg font-black text-white mb-8 tracking-[0.15em] uppercase">Quick Links</h4>
                        <ul className="flex flex-col gap-4">
                            {quickLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        className="text-text-secondary text-base font-bold tracking-wide hover:text-gold transition-colors duration-300 flex w-fit"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Practice Areas */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                        <h4 className="text-lg font-black text-white mb-8 tracking-[0.15em] uppercase">Practice Areas</h4>
                        <ul className="flex flex-col gap-4">
                            {practiceLinks.map((item) => (
                                <li key={item}>
                                    <a
                                        href="#practice-areas"
                                        className="text-text-secondary text-base font-bold tracking-wide hover:text-gold transition-colors duration-300 flex w-fit"
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                        <h4 className="text-lg font-black text-white mb-8 tracking-[0.15em] uppercase">Contact</h4>
                        <ul className="flex flex-col gap-6">
                            <li className="flex items-start gap-4">
                                <MapPin className="w-6 h-6 text-gold mt-1 shrink-0" strokeWidth={2.5} />
                                <span className="text-text-secondary text-base leading-relaxed font-bold tracking-wide">
                                    Plot No-91/16, Road No-14 C,<br />
                                    Maharir Nagar, Old Town,<br />
                                    Lingaraj, Bhubaneswar,<br />
                                    Odisha, India
                                </span>
                            </li>
                            <li className="flex items-center gap-4">
                                <Phone className="w-6 h-6 text-gold shrink-0" strokeWidth={2.5} />
                                <a href="tel:+919876543210" className="text-text-secondary text-base font-bold tracking-wider hover:text-gold transition-colors">
                                    +91 98765 43210
                                </a>
                            </li>
                            <li className="flex items-center gap-4">
                                <Mail className="w-6 h-6 text-gold shrink-0" strokeWidth={2.5} />
                                <a href="mailto:counsel@unsadvocate.com" className="text-text-secondary text-[15px] font-bold tracking-wide hover:text-gold transition-colors">
                                    counsel@unsadvocate.com
                                </a>
                            </li>
                        </ul>

                        <a
                            href="#"
                            className="btn-zoom inline-flex items-center gap-3 mt-10 px-6 py-4 bg-dark-card border-2 border-dark-border text-white text-[13px] font-black tracking-[0.2em] uppercase hover:border-gold hover:text-gold shadow-md"
                        >
                            <Navigation className="w-5 h-5" strokeWidth={2.5} />
                            Get Directions
                        </a>
                    </motion.div>

                    {/* Connect */}
                    <motion.div variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}>
                        <h4 className="text-lg font-black text-white mb-8 tracking-[0.15em] uppercase">Connect</h4>
                        <div className="flex gap-4 mb-10">
                            <a
                                href="#"
                                className="btn-zoom w-14 h-14 bg-dark-card border border-dark-border rounded-sm flex items-center justify-center hover:border-gold hover:text-gold text-text-secondary shadow-md"
                                aria-label="LinkedIn"
                            >
                                <Linkedin className="w-6 h-6" strokeWidth={2.5} />
                            </a>
                            <a
                                href="#"
                                className="btn-zoom w-14 h-14 bg-dark-card border border-dark-border rounded-sm flex items-center justify-center hover:border-gold hover:text-gold text-text-secondary shadow-md"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-6 h-6" strokeWidth={2.5} />
                            </a>
                        </div>

                        <a
                            href="#booking"
                            className="btn-zoom inline-flex items-center px-8 py-4 bg-gold text-dark-bg text-[14px] font-black tracking-[0.2em] uppercase hover:bg-gold-hover shadow-lg shadow-gold/20"
                        >
                            Book Consult
                        </a>
                    </motion.div>
                </div>
            </motion.div>

            {/* Bottom Bar */}
            <div className="border-t border-dark-border">
                <div className="max-w-[1440px] mx-auto px-6 lg:px-14 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                    <p className="text-text-muted text-sm font-bold tracking-wider uppercase">
                        © 2023 Upendra Nath Samantaray. All rights reserved.
                    </p>
                    <div className="flex gap-10">
                        <a href="#" className="text-text-muted text-sm font-bold tracking-wider uppercase hover:text-gold transition-colors duration-300">
                            Disclaimer
                        </a>
                        <a href="#" className="text-text-muted text-sm font-bold tracking-wider uppercase hover:text-gold transition-colors duration-300">
                            Privacy Policy
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
