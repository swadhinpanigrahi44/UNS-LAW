import { motion } from 'framer-motion'

export default function About() {
    const expertise = [
        "Constitutional Law",
        "Corporate Strategy",
        "Appellate Practice",
        "Civil Litigation",
        "Arbitration",
        "Criminal Defense"
    ];

    const milestones = [
        {
            year: "1985",
            title: "Bar Enrollment",
            description: "Entered the legal profession with a focus on civil litigation in the Orissa High Court jurisdiction."
        },
        {
            year: "1995",
            title: "Jurisdictional Expansion",
            description: "Secured Life Membership at Bhubaneswar Bar Association and expanded practice to federal jurisdictions."
        },
        {
            year: "Mid Career",
            title: "Institutional Leadership",
            description: "Emerged as a leading counsel in complex constitutional matters and high-stakes corporate litigation."
        }
    ];

    return (
        <section id="about" className="py-24 bg-dark-bg relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* PART 1 — ADVOCATE INTRODUCTION */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-start">

                    {/* Left Column - Advocate Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="relative"
                    >
                        {/* Small gold accent line */}
                        <div className="w-16 h-1 bg-gold mb-8"></div>

                        <div className="relative rounded-sm p-2 border border-dark-border bg-dark-surface shadow-[0_8px_30px_rgb(0,0,0,0.5)]">
                            <img
                                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                                alt="Advocate Portrait"
                                className="w-full h-auto object-cover grayscale rounded-sm shadow-inner"
                            />

                            {/* Badge Overlapping */}
                            <div className="absolute -bottom-6 -right-6 lg:-right-8 bg-gold text-[#0f0f0f] p-4 lg:p-6 rounded-sm shadow-xl z-10 flex flex-col items-center justify-center border border-[#e0c055]">
                                <span className="text-xs font-bold tracking-widest uppercase mb-1">Bar Registration</span>
                                <span className="text-xl font-heading font-bold">O-407/85</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right Column - Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                        className="flex flex-col lg:pt-10"
                    >
                        {/* Top Label */}
                        <p className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4">
                            About The Advocate
                        </p>

                        {/* Main Heading */}
                        <h2 className="font-heading font-bold text-5xl lg:text-6xl text-white leading-tight mb-8">
                            Four Decades of <br />
                            <span className="text-gold italic font-normal">Legal Excellence.</span>
                        </h2>

                        {/* Description */}
                        <p className="text-text-muted text-base lg:text-lg leading-relaxed mb-10 max-w-xl">
                            With a distinguished career spanning nearly forty years, Upendra Nath Samantaray has established a formidable legacy within the legal fraternity. His practice is defined by unyielding advocacy, profound constitutional knowledge, and a commitment to securing justice across the highest courts of the nation.
                        </p>

                        {/* Highlight Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 mb-12">
                            <div className="card-gold bg-dark-card p-6 rounded-sm border border-dark-border/50">
                                <h3 className="text-4xl font-heading text-white mb-2">40+ Years</h3>
                                <p className="text-[10px] text-text-muted tracking-[0.15em] uppercase font-semibold">Professional Legacy</p>
                            </div>
                            <div className="card-gold bg-dark-card p-6 rounded-sm border border-dark-border/50">
                                <h3 className="text-4xl font-heading text-white mb-2">600+</h3>
                                <p className="text-[10px] text-text-muted tracking-[0.15em] uppercase font-semibold">Verdicts Secured</p>
                            </div>
                            <div className="card-gold bg-dark-card p-6 rounded-sm border border-dark-border/50">
                                <h3 className="text-3xl font-heading text-white mb-2 mt-1">High Court</h3>
                                <p className="text-[10px] text-text-muted tracking-[0.15em] uppercase font-semibold">Primary Jurisdiction</p>
                            </div>
                            <div className="card-gold bg-dark-card p-6 rounded-sm border border-dark-border/50">
                                <h3 className="text-2xl font-heading text-white mb-2 mt-2">Trusted Advisor</h3>
                                <p className="text-[10px] text-text-muted tracking-[0.15em] uppercase font-semibold">To Corporate & State</p>
                            </div>
                        </div>

                        {/* Core Expertise List */}
                        <div className="mb-12">
                            <h4 className="text-white text-sm tracking-[0.15em] uppercase font-bold mb-6">Core Expertise</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
                                {expertise.map((item, index) => (
                                    <div key={index} className="flex items-center group">
                                        <div className="w-1.5 h-1.5 bg-gold mr-4 shrink-0 transition-transform group-hover:scale-150"></div>
                                        <span className="text-text-secondary text-sm group-hover:text-white transition-colors">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Call To Action Buttons */}
                        <div className="flex flex-col gap-4 max-w-sm mt-4">
                            <a
                                href="#booking"
                                className="btn-zoom w-full flex items-center justify-center px-8 py-4 bg-gold text-[#0f0f0f] text-xs font-bold tracking-[0.2em] uppercase"
                            >
                                Book Consultation
                            </a>
                            <a
                                href="#practice-areas"
                                className="btn-zoom w-full flex items-center justify-center px-8 py-4 border border-dark-border bg-dark-surface text-text-secondary text-xs font-bold tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-colors"
                            >
                                View Practice Areas
                            </a>
                        </div>

                    </motion.div>
                </div>

                {/* DIVIDER */}
                <div className="my-32 flex items-center justify-center relative">
                    <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-dark-border to-transparent"></div>
                    <div className="w-2.5 h-2.5 rotate-45 bg-gold relative z-10 box-content border-[6px] border-dark-bg"></div>
                </div>

                {/* PART 2 — CAREER MILESTONES TIMELINE */}
                <div className="mt-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-20"
                    >
                        <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white mb-6">
                            Milestones of a Career
                        </h2>
                        <p className="text-text-muted text-base max-w-2xl mx-auto">
                            A curated timeline of service and legal advocacy since 1985.
                        </p>
                    </motion.div>

                    <div className="relative max-w-4xl mx-auto px-4 sm:px-0">
                        {/* Central Vertical Line */}
                        <div className="absolute left-6 sm:left-1/2 transform sm:-translate-x-1/2 h-full w-[1px] bg-dark-border"></div>

                        <div className="space-y-16 sm:space-y-24">
                            {milestones.map((milestone, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    className={`relative flex items-center ${index % 2 === 0 ? 'sm:justify-start' : 'sm:justify-end'} justify-end`}
                                >
                                    {/* Timeline Node Content Block */}
                                    <div className={`w-[calc(100%-3rem)] sm:w-1/2 flex ${index % 2 === 0 ? 'sm:justify-end sm:pr-16' : 'sm:justify-start sm:pl-16'} justify-start pl-8 sm:pl-0`}>
                                        <div className={`sm:max-w-sm flex flex-col ${index % 2 === 0 ? 'sm:items-end sm:text-right' : 'sm:items-start sm:text-left'} items-start text-left`}>
                                            <span className="block text-gold text-lg font-heading italic mb-2">{milestone.year}</span>
                                            <h4 className="text-white text-2xl font-heading mb-3">{milestone.title}</h4>
                                            <p className="text-text-muted text-sm leading-relaxed">
                                                {milestone.description}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Timeline Marker (Center) */}
                                    <div className="absolute left-6 sm:left-1/2 transform -translate-x-1/2 flex items-center justify-center">
                                        <div className="w-3 h-3 rotate-45 bg-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]"></div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                    </div>
                </div>

            </div>
        </section>
    )
}
