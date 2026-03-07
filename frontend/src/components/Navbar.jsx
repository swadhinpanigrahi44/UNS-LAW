import { useState, useEffect } from 'react'
import { Menu, X, Scale } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#about' },
    { label: 'PRACTICE AREAS', href: '#practice' },
    { label: 'CONTACT', href: '#contact' },
]

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    const handleMobileNavClick = (e, href) => {
        e.preventDefault()
        setMobileOpen(false)

        setTimeout(() => {
            const targetId = href.replace(/.*#/, '')
            const elem = document.getElementById(targetId)
            if (elem) {
                elem.scrollIntoView({ behavior: 'smooth' })
                window.history.pushState(null, '', href)
            }
        }, 300)
    }

    // Subtle border only when scrolled
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className={`fixed top-0 left-0 w-full z-50 bg-dark-bg/95 backdrop-blur-xl transition-all duration-300 ${scrolled ? 'border-b border-dark-border/50 shadow-2xl' : 'border-b border-transparent'
                }`}
        >
            <div className="max-w-[1440px] mx-auto px-6 lg:px-14 flex items-center justify-between h-20 lg:h-28">
                {/* Logo */}
                <a href="#home" className="flex items-center gap-3.5 group">
                    <Scale className="w-9 h-9 text-gold group-hover:text-gold-light transition-colors duration-500" strokeWidth={2.5} />
                    <span className="text-3xl font-black font-heading tracking-wide text-white drop-shadow-lg group-hover:text-white/90 transition-colors">UNS</span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-14">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-[14px] font-black tracking-[0.2em] text-text-secondary hover:text-gold transition-colors duration-300 relative group overflow-hidden"
                        >
                            {link.label}
                            {/* Animated underline */}
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gold group-hover:w-full transition-all duration-300 ease-out" />
                        </a>
                    ))}
                </div>

                {/* CTA Button */}
                <a
                    href="#book-consultation"
                    className="btn-zoom hidden lg:inline-flex items-center px-8 py-4 border-[3px] border-gold text-gold text-[13px] font-black tracking-[0.25em] relative overflow-hidden group hover:text-dark-bg bg-transparent"
                >
                    <span className="relative z-10 transition-colors duration-300 group-hover:text-dark-bg">BOOK CONSULTATION</span>
                    <span className="absolute inset-0 bg-gold translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                </a>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="lg:hidden text-white p-2 hover:text-gold transition-colors"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X className="w-9 h-9" strokeWidth={2.5} /> : <Menu className="w-9 h-9" strokeWidth={2.5} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="lg:hidden bg-dark-surface border-t border-dark-border overflow-hidden"
                    >
                        <div className="flex flex-col px-8 py-8 gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    onClick={(e) => handleMobileNavClick(e, link.href)}
                                    className="text-lg font-black tracking-[0.2em] text-text-secondary hover:text-gold transition-colors block"
                                >
                                    {link.label}
                                </a>
                            ))}
                            <a
                                href="#book-consultation"
                                onClick={(e) => handleMobileNavClick(e, '#book-consultation')}
                                className="btn-zoom inline-flex items-center justify-center px-8 py-4 border-2 border-gold text-gold text-sm font-black tracking-[0.25em] hover:bg-gold hover:text-dark-bg mt-4 bg-transparent transition-all duration-300"
                            >
                                BOOK CONSULTATION
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    )
}
