import React, { useEffect, useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Briefcase,
  Home,
  MessageSquare,
  Search,
  ExternalLink,
  Key } from
'lucide-react';
import { NotificationsBell } from './NotificationsBell';
import { SearchModal } from './SearchModal';
export function Layout() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  const navItems = [
  {
    name: 'Today',
    path: '/',
    icon: LayoutDashboard
  },
  {
    name: 'Deals',
    path: '/deals',
    icon: Briefcase
  },
  {
    name: 'Rental',
    path: '/rental',
    icon: Home
  },
  {
    name: 'Comms',
    path: '/comms',
    icon: MessageSquare
  }];

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-slate-900 text-white p-2 rounded-xl">
            <Key className="w-5 h-5" />
          </div>
          <h1 className="text-lg font-semibold text-slate-900 tracking-tight">
            Able Cockpit
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-1.5 mt-4">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-slate-900 text-white shadow-md shadow-slate-200' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}>
                
                <Icon
                  className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                
                {item.name}
              </NavLink>);

          })}
        </nav>

        <div className="p-6 mt-auto">
          <div className="flex items-center gap-3">
            <img
              src="https://i.pravatar.cc/150?u=rishi"
              alt="User"
              className="w-10 h-10 rounded-full border border-slate-200" />
            
            <div>
              <p className="text-sm font-semibold text-slate-900">Rishi</p>
              <p className="text-xs text-slate-500">Business Owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white border-b border-slate-100 px-10 py-5 flex items-center justify-between sticky top-0 z-10">
          <h2 className="text-2xl font-semibold text-slate-900 tracking-tight">
            {navItems.find((i) => i.path === location.pathname)?.name ||
            'Dashboard'}
          </h2>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
              <button className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                <ExternalLink className="w-4 h-4" />
                Seller site
              </button>
              <button className="flex items-center gap-2 hover:text-slate-900 transition-colors">
                <ExternalLink className="w-4 h-4" />
                Deals site
              </button>
            </div>

            <div className="h-6 w-px bg-slate-200 mx-2"></div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="flex items-center gap-2 pl-3 pr-2 py-2 text-sm text-slate-400 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors"
                aria-label="Search">
                
                <Search className="w-4 h-4" />
                <span className="hidden md:inline">Search</span>
                <kbd className="hidden md:inline-flex items-center px-1.5 py-0.5 text-xs font-medium text-slate-400 bg-white border border-slate-200 rounded">
                  ⌘K
                </kbd>
              </button>
              <NotificationsBell />
            </div>
          </div>
        </header>

        <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

        <div className="flex-1 overflow-auto p-10">
          <div className="max-w-6xl mx-auto">
            <Outlet />
          </div>
        </div>
      </main>
    </div>);

}