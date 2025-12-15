import React, { useState, useEffect } from 'react';
import { Menu, Bell, User, LogOut, LayoutDashboard, GraduationCap, ChevronDown, Moon, Sun, X, Newspaper } from 'lucide-react';
import { User as UserType, Notification } from '../types';
import { notificationService } from '../services/db';

interface NavbarProps {
  currentUser: UserType | null;
  view: string;
  setView: (view: any) => void;
  handleLogout: () => void;
  notifications: Notification[];
  onNotificationRead?: () => void;
  theme: string;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentUser, view, setView, handleLogout, notifications, onNotificationRead, theme, toggleTheme }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileNotifOpen, setIsMobileNotifOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Auto-close dropdowns when currentUser changes (Login/Logout) or View changes
  useEffect(() => {
    setIsProfileOpen(false);
    setIsNotifOpen(false);
    setIsMobileMenuOpen(false);
    setIsMobileNotifOpen(false);
  }, [currentUser, view]);

  const handleNotifClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isNotifOpen && unreadCount > 0 && currentUser) {
        notificationService.markAllAsRead(currentUser.id);
        if (onNotificationRead) onNotificationRead();
    }
    setIsNotifOpen(!isNotifOpen);
    setIsProfileOpen(false);
  };
  
  const handleMobileNotifToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isMobileNotifOpen && unreadCount > 0 && currentUser) {
        notificationService.markAllAsRead(currentUser.id);
        if (onNotificationRead) onNotificationRead();
    }
    setIsMobileNotifOpen(!isMobileNotifOpen);
    setIsMobileMenuOpen(false); // Close menu if open
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer gap-2.5" onClick={() => setView(currentUser ? 'dashboard' : 'landing')}>
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200/50 dark:shadow-none">
              <GraduationCap size={24} />
            </div>
            <div>
              <span className="font-bold text-xl text-gray-900 dark:text-white tracking-tight block leading-none">ProdiLab</span>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold tracking-wide uppercase">Wadah Digital Inovasi</span>
            </div>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {currentUser ? (
              <>
                 <button onClick={() => setView('gallery')} className={`text-sm font-medium transition ${view === 'gallery' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>Galeri</button>
                 <button onClick={() => setView('news')} className={`text-sm font-medium transition ${view === 'news' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>Berita</button>
                 <button onClick={() => setView('dashboard')} className={`text-sm font-medium transition ${view === 'dashboard' ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400'}`}>Dashboard</button>
              </>
            ) : null}

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme} 
              className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={20} className="text-yellow-400"/> : <Moon size={20}/>}
            </button>
            
            {currentUser ? (
              <div className="flex items-center gap-4 pl-6 border-l border-gray-200 dark:border-gray-700">
                {/* Notification */}
                <div className="relative">
                   <button 
                    onClick={handleNotifClick} 
                    className="relative p-2 text-gray-500 dark:text-gray-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition rounded-full hover:bg-emerald-50 dark:hover:bg-gray-800"
                   >
                     <Bell size={20} />
                     {unreadCount > 0 && (
                       <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
                     )}
                   </button>
                   
                   {isNotifOpen && (
                     <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 animate-fade-in-up z-50">
                       <div className="px-4 py-3 border-b border-gray-50 dark:border-gray-700 font-semibold text-gray-800 dark:text-gray-200 flex justify-between items-center">
                         <span>Notifikasi</span>
                         <span className="text-xs bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full">{unreadCount} Baru</span>
                       </div>
                       <div className="max-h-64 overflow-y-auto custom-scrollbar">
                          {notifications.length === 0 ? (
                            <p className="px-4 py-8 text-center text-gray-400 text-sm">Tidak ada notifikasi</p>
                          ) : (
                            notifications.map(n => (
                              <div key={n.id} className={`px-4 py-3 border-b border-gray-50 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm ${!n.read ? 'bg-emerald-50/30 dark:bg-emerald-900/20' : ''}`}>
                                 <p className="text-gray-800 dark:text-gray-200 leading-snug">{n.message}</p>
                                 <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                              </div>
                            ))
                          )}
                       </div>
                     </div>
                   )}
                </div>

                {/* Profile */}
                <div className="relative">
                   <button 
                      onClick={(e) => { e.stopPropagation(); setIsProfileOpen(!isProfileOpen); setIsNotifOpen(false); }}
                      className="flex items-center gap-2 focus:outline-none group"
                   >
                      <div className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-bold border border-emerald-200 dark:border-emerald-800 group-hover:border-emerald-400 transition">
                         {currentUser.name.charAt(0)}
                      </div>
                      <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300"/>
                   </button>

                   {isProfileOpen && (
                     <div className="absolute right-0 mt-3 w-60 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 animate-fade-in-up z-50">
                       <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
                          <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{currentUser.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">{currentUser.role === 'DOSEN' ? 'Dosen / Admin' : 'Mahasiswa'}</p>
                       </div>
                       <div className="p-2">
                         <button onClick={() => { setView('profile'); setIsProfileOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:text-emerald-700 dark:hover:text-emerald-400 rounded-lg flex items-center gap-3 transition">
                           <User size={18}/> Profil Saya
                         </button>
                         <button onClick={() => { setView('dashboard'); setIsProfileOpen(false); }} className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 hover:text-emerald-700 dark:hover:text-emerald-400 rounded-lg flex items-center gap-3 transition">
                           <LayoutDashboard size={18}/> Dashboard
                         </button>
                         <div className="border-t border-gray-100 dark:border-gray-700 my-1"></div>
                         <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg flex items-center gap-3 transition">
                           <LogOut size={18}/> Keluar
                         </button>
                       </div>
                     </div>
                   )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button onClick={() => setView('login')} className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition">Masuk</button>
                <button onClick={() => setView('register')} className="px-5 py-2 text-sm font-medium bg-emerald-600 text-white rounded-full hover:bg-emerald-700 shadow-lg shadow-emerald-200 dark:shadow-none transition transform hover:-translate-y-0.5">Daftar Sekarang</button>
              </div>
            )}
          </div>

           {/* Mobile Header Icons & Menu Button */}
           <div className="md:hidden flex items-center gap-2">
             <button 
                onClick={toggleTheme} 
                className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
             >
                {theme === 'dark' ? <Sun size={20} className="text-yellow-400"/> : <Moon size={20}/>}
             </button>

             {currentUser && (
                <div className="relative">
                   <button 
                    onClick={handleMobileNotifToggle} 
                    className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition relative"
                   >
                     <Bell size={20} />
                     {unreadCount > 0 && (
                       <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-gray-900"></span>
                     )}
                   </button>
                   
                   {/* Mobile Notification Dropdown */}
                   {isMobileNotifOpen && (
                     <div className="absolute right-[-3rem] mt-2 w-80 max-w-[90vw] bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 animate-fade-in-up z-50">
                       <div className="px-4 py-3 border-b border-gray-50 dark:border-gray-700 font-semibold text-gray-800 dark:text-gray-200 flex justify-between items-center">
                         <span>Notifikasi</span>
                         <span className="text-xs bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full">{unreadCount} Baru</span>
                       </div>
                       <div className="max-h-60 overflow-y-auto custom-scrollbar">
                          {notifications.length === 0 ? (
                            <p className="px-4 py-8 text-center text-gray-400 text-sm">Tidak ada notifikasi</p>
                          ) : (
                            notifications.map(n => (
                              <div key={n.id} className={`px-4 py-3 border-b border-gray-50 dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm ${!n.read ? 'bg-emerald-50/30 dark:bg-emerald-900/20' : ''}`}>
                                 <p className="text-gray-800 dark:text-gray-200 leading-snug">{n.message}</p>
                                 <p className="text-xs text-gray-400 mt-1">{new Date(n.createdAt).toLocaleDateString()}</p>
                              </div>
                            ))
                          )}
                       </div>
                     </div>
                   )}
                </div>
             )}

             <button 
                onClick={() => { setIsMobileMenuOpen(!isMobileMenuOpen); setIsMobileNotifOpen(false); }}
                className="text-gray-500 dark:text-gray-400 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
             >
                {isMobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
             </button>
           </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 shadow-xl animate-fade-in-down h-[calc(100vh-4rem)] overflow-y-auto z-40">
           <div className="px-4 pt-4 pb-8 space-y-3">
              {currentUser ? (
                <>
                   <div className="flex items-center gap-3 px-2 pb-4 border-b border-gray-100 dark:border-gray-700 mb-2">
                       <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/50 flex items-center justify-center text-emerald-700 dark:text-emerald-400 font-bold text-lg">
                          {currentUser.name.charAt(0)}
                       </div>
                       <div className="overflow-hidden">
                          <p className="text-sm font-bold text-gray-900 dark:text-white truncate">{currentUser.name}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{currentUser.email}</p>
                       </div>
                   </div>

                   <button onClick={() => setView('dashboard')} className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition ${view === 'dashboard' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                      <span className="flex items-center gap-3"><LayoutDashboard size={18}/> Dashboard</span>
                   </button>
                   <button onClick={() => setView('gallery')} className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition ${view === 'gallery' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                      <span className="flex items-center gap-3"><GraduationCap size={18}/> Galeri</span>
                   </button>
                   <button onClick={() => setView('news')} className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition ${view === 'news' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                      <span className="flex items-center gap-3"><Newspaper size={18} /> Berita</span> 
                   </button>
                   <button onClick={() => setView('profile')} className={`block w-full text-left px-4 py-3 rounded-xl text-base font-medium transition ${view === 'profile' ? 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800'}`}>
                      <span className="flex items-center gap-3"><User size={18}/> Profil Saya</span>
                   </button>

                   {/* Mobile Notifications - REMOVED from here as per request */}
                   
                   <div className="border-t border-gray-100 dark:border-gray-700 pt-2 mt-2">
                      <button onClick={handleLogout} className="block w-full text-left px-4 py-3 rounded-xl text-base font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-3">
                        <LogOut size={18}/> Keluar
                      </button>
                   </div>
                </>
              ) : (
                <div className="space-y-4 pt-4">
                   <button onClick={() => setView('login')} className="block w-full text-center px-4 py-3 rounded-xl text-base font-medium text-gray-700 dark:text-gray-200 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition border border-gray-200 dark:border-gray-700">Masuk</button>
                   <button onClick={() => setView('register')} className="block w-full text-center px-4 py-3 rounded-xl text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-200 dark:shadow-none transition">Daftar Sekarang</button>
                </div>
              )}
           </div>
        </div>
      )}
    </nav>
  );
};