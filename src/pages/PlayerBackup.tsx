import { useState, useEffect, useCallback } from 'react';
import { Search, Settings, Upload, Tv, Radio, Calendar, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { VideoPlayer } from '../components/VideoPlayer';
import { ChannelGrid } from '../components/ChannelGrid';
import { CategorySidebar } from '../components/CategorySidebar';
import { PlaylistUploader } from '../components/PlaylistUploader';
import { EPGGuide } from '../components/EPGGuide';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import db from '../lib/shared/kliv-database.js';
import { toast } from 'sonner';

interface M3UChannel {
  _row_id: number;
  name: string;
  url: string;
  logo?: string;
  group_title?: string;
  is_vod?: number;
}

const Player = () => {
  const navigate = useNavigate();
  const [channels, setChannels] = useState<M3UChannel[]>([]);
  const [filteredChannels, setFilteredChannels] = useState<M3UChannel[]>([]);
  const [currentChannel, setCurrentChannel] = useState<M3UChannel | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Channels');
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showVOD, setShowVOD] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'player' | 'upload'>('player');
  const [showEPG, setShowEPG] = useState(false);

  const loadChannels = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data } = await db.query('channels', {});
      const channelsData = data || [];
      setChannels(channelsData);

      const groups = channelsData.reduce((acc: Record<string, number>, channel) => {
        const group = channel.group_title || 'Uncategorized';
        acc[group] = (acc[group] || 0) + 1;
        return acc;
      }, {});

      const categoryList = Object.entries(groups)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => a.name.localeCompare(b.name));

      setCategories(categoryList);

      if (data.length > 0 && !currentChannel) {
        setCurrentChannel(data[0]);
      }
    } catch (error) {
      console.error('Error loading channels:', error);
      toast.error('Failed to load channels');
    } finally {
      setIsLoading(false);
    }
  }, [currentChannel]);

  const loadFavorites = useCallback(async () => {
    try {
      const { data } = await db.query('favorites', {});
      const favIds = data.map((f: { channel_id: number }) => f.channel_id);
      setFavorites(favIds);
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  }, []);

  const filterChannels = useCallback(() => {
    let filtered = [...(channels || [])];

    if (showFavorites) {
      filtered = filtered.filter((ch) => favorites.includes(ch._row_id));
    } else if (showVOD) {
      filtered = filtered.filter((ch) => ch.is_vod === 1);
    } else if (selectedCategory !== 'All Channels') {
      filtered = filtered.filter((ch) => ch.group_title === selectedCategory);
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (ch) =>
          ch.name.toLowerCase().includes(query) ||
          (ch.group_title && ch.group_title.toLowerCase().includes(query))
      );
    }

    setFilteredChannels(filtered);
  }, [channels, searchQuery, selectedCategory, showFavorites, showVOD, favorites]);

  // Load channels and favorites on mount
  useEffect(() => {
    loadChannels();
    loadFavorites();
  }, [loadChannels, loadFavorites]);

  useEffect(() => {
    filterChannels();
  }, [channels, searchQuery, selectedCategory, showFavorites, showVOD, favorites, filterChannels]);

  const handlePlayChannel = (channel: M3UChannel) => {
    setCurrentChannel(channel);
    setActiveTab('player');
  };

  const handleToggleFavorite = async (channel: M3UChannel) => {
    try {
      const isFavorite = favorites.includes(channel._row_id);

      if (isFavorite) {
        await db.delete('favorites', { channel_id: `eq.${channel._row_id}` });
        setFavorites(favorites.filter((id) => id !== channel._row_id));
        toast.success('Removed from favorites');
      } else {
        await db.insert('favorites', { channel_id: channel._row_id });
        setFavorites([...favorites, channel._row_id]);
        toast.success('Added to favorites');
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
      toast.error('Failed to update favorites');
    }
  };

  const vodCount = channels?.filter((ch) => ch.is_vod === 1).length || 0;
  const favoriteIds = new Set(favorites || []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950">
      <div className="border-b border-purple-500/20 bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg shadow-purple-500/20">
                <Radio className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                TvKudo
              </h1>
              <span className="text-xs text-muted-foreground/70 hidden sm:inline-block">
                IPTV Player
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/admin')}
                className="bg-blue-500/10 border-blue-500/20 hover:bg-blue-500/20"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </Button>

              <Dialog open={showEPG} onOpenChange={setShowEPG}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="bg-purple-500/10 border-purple-500/20 hover:bg-purple-500/20">
                    <Calendar className="w-4 h-4 mr-2" />
                    EPG Guide
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
                  <DialogHeader>
                    <DialogTitle>Electronic Program Guide</DialogTitle>
                  </DialogHeader>
                  {currentChannel && <EPGGuide channelId={currentChannel._row_id} />}
                </DialogContent>
              </Dialog>

              <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'player' | 'upload')} className="flex-1 max-w-md">
                <TabsList className="grid w-full grid-cols-2 bg-slate-900/50">
                  <TabsTrigger value="player">Player</TabsTrigger>
                  <TabsTrigger value="upload">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        <CategorySidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => {
            setSelectedCategory(cat);
            setShowFavorites(false);
            setShowVOD(false);
          }}
          favoritesCount={favorites.length}
          showFavorites={showFavorites}
          onShowFavorites={() => {
            setShowFavorites(!showFavorites);
            setShowVOD(false);
            setSelectedCategory('All Channels');
          }}
          vodCount={vodCount}
          showVOD={showVOD}
          onShowVOD={() => {
            setShowVOD(!showVOD);
            setShowFavorites(false);
            setSelectedCategory('All Channels');
          }}
        />

        <div className="flex-1 flex flex-col">
          {activeTab === 'player' && (
            <>
              {currentChannel && (
                <div className="border-b border-purple-500/20 bg-black">
                  <VideoPlayer
                    url={currentChannel.url}
                    onError={(error) => toast.error(error.message)}
                  />
                  <div className="p-4 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-t border-purple-500/20">
                    <h2 className="text-xl font-bold text-foreground">{currentChannel.name}</h2>
                    {currentChannel.group_title && (
                      <p className="text-sm text-purple-400/70">{currentChannel.group_title}</p>
                    )}
                  </div>
                </div>
              )}

              <div className="p-4 border-b border-purple-500/20 bg-card/50 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search channels..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-slate-900/50 border-purple-500/20"
                    />
                  </div>
                  <div className="text-sm text-purple-400/70">
                    {filteredChannels.length} channel{filteredChannels.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <ChannelGrid
                  channels={filteredChannels}
                  favoriteIds={favoriteIds}
                  onPlay={handlePlayChannel}
                  onToggleFavorite={handleToggleFavorite}
                  isLoading={isLoading}
                />
              </div>
            </>
          )}

          {activeTab === 'upload' && (
            <div className="flex-1 overflow-y-auto p-6">
              <PlaylistUploader />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Player;
