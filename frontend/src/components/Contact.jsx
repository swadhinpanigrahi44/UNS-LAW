import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, Shield, Scale, Award } from 'lucide-react'

export default function Contact() {
    return (
        <section id="booking" className="py-24 lg:py-32 bg-dark-bg relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">

                {/* SECTION 1 — HEADER INTRO */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                    className="text-center max-w-3xl mx-auto mb-16 lg:mb-24"
                >
                    <span className="text-gold text-xs font-bold tracking-[0.2em] uppercase mb-4 block">
                        Contact
                    </span>
                    <h2 className="font-heading font-bold text-4xl lg:text-5xl text-white leading-tight mb-6">
                        Discuss Your Legal Matter with Confidence
                    </h2>
                    <p className="text-text-muted text-base lg:text-lg leading-relaxed">
                        All consultations are strictly confidential. Our legal team is prepared to provide authoritative advisory and dedicated representation for your most critical matters.
                    </p>
                </motion.div>

                {/* SECTION 2 — TWO COLUMN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 mb-20">

                    {/* LEFT COLUMN: OFFICE INFO */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
                        className="lg:col-span-2 flex flex-col gap-6"
                    >
                        {/* Contact Card */}
                        <div className="card-gold bg-dark-card p-8 rounded-sm lg:p-10 border border-dark-border/50 h-full">
                            <h3 className="text-2xl font-heading text-white mb-8 border-b border-dark-border/50 pb-6">Office Information</h3>

                            <div className="space-y-8">
                                <div className="flex items-start group">
                                    <div className="mt-1 w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center shrink-0 mr-4 transition-colors group-hover:border-gold/50">
                                        <MapPin className="w-4 h-4 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="text-white text-sm tracking-[0.1em] uppercase font-bold mb-2">Office Headquarters</h4>
                                        <p className="text-text-muted text-sm leading-relaxed">
                                            Plot No-91/16, Road No-14 C<br />
                                            Bhubaneswar, Odisha
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start group">
                                    <div className="mt-1 w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center shrink-0 mr-4 transition-colors group-hover:border-gold/50">
                                        <Phone className="w-4 h-4 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="text-white text-sm tracking-[0.1em] uppercase font-bold mb-2">Call Directly</h4>
                                        <a href="tel:+919437012345" className="text-text-muted text-sm leading-relaxed hover:text-gold transition-colors block">
                                            +91 94370 12345
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start group">
                                    <div className="mt-1 w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center shrink-0 mr-4 transition-colors group-hover:border-gold/50">
                                        <Mail className="w-4 h-4 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="text-white text-sm tracking-[0.1em] uppercase font-bold mb-2">Email Us</h4>
                                        <a href="mailto:office@samantaray.in" className="text-text-muted text-sm leading-relaxed hover:text-gold transition-colors block">
                                            office@samantaray.in
                                        </a>
                                    </div>
                                </div>

                                <div className="flex items-start group">
                                    <div className="mt-1 w-10 h-10 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center shrink-0 mr-4 transition-colors group-hover:border-gold/50">
                                        <Clock className="w-4 h-4 text-gold" />
                                    </div>
                                    <div>
                                        <h4 className="text-white text-sm tracking-[0.1em] uppercase font-bold mb-2">Office Hours</h4>
                                        <p className="text-text-muted text-sm leading-relaxed">
                                            Monday-Saturday<br />
                                            09:00 AM – 07:00 PM
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Block */}
                        <div className="h-48 rounded-sm overflow-hidden border border-dark-border relative bg-dark-surface flex items-center justify-center">
                            <div className="absolute inset-0 bg-[#0f0f0f] opacity-80"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23222222' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                                }}>
                            </div>
                            <div className="z-10 flex flex-col items-center">
                                <MapPin className="w-8 h-8 text-gold drop-shadow-lg mb-2" fill="currentColor" fillOpacity="0.2" />
                                <span className="text-white text-xs font-bold tracking-widest uppercase bg-dark-bg/80 px-3 py-1 rounded backdrop-blur-sm border border-dark-border">Bhubaneswar</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* RIGHT COLUMN: CONSULTATION FORM */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
                        className="lg:col-span-3"
                    >
                        <div className="card-gold bg-dark-card p-8 lg:p-10 rounded-sm border border-dark-border/50 h-full">
                            <h3 className="text-2xl lg:text-3xl font-heading text-white mb-8 border-b border-dark-border/50 pb-6">Request a Confidential Consultation</h3>

                            <form className="space-y-6">

                                {/* Row 1 */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col">
                                        <label htmlFor="name" className="text-xs text-text-secondary tracking-widest uppercase mb-2 font-semibold">Full Name</label>
                                        <input type="text" id="name" className="bg-dark-surface border border-dark-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors" placeholder="Full Name" />
                                    </div>
                                    <div className="flex flex-col">
                                        <label htmlFor="phone" className="text-xs text-text-secondary tracking-widest uppercase mb-2 font-semibold">Phone Number</label>
                                        <input type="tel" id="phone" className="bg-dark-surface border border-dark-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors" placeholder="Phone Number" />
                                    </div>
                                </div>

                                {/* Row 2 */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <div className="flex flex-col">
                                        <label htmlFor="email" className="text-xs text-text-secondary tracking-widest uppercase mb-2 font-semibold">Email Address</label>
                                        <input type="email" id="email" className="bg-dark-surface border border-dark-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors" placeholder="Email Address" />
                                    </div>
                                    <div className="flex flex-col">
                                        <label htmlFor="matter" className="text-xs text-text-secondary tracking-widest uppercase mb-2 font-semibold">Legal Matter Type</label>
                                        <div className="relative">
                                            <select id="matter" defaultValue="" className="w-full bg-dark-surface border border-dark-border rounded-sm px-4 py-3 text-white appearance-none focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors">
                                                <option value="" disabled>Select an option</option>
                                                <option value="civil">Civil Litigation</option>
                                                <option value="property">Property Disputes</option>
                                                <option value="employment">Employment Law</option>
                                                <option value="family">Family Matters</option>
                                                <option value="corporate">Corporate Legal Advisory</option>
                                                <option value="other">Other</option>
                                            </select>
                                            <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                                                <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Row 3 - Radio */}
                                <div className="flex flex-col pt-2">
                                    <label className="text-xs text-text-secondary tracking-widest uppercase mb-4 font-semibold">Preferred Consultation Type</label>
                                    <div className="flex flex-wrap gap-4 sm:gap-6">
                                        <label className="flex items-center cursor-pointer group">
                                            <input type="radio" name="consultationType" value="in-office" className="w-3.5 h-3.5 text-gold bg-dark-surface border border-dark-border accent-gold focus:ring-gold focus:ring-offset-dark-bg cursor-pointer" defaultChecked />
                                            <span className="ml-3 text-sm text-text-muted group-hover:text-white transition-colors">In Office</span>
                                        </label>
                                        <label className="flex items-center cursor-pointer group">
                                            <input type="radio" name="consultationType" value="phone" className="w-3.5 h-3.5 text-gold bg-dark-surface border border-dark-border accent-gold focus:ring-gold focus:ring-offset-dark-bg cursor-pointer" />
                                            <span className="ml-3 text-sm text-text-muted group-hover:text-white transition-colors">Phone Call</span>
                                        </label>
                                        <label className="flex items-center cursor-pointer group">
                                            <input type="radio" name="consultationType" value="online" className="w-3.5 h-3.5 text-gold bg-dark-surface border border-dark-border accent-gold focus:ring-gold focus:ring-offset-dark-bg cursor-pointer" />
                                            <span className="ml-3 text-sm text-text-muted group-hover:text-white transition-colors">Online Meeting</span>
                                        </label>
                                    </div>
                                </div>

                                {/* Row 4 - Textarea */}
                                <div className="flex flex-col pt-2">
                                    <label htmlFor="message" className="text-xs text-text-secondary tracking-widest uppercase mb-2 font-semibold">Message / Case Overview</label>
                                    <textarea
                                        id="message"
                                        rows="4"
                                        className="bg-dark-surface border border-dark-border rounded-sm px-4 py-3 text-white focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"
                                        placeholder="Briefly describe your legal requirements..."
                                    ></textarea>
                                </div>

                                {/* Submit */}
                                <div className="pt-4">
                                    <button
                                        type="submit"
                                        className="w-full sm:w-auto btn-zoom px-10 py-4 bg-gold text-[#0f0f0f] text-sm font-bold tracking-widest uppercase rounded-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
                                    >
                                        Request Consultation
                                    </button>
                                </div>
                            </form>

                        </div>
                    </motion.div>
                </div>

                {/* SECTION 3 — TRUST INDICATORS */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: 'easeOut', delay: 0.6 }}
                    className="border-t border-dark-border/50 pt-10"
                >
                    <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12 md:gap-16">
                        <div className="flex items-center gap-3">
                            <Award className="w-5 h-5 text-gold opacity-80" />
                            <span className="text-text-secondary text-sm md:text-base font-medium tracking-wide">40+ Years Experience</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Scale className="w-5 h-5 text-gold opacity-80" />
                            <span className="text-text-secondary text-sm md:text-base font-medium tracking-wide">600+ Cases Handled</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Shield className="w-5 h-5 text-gold opacity-80" />
                            <span className="text-text-secondary text-sm md:text-base font-medium tracking-wide">Bar Association Member</span>
                        </div>
                    </div>
                </motion.div>

            </div>
        </section>
    )
}
