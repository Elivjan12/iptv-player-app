import React, { useState, useRef, useEffect } from 'react';
import { Upload, FileText, X, RefreshCw, Calendar } from 'lucide-react';
import { parseM3U, detectVODChannels } from '../utils/m3uParser';
import { useTranslation } from '../contexts/LanguageContext';
import db from '../lib/shared/kliv-database.js';
import { toast } from 'sonner';
import { XtreamForm } from './XtreamForm';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface Playlist {
  _row_id: number;
  name: string;
  is_active: boolean;
  is_xtream?: number;
  expires_at?: string;
  last_loaded?: string;
}

interface PlaylistUploaderProps {
  onPlaylistChange?: () => void;
}

export const PlaylistUploader = ({ onPlaylistChange }: PlaylistUploaderProps) => {
  const { t } = useTranslation();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadedPlaylists, setUploadedPlaylists] = useState<Playlist[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadPlaylists();
  }, []);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    
    try {
      const content = await file.text();
      const channels = parseM3U(content);
      const channelsWithVOD = detectVODChannels(channels);

      const playlist = await db.insert('playlists', {
        name: file.name.replace('.m3u', ''),
        content: content,
        is_active: false,
        is_xtream: 0,
        last_loaded: new Date().toISOString(),
      });

      const playlistId = playlist._row_id;

      for (const channel of channelsWithVOD) {
        await db.insert('channels', {
          playlist_id: playlistId,
          name: channel.name,
          url: channel.url,
          logo: channel.logo || '',
          group_title: channel.groupTitle || '',
          tvg_id: channel.tvgId || '',
          tvg_name: channel.tvgName || '',
          tvg_logo: channel.tvgLogo || '',
          is_vod: channel.isVOD ? 1 : 0,
          content_type: channel.isVOD ? 'movie' : 'live',
        });
      }

      await loadPlaylists();
      toast.success(`Loaded ${channelsWithVOD.length} channels from ${file.name}`);
      
      if (onPlaylistChange) {
        onPlaylistChange();
      }
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error uploading playlist:', error);
      toast.error('Failed to load playlist. Please check the file format.');
    } finally {
      setIsUploading(false);
    }
  };

  const loadPlaylists = async () => {
    try {
      const { data } = await db.query('playlists', {});
      setUploadedPlaylists(data);
    } catch (error) {
      console.error('Error loading playlists:', error);
    }
  };

  const handleDeletePlaylist = async (playlistId: number) => {
    try {
      await db.delete('channels', { playlist_id: `eq.${playlistId}` });
      await db.delete('playlists', { _row_id: `eq.${playlistId}` });
      await loadPlaylists();
      toast.success(t('playlistDeleted'));
      
      if (onPlaylistChange) {
        onPlaylistChange();
      }
    } catch (error) {
      console.error('Error deleting playlist:', error);
      toast.error(t('errorOccurred'));
    }
  };

  const handleSetActive = async (playlistId: number) => {
    try {
      await db.update(
        'playlists',
        { _row_id: `neq.${playlistId}` },
        { is_active: 0 }
      );
      await db.update(
        'playlists',
        { _row_id: `eq.${playlistId}` },
        { is_active: 1, last_loaded: new Date().toISOString() }
      );
      await loadPlaylists();
      toast.success(t('playlistActivated'));
      
      if (onPlaylistChange) {
        onPlaylistChange();
      }
    } catch (error) {
      console.error('Error activating playlist:', error);
      toast.error(t('errorOccurred'));
    }
  };

  const formatExpirationDate = (dateString: string | undefined) => {
    if (!dateString) return t('never');
    const date = new Date(dateString);
    const now = new Date();
    const isExpired = date < now;
    
    return (
      <span className={isExpired ? 'text-red-400' : 'text-green-400'}>
        {date.toLocaleDateString('sq-AL')}
        {isExpired && ' (Skaduar)'}
      </span>
    );
  };

  return (
    <div className="space-y-4">
      <Tabs defaultValue="m3u" className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-slate-900/50">
          <TabsTrigger value="m3u">M3U Playlist</TabsTrigger>
          <TabsTrigger value="xtream">Xtream Codes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="m3u" className="space-y-4">
          <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
            <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              <Upload className="w-5 h-5 text-purple-400" />
              {t('uploadPlaylist')}
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".m3u,.m3u8"
                  onChange={handleFileUpload}
                  disabled={isUploading}
                  className="flex-1 text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-purple-600 file:to-blue-600 file:text-white hover:file:from-purple-500 hover:file:to-blue-500 file:cursor-pointer disabled:opacity-50"
                />
                
                {isUploading && (
                  <div className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                )}
              </div>
              
              <p className="text-sm text-purple-400/70">
                {t('uploadM3U')}
              </p>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="xtream">
          <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
            <XtreamForm onSuccess={() => {
              loadPlaylists();
              if (onPlaylistChange) {
                onPlaylistChange();
              }
            }} />
          </div>
        </TabsContent>
      </Tabs>

      {uploadedPlaylists.length > 0 && (
        <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              <FileText className="w-5 h-5 text-purple-400" />
              {t('changePlaylist')}
            </h3>
            <button
              onClick={loadPlaylists}
              className="p-2 text-purple-400 hover:bg-purple-500/10 rounded-lg transition-colors"
              title="Rifresko"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-2">
            {uploadedPlaylists.map((playlist) => (
              <div
                key={playlist._row_id}
                className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-purple-500/20"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-foreground">{playlist.name}</p>
                    {playlist.is_xtream === 1 && (
                      <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">
                        Xtream
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <p className={playlist.is_active ? 'text-purple-400' : 'text-muted-foreground'}>
                      {playlist.is_active ? '✓ ' + t('active') : t('inactive')}
                    </p>
                    {playlist.expires_at && (
                      <>
                        <span className="text-muted-foreground">•</span>
                        <p className="text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatExpirationDate(playlist.expires_at)}
                        </p>
                      </>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {!playlist.is_active && (
                    <button
                      onClick={() => handleSetActive(playlist._row_id)}
                      className="px-3 py-1.5 text-sm bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-500 hover:to-blue-500 transition-colors shadow-lg shadow-purple-500/20"
                    >
                      {t('activate')}
                    </button>
                  )}
                  
                  <button
                    onClick={() => handleDeletePlaylist(playlist._row_id)}
                    className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                    title={t('delete')}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
