import React from "react";

const LocationMap = () => {
    return (
        <div className="w-full flex flex-col gap-4 mt-2">
            <div className="w-full h-[320px] md:h-[380px] lg:h-[420px] rounded-sm overflow-hidden border border-dark-border hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-300 bg-dark-surface relative group">
                <iframe
                    src="https://maps.google.com/maps?q=Plot%20No-91/16%20Road%20No-14%20C%20Mahaveer%20Nagar%20Samantarapur%20Old%20Town%20Lingaraj%20Bhubaneswar%20Odisha%20751002&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location Map"
                    className="grayscale-[30%] contrast-[1.1] hover:grayscale-0 transition-all duration-700 opacity-90 hover:opacity-100"
                />
            </div>
            <a
                href="https://www.google.com/maps/search/?api=1&query=Plot+No-91/16+Road+No-14+C+Mahaveer+Nagar+Samantarapur+Old+Town+Lingaraj+Bhubaneswar+Odisha"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-zoom flex w-full justify-center items-center px-6 py-4 border-2 border-gold text-gold text-xs font-bold tracking-[0.2em] uppercase rounded-sm hover:bg-gold hover:text-[#0f0f0f] transition-all duration-300"
            >
                Get Directions
            </a>
        </div>
    );
};

export default LocationMap;
