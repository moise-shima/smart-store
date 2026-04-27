import { Link, Outlet, useLocation } from 'react-router';
import { Home, Plus, Edit3, Store } from 'lucide-react';

export default function Layout() {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/add', label: 'Add Product', icon: Plus },
    { path: '/update', label: 'Update Product', icon: Edit3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Professional geometric background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px),
                           linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      {/* Subtle business accent elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600"></div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 opacity-50"></div>
      
      {/* Professional corner accents */}
      <div className="absolute top-8 left-8 w-32 h-32 border-l-2 border-t-2 border-green-500/20 rounded-tl-3xl"></div>
      <div className="absolute top-8 right-8 w-32 h-32 border-r-2 border-t-2 border-emerald-500/20 rounded-tr-3xl"></div>
      <div className="absolute bottom-8 left-8 w-32 h-32 border-l-2 border-b-2 border-green-500/20 rounded-bl-3xl"></div>
      <div className="absolute bottom-8 right-8 w-32 h-32 border-r-2 border-b-2 border-emerald-500/20 rounded-br-3xl"></div>

      <nav className="bg-slate-800/90 backdrop-blur-md shadow-xl border-b border-slate-700/50 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-700 rounded-lg flex items-center justify-center shadow-lg shadow-green-500/50">
                    <Store className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                    SmartStore Inventory
                  </h1>
                </div>
              </div>
              <div className="ml-16 flex space-x-4">
                {navItems.map(item => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`inline-flex items-center px-4 py-2 rounded-lg border-2 transition-all duration-300 transform hover:scale-105 space-x-2 ${
                      location.pathname === item.path
                        ? 'border-green-500 bg-green-500/20 text-green-400 shadow-lg shadow-green-500/30'
                        : 'border-transparent text-gray-300 hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-300'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8 relative z-10">
        <Outlet />
      </main>
    </div>
  );
}
