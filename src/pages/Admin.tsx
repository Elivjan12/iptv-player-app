import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Tv, 
  FolderTree, 
  Settings, 
  Users, 
  BarChart3,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import AdminDashboard from '@/components/admin/AdminDashboard';
import AdminChannels from '@/components/admin/AdminChannels';
import AdminCategories from '@/components/admin/AdminCategories';
import AdminSettings from '@/components/admin/AdminSettings';

type AdminPage = 'dashboard' | 'channels' | 'categories' | 'settings';

const Admin = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState<AdminPage>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard' as AdminPage, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'channels' as AdminPage, label: 'Kanalet', icon: Tv },
    { id: 'categories' as AdminPage, label: 'Kategoritë', icon: FolderTree },
    { id: 'settings' as AdminPage, label: 'Cilësimet', icon: Settings },
  ];

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-800/50 backdrop-blur-xl border-b border-slate-700/50 sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-slate-300 hover:text-white hover:bg-slate-700"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">IPTV Admin Panel</h1>
              <p className="text-sm text-slate-400">Menaxho kanale dhe kategori</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 rounded-lg">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-slate-300">Admin</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Dil
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside
          className={cn(
            'bg-slate-800/30 backdrop-blur-xl border-r border-slate-700/50 min-h-[calc(100vh-73px)] transition-all duration-300 sticky top-[73px]',
            sidebarOpen ? 'w-64' : 'w-0 overflow-hidden'
          )}
        >
          <nav className="p-4 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200',
                    currentPage === item.id
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Quick Stats */}
          <div className="p-4 mt-4 border-t border-slate-700/50">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
              Statistika të Shpejta
            </h3>
            <div className="space-y-3">
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Kanalet Totale</span>
                  <Tv className="h-4 w-4 text-blue-400" />
                </div>
                <p className="text-2xl font-bold text-white">0</p>
              </div>
              <div className="bg-slate-700/30 rounded-lg p-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-slate-400">Kategoritë</span>
                  <FolderTree className="h-4 w-4 text-green-400" />
                </div>
                <p className="text-2xl font-bold text-white">0</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {currentPage === 'dashboard' && <AdminDashboard />}
          {currentPage === 'channels' && <AdminChannels />}
          {currentPage === 'categories' && <AdminCategories />}
          {currentPage === 'settings' && <AdminSettings />}
        </main>
      </div>
    </div>
  );
};

export default Admin;
