import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
import { FiSearch } from 'react-icons/fi';

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className={`sticky top-0 z-50 border-b border-brand-border/50 shadow-sm transition-all duration-300 ${isMenuOpen ? 'bg-white' : 'bg-brand-light/95 backdrop-blur-md'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24 gap-8">

                    {/* Logo - Left */}
                    <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
                        <div className="bg-brand-dark/5 p-2 rounded-lg border border-brand-accent/20 group-hover:bg-brand-dark/10 transition-all duration-300">
                            <img src="/assets/logo.png" alt="Madera Precisa" className="h-14 w-auto object-contain filter brightness-100" />
                        </div>
                    </Link>

                    {/* Search Bar - Center */}
                    <div className="hidden md:block flex-1 max-w-xs xl:max-w-md relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <FiSearch className="text-brand-accent/60 text-lg group-focus-within:text-brand-accent transition-colors" />
                        </div>
                        <input
                            type="text"
                            className="block w-full pl-12 pr-4 py-3 bg-white border border-brand-border rounded-full text-brand-dark placeholder-brand-dark/40 focus:outline-none focus:ring-2 focus:ring-brand-accent/20 focus:border-brand-accent transition-all shadow-inner"
                            placeholder="Buscar en catálogo..."
                        />
                    </div>

                    {/* Navigation & Actions - Right */}
                    <div className="flex items-center gap-5 xl:gap-8">
                        {/* Desktop Links */}
                        <div className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium tracking-wide">
                            <Link to="/" className="text-brand-dark hover:text-brand-accent font-semibold tracking-wide hover:-translate-y-0.5 transition-all whitespace-nowrap">INICIO</Link>
                            <Link to="/vestidores" className="text-brand-dark hover:text-brand-accent font-semibold tracking-wide hover:-translate-y-0.5 transition-all whitespace-nowrap">VESTIDORES</Link>
                            <Link to="/productos" className="text-brand-dark hover:text-brand-accent font-semibold tracking-wide hover:-translate-y-0.5 transition-all text-center leading-tight whitespace-nowrap">
                                ACCESORIOS<br />DE COCINA
                            </Link>
                            <Link to="/otros-productos" className="text-brand-dark hover:text-brand-accent font-semibold tracking-wide hover:-translate-y-0.5 transition-all whitespace-nowrap">OTROS</Link>
                            <Link to="/maquila-b2b" className="text-brand-dark hover:text-brand-accent font-semibold tracking-wide hover:-translate-y-0.5 transition-all whitespace-nowrap">MAQUILA B2B</Link>
                            <Link to="/configurador" className="px-5 py-2 bg-brand-wood hover:bg-brand-wood/90 text-white rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all whitespace-nowrap">
                                DISEÑAR CLÓSET
                            </Link>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-5 border-l border-white/10 pl-6">
                            <button className="flex flex-col items-center gap-1 text-brand-dark/70 hover:text-brand-accent transition-colors group">
                                <FaUser className="text-xl group-hover:-translate-y-0.5 transition-transform" />
                                <span className="text-[10px] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity absolute -bottom-5">Cuenta</span>
                            </button>
                            <button className="flex flex-col items-center gap-1 text-brand-dark/70 hover:text-brand-accent transition-colors relative group">
                                <div className="relative">
                                    <FaShoppingCart className="text-xl group-hover:-translate-y-0.5 transition-transform" />
                                    <span className="absolute -top-2 -right-2 w-4 h-4 bg-brand-accent text-brand-dark text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">0</span>
                                </div>
                            </button>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 text-brand-dark hover:text-brand-accent transition-colors z-50 relative"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div className={`lg:hidden fixed inset-0 bg-stone-50 z-40 transition-transform duration-300 ease-in-out pt-24 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col p-6 gap-6 text-lg font-medium">
                    <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-brand-dark hover:text-brand-accent border-b border-gray-200 pb-3">INICIO</Link>
                    <Link to="/vestidores" onClick={() => setIsMenuOpen(false)} className="text-brand-dark hover:text-brand-accent border-b border-gray-200 pb-3">VESTIDORES</Link>
                    <Link to="/productos" onClick={() => setIsMenuOpen(false)} className="text-brand-dark hover:text-brand-accent border-b border-gray-200 pb-3">ACCESORIOS DE COCINA</Link>
                    <Link to="/otros-productos" onClick={() => setIsMenuOpen(false)} className="text-brand-dark hover:text-brand-accent border-b border-gray-200 pb-3">OTROS</Link>
                    <Link to="/maquila-b2b" onClick={() => setIsMenuOpen(false)} className="text-brand-dark hover:text-brand-accent border-b border-gray-200 pb-3">MAQUILA B2B</Link>
                    <Link to="/configurador" onClick={() => setIsMenuOpen(false)} className="bg-brand-wood text-white py-3 rounded-xl text-center shadow-lg mt-4">
                        DISEÑAR CLÓSET
                    </Link>
                </div>
            </div>
        </nav>
    );
}
