import { useState } from 'react';
import { Search, Plus, Edit, Trash2, Filter, Upload, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Channel {
  id: string;
  name: string;
  url: string;
  logo?: string;
  category: string;
  isVOD: boolean;
}

const AdminChannels = () => {
  const [channels, setChannels] = useState<Channel[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingChannel, setEditingChannel] = useState<Channel | null>(null);
  const [newChannel, setNewChannel] = useState({
    name: '',
    url: '',
    logo: '',
    category: '',
    isVOD: false
  });

  const categories = ['Sport', 'Filma', 'Lajme', 'Muzikë', 'Për Fëmijë', 'Dokumentarë'];

  const filteredChannels = channels.filter(channel => {
    const matchesSearch = channel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         channel.url.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || channel.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddChannel = () => {
    if (!newChannel.name || !newChannel.url) return;

    const channel: Channel = {
      id: Date.now().toString(),
      ...newChannel,
      category: newChannel.category || 'Të Tjera'
    };

    setChannels([...channels, channel]);
    setNewChannel({ name: '', url: '', logo: '', category: '', isVOD: false });
    setAddDialogOpen(false);
  };

  const handleEditChannel = () => {
    if (!editingChannel) return;

    setChannels(channels.map(ch => 
      ch.id === editingChannel.id ? editingChannel : ch
    ));
    setEditDialogOpen(false);
    setEditingChannel(null);
  };

  const handleDeleteChannel = (id: string) => {
    setChannels(channels.filter(ch => ch.id !== id));
  };

  const openEditDialog = (channel: Channel) => {
    setEditingChannel(channel);
    setEditDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Menaxhimi i Kanaleve</h2>
          <p className="text-slate-400">Ndrysho, shto ose fshi kanalet</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
            <Upload className="h-4 w-4 mr-2" />
            Import M3U
          </Button>
          <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-500 hover:bg-blue-600 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Shto Kanal
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-slate-800 border-slate-700 text-white">
              <DialogHeader>
                <DialogTitle>Shto Kanal të Ri</DialogTitle>
                <DialogDescription className="text-slate-400">
                  Plotëso të dhënat për kanalin e ri
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Emri i Kanalit</Label>
                  <Input
                    value={newChannel.name}
                    onChange={(e) => setNewChannel({ ...newChannel, name: e.target.value })}
                    placeholder="Shkruani emrin..."
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div>
                  <Label>URL e Stream</Label>
                  <Input
                    value={newChannel.url}
                    onChange={(e) => setNewChannel({ ...newChannel, url: e.target.value })}
                    placeholder="http://..."
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div>
                  <Label>Logo (Opsionale)</Label>
                  <Input
                    value={newChannel.logo}
                    onChange={(e) => setNewChannel({ ...newChannel, logo: e.target.value })}
                    placeholder="URL e logos..."
                    className="bg-slate-700 border-slate-600 text-white"
                  />
                </div>
                <div>
                  <Label>Kategoria</Label>
                  <Select value={newChannel.category} onValueChange={(value) => setNewChannel({ ...newChannel, category: value })}>
                    <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                      <SelectValue placeholder="Zgjidh kategorinë" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-700 border-slate-600">
                      {categories.map(cat => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleAddChannel} className="w-full bg-blue-500 hover:bg-blue-600">
                  Shto Kanalin
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
              <Input
                placeholder="Kërko sipas emrit ose URL..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-700/50 border-slate-600 text-white"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48 bg-slate-700/50 border-slate-600 text-white">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Kategoria" />
              </SelectTrigger>
              <SelectContent className="bg-slate-700 border-slate-600">
                <SelectItem value="all">Të Gjitha</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Channels List */}
      <Card className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50">
        <CardHeader>
          <CardTitle className="text-white flex items-center justify-between">
            <span>Kanalet ({filteredChannels.length})</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredChannels.length > 0 ? (
            <div className="space-y-3">
              {filteredChannels.map((channel) => (
                <div
                  key={channel.id}
                  className="flex items-center justify-between p-4 bg-slate-700/30 rounded-lg border border-slate-600/30 hover:border-blue-500/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {channel.logo ? (
                      <img src={channel.logo} alt={channel.name} className="w-12 h-12 object-contain rounded" />
                    ) : (
                      <div className="w-12 h-12 bg-slate-600 rounded flex items-center justify-center">
                        <span className="text-2xl">📺</span>
                      </div>
                    )}
                    <div>
                      <h3 className="font-semibold text-white">{channel.name}</h3>
                      <p className="text-sm text-slate-400 truncate max-w-md">{channel.url}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="border-slate-600 text-slate-300">
                      {channel.category}
                    </Badge>
                    {channel.isVOD && (
                      <Badge className="bg-purple-500">VOD</Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => openEditDialog(channel)}
                      className="text-slate-400 hover:text-blue-400"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteChannel(channel.id)}
                      className="text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Filter className="h-10 w-10 text-slate-500" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Asnjë Kanal</h3>
              <p className="text-slate-400 mb-4">Nuk ka kanale në listë. Shto kanalin e parë!</p>
              <Button onClick={() => setAddDialogOpen(true)} className="bg-blue-500 hover:bg-blue-600">
                <Plus className="h-4 w-4 mr-2" />
                Shto Kanal
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="bg-slate-800 border-slate-700 text-white">
          <DialogHeader>
            <DialogTitle>Ndrysho Kanalin</DialogTitle>
            <DialogDescription className="text-slate-400">
              Ndrysho të dhënat e kanalit
            </DialogDescription>
          </DialogHeader>
          {editingChannel && (
            <div className="space-y-4">
              <div>
                <Label>Emri i Kanalit</Label>
                <Input
                  value={editingChannel.name}
                  onChange={(e) => setEditingChannel({ ...editingChannel, name: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label>URL e Stream</Label>
                <Input
                  value={editingChannel.url}
                  onChange={(e) => setEditingChannel({ ...editingChannel, url: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label>Logo</Label>
                <Input
                  value={editingChannel.logo}
                  onChange={(e) => setEditingChannel({ ...editingChannel, logo: e.target.value })}
                  className="bg-slate-700 border-slate-600 text-white"
                />
              </div>
              <div>
                <Label>Kategoria</Label>
                <Select value={editingChannel.category} onValueChange={(value) => setEditingChannel({ ...editingChannel, category: value })}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-700 border-slate-600">
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={handleEditChannel} className="w-full bg-blue-500 hover:bg-blue-600">
                Ruaj Ndryshimet
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminChannels;
