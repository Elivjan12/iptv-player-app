import { Tv, FolderTree, Users, TrendingUp, Activity, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const AdminDashboard = () => {
  const stats = [
    {
      title: 'Kanalet Totale',
      value: '0',
      change: '+0%',
      icon: Tv,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/30'
    },
    {
      title: 'Kategoritë',
      value: '0',
      change: '+0%',
      icon: FolderTree,
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-500/30'
    },
    {
      title: 'Përdoruesit Aktivë',
      value: '1',
      change: '+0%',
      icon: Users,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-500/30'
    },
    {
      title: 'Shikime Sot',
      value: '0',
      change: '+0%',
      icon: TrendingUp,
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/30'
    },
  ];

  const recentActivity = [];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl p-6 border border-blue-500/30">
        <h2 className="text-3xl font-bold text-white mb-2">Mirë se vini në Dashboard</h2>
        <p className="text-slate-400">Ja një pamje e përgjithshme e sistemit tuaj IPTV</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className={`bg-slate-800/50 backdrop-blur-xl border ${stat.borderColor} hover:bg-slate-800/70 transition-all duration-300`}
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-slate-400">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-3xl font-bold text-white">{stat.value}</div>
                  <Badge variant="outline" className="border-green-500/30 text-green-400">
                    {stat.change}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-blue-400" />
              <CardTitle className="text-white">Aktiviteti i Fundit</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {recentActivity.length > 0 ? (
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-slate-700/30 rounded-lg">
                    <Clock className="h-4 w-4 text-slate-500 mt-0.5" />
                    <div>
                      <p className="text-sm text-slate-300">{activity.action}</p>
                      <p className="text-xs text-slate-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Activity className="h-12 w-12 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-500">Asnjë aktivitet ende</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white">Veprime të Shpejta</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer border border-transparent hover:border-blue-500/30">
                <Tv className="h-6 w-6 text-blue-400 mb-2" />
                <p className="text-sm font-medium text-white">Shto Kanal</p>
                <p className="text-xs text-slate-500">Kanal të ri</p>
              </div>
              <div className="p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer border border-transparent hover:border-green-500/30">
                <FolderTree className="h-6 w-6 text-green-400 mb-2" />
                <p className="text-sm font-medium text-white">Kategori e Re</p>
                <p className="text-xs text-slate-500">Organizo kanalet</p>
              </div>
              <div className="p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer border border-transparent hover:border-purple-500/30">
                <Users className="h-6 w-6 text-purple-400 mb-2" />
                <p className="text-sm font-medium text-white">Përdoruesit</p>
                <p className="text-xs text-slate-500">Menaxho aksesin</p>
              </div>
              <div className="p-4 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition-colors cursor-pointer border border-transparent hover:border-orange-500/30">
                <TrendingUp className="h-6 w-6 text-orange-400 mb-2" />
                <p className="text-sm font-medium text-white">Raporte</p>
                <p className="text-xs text-slate-500">Shiko statistika</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Getting Started */}
      <Card className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-xl border border-blue-500/30">
        <CardHeader>
          <CardTitle className="text-white">Fillo Këtu</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Ngarko Playlistën</h3>
                <p className="text-sm text-slate-400">Importo kanalet nga një skedar M3U</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Organizo Kanalet</h3>
                <p className="text-sm text-slate-400">Krijo kategori dhe grupoji kanalet</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-white mb-1">Personalizo</h3>
                <p class="text-sm text-slate-400">Ndrysho cilësimet sipas nevojave</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminDashboard;
