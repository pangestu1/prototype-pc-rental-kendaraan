import React from 'react';
import { FaMapMarkerAlt, FaWhatsapp, FaEnvelope, FaClock } from 'react-icons/fa';

const Contact = () => {
    return (
        <div className="bg-slate-50 min-h-screen pb-24 text-slate-700">
            {/* Hero Section */}
            <section className="bg-white py-20 border-b border-slate-200">
                <div className="container mx-auto px-4 max-w-4xl text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">Get in <span className="gradient-text">Touch</span></h1>
                    <p className="text-lg max-w-2xl mx-auto text-slate-600">
                        Have questions about our rentals? Want to make a special request? We're here to help you 24/7. Reach out via WhatsApp for the fastest response.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 max-w-7xl mt-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* Contact Information Cards */}
                    <div className="space-y-6">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Contact Information</h2>

                        <div className="bg-white p-6 rounded-2xl flex items-start gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                                <FaMapMarkerAlt className="text-blue-600 text-xl" />
                            </div>
                            <div>
                                <h3 className="text-slate-900 font-bold text-lg mb-1">Office Location</h3>
                                <p className="text-slate-600">Jl. Jendral Sudirman No. 45<br />Jakarta Selatan, DKI Jakarta 12190<br />Indonesia</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl flex items-start gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                                <FaClock className="text-blue-600 text-xl" />
                            </div>
                            <div>
                                <h3 className="text-slate-900 font-bold text-lg mb-1">Operating Hours</h3>
                                <p className="text-slate-600">Monday - Sunday<br />24/7 Customer Service</p>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl flex items-start gap-4 bg-gradient-to-br from-green-50 to-white border border-green-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0 border border-green-200">
                                <FaWhatsapp className="text-green-600 text-2xl" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-slate-900 font-bold text-lg mb-1">WhatsApp Booking & Support</h3>
                                <p className="text-slate-600 mb-3 font-medium">+62 812 3456 7890</p>
                                <a
                                    href="https://wa.me/6281234567890?text=Hello%20Garuda%20Rental,%20I%20have%20a%20question."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-2 rounded-full transition-colors shadow-md shadow-green-500/20"
                                >
                                    Chat Now
                                </a>
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl flex items-start gap-4 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                                <FaEnvelope className="text-blue-600 text-xl" />
                            </div>
                            <div>
                                <h3 className="text-slate-900 font-bold text-lg mb-1">Email Address</h3>
                                <p className="text-slate-600">info@garudarental.com<br />support@garudarental.com</p>
                            </div>
                        </div>
                    </div>

                    {/* Google Maps Embed */}
                    <div className="h-full min-h-[400px]">
                        <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Find Us on the Map</h2>
                        <div className="bg-white p-2 rounded-2xl shadow-sm border border-slate-200 h-full">
                            <div className="rounded-xl overflow-hidden h-full aspect-square lg:aspect-auto">
                                <iframe
                                    title="Garuda Rental Location"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.273105747653!2d106.8143!3d-6.2422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f14d30079f01%3A0x2e74f2341fff266d!2sSouth%20Jakarta%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1740630000000!5m2!1sen!2sid"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, minHeight: '400px' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
