import { motion } from 'framer-motion'

export default function Hero() {
    return (
        <section id="home" className="relative w-full min-h-screen">
            {/* Hero Background Image */}
            <div className="absolute inset-0">
                <img
                    src="/hero-bg.png"
                    alt="Courthouse interior"
                    className="w-full h-full object-cover"
                />
                {/* Dark Overlay gradient per specs */}
                <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/80 to-dark-bg/40" />
            </div>

            {/* Content strictly left-aligned and vertically centered */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 h-screen flex flex-col justify-center pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="max-w-4xl"
                >
                    <h1 className="font-heading font-bold text-6xl lg:text-7xl text-white tracking-tight uppercase leading-[1.05] drop-shadow-md">
                        Upendra Nath<br />Samantaray
                    </h1>

                    <p className="text-text-secondary text-xs font-medium tracking-widest uppercase mt-6 mb-4">
                        Senior Advocate | 40+ Years of Legal Excellence
                    </p>

                    <p className="text-white text-base max-w-lg font-normal leading-relaxed">
                        Providing authoritative legal counsel and relentless representation in the
                        Supreme Court and High Courts of India.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-wrap gap-4 mt-8">
                        <a
                            href="#booking"
                            className="btn-zoom inline-flex items-center px-8 py-3 bg-gold text-[#0f0f0f] text-sm font-bold tracking-widest uppercase"
                        >
                            Book a Consultation
                        </a>
                        <a
                            href="tel:+919876543210"
                            className="btn-zoom inline-flex items-center px-8 py-3 border border-white text-white text-sm font-bold tracking-widest uppercase hover:border-gold hover:text-gold"
                        >
                            Call Now
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
