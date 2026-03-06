import { motion } from 'framer-motion'
import { Scale, Building2, ShieldCheck, ArrowRight } from 'lucide-react'

const practiceAreas = [
    {
        icon: Scale,
        title: 'Civil Litigation',
        description:
            'Expert representation in complex civil disputes, property matters, and high-stakes litigation before the highest courts.',
    },
    {
        icon: Building2,
        title: 'Corporate Law',
        description:
            'Strategic counsel for corporate entities, navigating complex business regulations, mergers, and commercial disputes.',
    },
    {
        icon: ShieldCheck,
        title: 'IP Rights',
        description:
            'Robust protection and enforcement of intellectual property, trademarks, copyrights, and patents.',
    },
]

export default function PracticeAreas() {
    return (
        <section id="practice-areas" className="py-32 lg:py-48 bg-dark-bg">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={{
                    visible: { transition: { staggerChildren: 0.2 } },
                    hidden: {}
                }}
                className="max-w-7xl mx-auto px-6 lg:px-12 text-center"
            >
                {/* Section Divider */}
                <motion.div
                    variants={{
                        hidden: { opacity: 0, scale: 0.8 },
                        visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } }
                    }}
                    className="flex items-center justify-center gap-3 mb-16"
                >
                    <div className="w-16 h-[3px] bg-dark-border" />
                    <div className="w-3.5 h-3.5 rounded-full bg-gold" />
                    <div className="w-16 h-[3px] bg-dark-border" />
                </motion.div>

                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
                    }}
                    className="text-[15px] font-black tracking-[0.4em] text-gold uppercase mb-8"
                >
                    Specializations
                </motion.p>

                <motion.h2
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
                    }}
                    className="text-5xl lg:text-7xl font-heading font-black text-white mb-10 tracking-tight drop-shadow-md"
                >
                    Practice Areas
                </motion.h2>

                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
                    }}
                    className="text-text-secondary text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed mb-24 font-medium tracking-wide"
                >
                    Strategic counsel and robust representation across key legal domains, backed by
                    decades of authoritative experience.
                </motion.p>

                {/* Cards Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-12"
                    variants={{
                        visible: { transition: { staggerChildren: 0.25 } },
                        hidden: {}
                    }}
                >
                    {practiceAreas.map((area, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 50 },
                                visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
                            }}
                            className="card-gold bg-dark-card border border-dark-border rounded-sm p-12 text-left flex flex-col relative shadow-xl min-h-[420px]"
                        >
                            {/* Icon */}
                            <div className="w-20 h-20 rounded-sm bg-dark-surface border border-dark-border flex items-center justify-center mb-10 shadow-inner">
                                <area.icon className="w-10 h-10 text-gold" strokeWidth={2.5} />
                            </div>

                            {/* Large decorative icon */}
                            <div className="absolute top-8 right-8 opacity-[0.03] pointer-events-none">
                                <area.icon className="w-32 h-32 text-gold" />
                            </div>

                            <h3 className="text-3xl font-black font-heading text-white mb-6 tracking-tight leading-snug">
                                {area.title}
                            </h3>
                            <p className="text-text-secondary text-base lg:text-lg leading-relaxed flex-1 mb-10 font-medium pb-2">
                                {area.description}
                            </p>

                            <a
                                href="#"
                                className="btn-zoom inline-flex items-center gap-3 text-[14px] font-black tracking-[0.25em] text-gold uppercase hover:text-gold-light group/link mt-auto w-fit"
                            >
                                LEARN MORE
                                <ArrowRight className="w-6 h-6 group-hover/link:translate-x-2 transition-transform duration-300" strokeWidth={2.5} />
                            </a>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}
