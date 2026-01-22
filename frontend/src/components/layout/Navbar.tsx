import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-white/80 backdrop-blur-xl border-b border-pink-100/60 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Brand Logo */}
                    <div className="flex-shrink-0">
                        <h1 className="text-2xl font-semibold tracking-wide bg-gradient-to-r from-pink-600 via-pink-500 to-sky-500 bg-clip-text text-transparent hover:from-pink-500 hover:to-sky-400 transition-all duration-300 cursor-pointer">
                            Job Applications
                        </h1>
                    </div>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-3">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-pink-100 to-pink-50 text-pink-700 border border-pink-200/60 shadow-sm'
                                            : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50/50 border border-transparent hover:border-pink-200/60'
                                    }`
                                }
                            >
                                Home
                            </NavLink>

                            <NavLink
                                to="/about"
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-pink-100 to-pink-50 text-pink-700 border border-pink-200/60 shadow-sm'
                                            : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50/50 border border-transparent hover:border-pink-200/60'
                                    }`
                                }
                            >
                                About
                            </NavLink>

                            <NavLink
                                to="/pipeline"
                                className={({ isActive }) =>
                                    `px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                        isActive
                                            ? 'bg-gradient-to-r from-pink-100 to-pink-50 text-pink-700 border border-pink-200/60 shadow-sm'
                                            : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50/50 border border-transparent hover:border-pink-200/60'
                                    }`
                                }
                            >
                                Pipeline
                            </NavLink>
                        </div>
                    </nav>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-xl text-gray-600 hover:text-pink-600 hover:bg-pink-50/50 border border-transparent hover:border-pink-200/60 focus:outline-none focus:ring-2 focus:ring-pink-300/50 transition-all duration-300"
                            aria-expanded={isMenuOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            {isMenuOpen ? (
                                <X className="block h-6 w-6" aria-hidden="true" />
                            ) : (
                                <Menu className="block h-6 w-6" aria-hidden="true" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <div
                className={`md:hidden transition-all duration-300 ease-in-out ${
                    isMenuOpen ? 'max-h-72 opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
                }`}
            >
                <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-xl border-t border-pink-100/60">
                    <NavLink
                        to="/"
                        className={({isActive})=>`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 border ${
                            isActive
                                ? 'text-pink-700 bg-pink-50/50 border-pink-200/60'
                                : 'text-gray-600 border-transparent hover:border-pink-200/60 hover:bg-pink-50/30 hover:text-pink-600'
                        }`}
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/about"
                        className={({isActive})=>`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 border ${
                            isActive
                                ? 'text-pink-700 bg-pink-50/50 border-pink-200/60'
                                : 'text-gray-600 border-transparent hover:border-pink-200/60 hover:bg-pink-50/30 hover:text-pink-600'
                        }`}
                    >
                        About
                    </NavLink>

                    <NavLink
                        to="/pipeline"
                        className={({isActive})=>`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 border ${
                            isActive
                                ? 'text-pink-700 bg-pink-50/50 border-pink-200/60'
                                : 'text-gray-600 border-transparent hover:border-pink-200/60 hover:bg-pink-50/30 hover:text-pink-600'
                        }`}
                    >
                        Pipeline
                    </NavLink>
                </div>
            </div>

            {/* Decorative sakura accent line */}
            <div className="h-px bg-gradient-to-r from-transparent via-pink-300/50 to-transparent" />
        </header>
    );
};

export default Navbar;
