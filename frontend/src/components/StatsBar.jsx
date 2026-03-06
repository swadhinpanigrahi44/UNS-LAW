import { motion } from 'framer-motion'
import { Award, Briefcase, Landmark } from 'lucide-react'

const stats = [
    {
        icon: Award,
        value: '40+',
        suffix: ' Years',
        label: 'EXPERIENCE',
    },
    {
        icon: Briefcase,
        value: '600+',
        suffix: '',
        label: 'CASES HANDLED',
    },
    {
        icon: Landmark,
        value: 'Supreme & High Court',
        label: 'APPEARANCES',
    },
]

export default function StatsBar() {
    return (
        <section className="bg-dark-bg w-full relative z-20 py-24 mb-10">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={{
                    visible: { transition: { staggerChildren: 0.15 } },
                    hidden: {}
                }}
                className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        variants={{
                            hidden: { opacity: 0, y: 20 },
                            visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
                        }}
                        className="card-gold bg-dark-card rounded-xl border border-dark-border p-8 flex flex-col items-start gap-4 h-full"
                    >
                        <div className="w-12 h-12 rounded-lg bg-dark-bg border border-dark-border flex items-center justify-center">
                            <stat.icon className="w-6 h-6 text-gold" strokeWidth={2} />
                        </div>
                        <div className="mt-2 flex flex-col justify-end h-full w-full">
                            <h3 className="text-3xl font-bold font-heading text-white tracking-tight flex items-baseline gap-1">
                                {stat.value}
                                {stat.suffix && <span className="text-xl font-normal text-text-secondary">{stat.suffix}</span>}
                            </h3>
                            <p className="text-xs font-medium tracking-widest text-[#d4af37] mt-2 uppercase">
                                {stat.label}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    )
}
