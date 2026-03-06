import { motion } from 'framer-motion'
import { Landmark } from 'lucide-react'

const affiliations = [
    { name: 'Bar Council of India' },
    { name: 'Bhubaneswar Bar Association' },
]

export default function Affiliations() {
    return (
        <section className="py-28 lg:py-36 bg-dark-surface border-t border-b border-dark-border">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-100px' }}
                variants={{
                    visible: { opacity: 1, y: 0, transition: { duration: 0.8, staggerChildren: 0.3 } },
                    hidden: { opacity: 0, y: 30 }
                }}
                className="max-w-6xl mx-auto px-6 lg:px-12 text-center"
            >
                <motion.p
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                    }}
                    className="text-[15px] font-black tracking-[0.4em] text-gold uppercase mb-16"
                >
                    Professional Affiliations
                </motion.p>

                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-14 sm:gap-28"
                    variants={{
                        hidden: {},
                        visible: { transition: { staggerChildren: 0.3 } }
                    }}
                >
                    {affiliations.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, scale: 0.9 },
                                visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } }
                            }}
                            className="flex items-center gap-6 group cursor-default"
                        >
                            <div className="w-16 h-16 rounded-sm bg-dark-card border border-dark-border flex items-center justify-center group-hover:border-gold/50 transition-colors duration-300 shadow-md">
                                <Landmark className="w-9 h-9 text-gold/80 group-hover:text-gold transition-colors duration-300" strokeWidth={2} />
                            </div>
                            <span className="text-text-secondary text-xl lg:text-2xl font-black tracking-widest group-hover:text-white transition-colors duration-300 uppercase">
                                {item.name}
                            </span>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}
