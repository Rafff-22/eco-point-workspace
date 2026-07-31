import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Recycle, Users, ArrowRightLeft, ShieldCheck } from 'lucide-react';

export const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'bg-eco-700 text-white shadow-sm' : 'text-eco-100 hover:bg-eco-600 hover:text-white';
  };

  return (
    <nav className="bg-eco-800 border-b border-eco-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-eco-500 p-2 rounded-xl text-white shadow-inner flex items-center justify-center">
              <Recycle className="h-6 w-6 animate-pulse" />
            </div>
            <div>
              <span className="font-bold text-xl text-white tracking-wide">Eco-Point</span>
              <span className="text-xs text-eco-200 block font-medium">Bank Sampah Digital Admin</span>
            </div>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${isActive('/')}`}
            >
              <Users className="h-4 w-4" />
              <span>Kelola Nasabah</span>
            </Link>
            <Link
              to="/transaksi"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${isActive('/transaksi')}`}
            >
              <ArrowRightLeft className="h-4 w-4" />
              <span>Setor Sampah</span>
            </Link>
            <div className="hidden md:flex items-center space-x-1.5 pl-4 border-l border-eco-700 text-xs text-eco-200">
              <ShieldCheck className="h-4 w-4 text-eco-400" />
              <span>Admin Panel</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
