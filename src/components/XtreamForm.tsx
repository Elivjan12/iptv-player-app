import React, { useState } from 'react';
import { Server, Key, User, Lock, Loader2 } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { toast } from 'sonner';
import db from '../lib/shared/kliv-database.js';

interface XtreamFormProps {
  onSuccess?: () => void;
}

export const XtreamForm = ({ onSuccess }: XtreamFormProps) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [url, setUrl] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleConnect = async () => {
    if (!url || !username || !password) {
      toast.error('Ju lutem plotësoni të gjitha fushat');
      return;
    }

    setIsLoading(true);
    
    try {
      // Test connection and get account info
      const baseUrl = url.replace(/\/$/, '');
      const testUrl = `${baseUrl}/player_api.php?username=${username}&password=${password}&action=account_info`;
      
      const response = await fetch(testUrl);
      const data = await response.json();

      if (data.user_info?.status === 'active') {
        // Create playlist entry
        const expirationDate = data.user_info.exp_date 
          ? new Date(data.user_info.exp_date * 1000).toISOString() 
          : null;

        await db.insert('playlists', {
          name: `Xtream: ${username}`,
          is_xtream: 1,
          xtream_url: url,
          xtream_username: username,
          xtream_password: password,
          expires_at: expirationDate,
          last_loaded: new Date().toISOString(),
          is_active: 1,
        });

        toast.success('Lidhja me Xtream Codes u bë me sukses!');
        
        // Deactivate other playlists
        const { data: playlists } = await db.query('playlists', {});
        for (const playlist of playlists) {
          if (playlist.xtream_url !== url) {
            await db.update('playlists', { _row_id: `eq.${playlist._row_id}` }, { is_active: 0 });
          }
        }

        if (onSuccess) {
          onSuccess();
        }
      } else {
        toast.error('Lidhja dështoi. Kontrolloni të dhënat.');
      }
    } catch (error) {
      console.error('Xtream connection error:', error);
      toast.error('Ndodhi një gabim gjatë lidhjes');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Server className="w-5 h-5 text-purple-400" />
        <h3 className="text-lg font-semibold text-foreground">{t('xtreamCodes')}</h3>
      </div>

      <div className="space-y-3">
        <div>
          <Label htmlFor="xtream-url" className="text-sm text-muted-foreground">
            {t('xtreamUrl')} *
          </Label>
          <div className="relative">
            <Input
              id="xtream-url"
              type="text"
              placeholder="http://example.com:8080"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isLoading}
              className="bg-slate-900/50 border-purple-500/20 pl-10"
            />
            <Server className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        <div>
          <Label htmlFor="xtream-username" className="text-sm text-muted-foreground">
            {t('xtreamUsername')} *
          </Label>
          <div className="relative">
            <Input
              id="xtream-username"
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading}
              className="bg-slate-900/50 border-purple-500/20 pl-10"
            />
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        <div>
          <Label htmlFor="xtream-password" className="text-sm text-muted-foreground">
            {t('xtreamPassword')} *
          </Label>
          <div className="relative">
            <Input
              id="xtream-password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isLoading}
              className="bg-slate-900/50 border-purple-500/20 pl-10"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleConnect();
                }
              }}
            />
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        <Button
          onClick={handleConnect}
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/20"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              {t('loading')}
            </>
          ) : (
            <>
              <Key className="w-4 h-4 mr-2" />
              {t('connectXtream')}
            </>
          )}
        </Button>
      </div>
    </div>
  );
};
