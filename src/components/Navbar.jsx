import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes, FaCarSide } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Cars', path: '/cars' },
        { name: 'Motorcycles', path: '/motorcycles' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const activeLink = "text-blue-600 font-semibold";
    const normalLink = "text-slate-600 hover:text-blue-600 transition-colors duration-300";

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex justify-between items-center">

                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-slate-900 tracking-wider">
                        <FaCarSide className="text-blue-600 text-3xl" />
                        <span>GARUDA<span className="text-blue-600">RENTAL</span></span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) => isActive ? activeLink : normalLink}
                            >
                                {link.name}
                            </NavLink>
                        ))}
                        <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="gradient-btn px-6 py-2.5 rounded-full text-white font-medium hover:-translate-y-1 transition-transform inline-block">
                            Let's Talk
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center">
                        <button onClick={toggleMenu} className="text-slate-800 text-2xl focus:outline-none">
                            {isOpen ? <FaTimes /> : <FaBars />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden absolute top-full left-0 w-full glass-nav flex flex-col items-center py-6 space-y-4 transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-4'}`}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) => isActive ? `text-xl ${activeLink}` : `text-xl ${normalLink}`}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                    <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="gradient-btn mt-4 px-8 py-3 rounded-full text-white font-medium shadow-lg w-3/4 text-center">
                        Let's Talk
                    </a>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
