import React, { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show button after scrolling down
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <a
            href="https://wa.me/6281234567890?text=Hello%20Garuda%20Rental,%20I%20would%20like%20to%20make%20a%20booking%20inquiry."
            target="_blank"
            rel="noopener noreferrer"
            className={`fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-[0_4px_15px_rgba(34,197,94,0.4)] hover:shadow-[0_6px_20px_rgba(34,197,94,0.6)] transition-all duration-300 flex items-center justify-center transform hover:-translate-y-1 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0 pointer-events-none'
                }`}
            aria-label="Chat on WhatsApp"
        >
            <FaWhatsapp className="text-3xl" />
            <span className="absolute -top-12 right-0 bg-slate-800 text-white text-xs py-1 px-3 rounded-md whitespace-nowrap opacity-0 md:group-hover:opacity-100 transition-opacity pointer-events-none before:content-[''] before:absolute before:top-full before:right-6 before:border-4 before:border-transparent before:border-t-slate-800 shadow-lg">
                Chat with us!
            </span>
        </a>
    );
};

export default WhatsAppButton;
