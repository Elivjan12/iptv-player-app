import React from 'react';
import { Settings, Trash2, Globe, Clock, Monitor, Subtitles, RefreshCw, Info } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { useSettings } from '../hooks/use-settings';
import { useWatchHistory } from '../hooks/use-watch-history';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from './ui/alert-dialog';

export const SettingsPanel = () => {
  const { t } = useTranslation();
  const { settings, isLoading, updateSetting, resetSettings } = useSettings();
  const { clearHistory } = useWatchHistory();

  const handleClearHistory = async () => {
    try {
      await clearHistory();
      toast.success(t('historyCleared'));
    } catch (error) {
      toast.error(t('errorOccurred'));
    }
  };

  const handleResetSettings = async () => {
    try {
      await resetSettings();
      toast.success(t('settingsSaved'));
    } catch (error) {
      toast.error(t('errorOccurred'));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 shadow-lg shadow-purple-500/20">
          <Settings className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            {t('settingsTitle')}
          </h2>
          <p className="text-sm text-muted-foreground">{t('general')}</p>
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-8 text-muted-foreground">{t('loading')}</div>
      ) : (
        <div className="space-y-6">
          {/* Language & Device */}
          <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Globe className="w-5 h-5 text-purple-400" />
              {t('general')}
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="language" className="text-muted-foreground">{t('language')}</Label>
                <Select
                  value={settings.language}
                  onValueChange={(value) => updateSetting('language', value)}
                >
                  <SelectTrigger className="w-48 bg-slate-900/50 border-purple-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sq">Shqip</SelectItem>
                    <SelectItem value="en">English</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <Label htmlFor="deviceType" className="text-muted-foreground">{t('deviceType')}</Label>
                <Select
                  value={settings.deviceType}
                  onValueChange={(value: string) => updateSetting('deviceType', value)}
                >
                  <SelectTrigger className="w-48 bg-slate-900/50 border-purple-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="auto">{t('auto')}</SelectItem>
                    <SelectItem value="android-tv">{t('androidTV')}</SelectItem>
                    <SelectItem value="android-box">{t('androidBox')}</SelectItem>
                    <SelectItem value="fire-tv">{t('fireTV')}</SelectItem>
                    <SelectItem value="mobile">{t('mobile')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <Label htmlFor="timeFormat" className="text-muted-foreground">{t('timeFormat')}</Label>
                <Select
                  value={settings.timeFormat}
                  onValueChange={(value: string) => updateSetting('timeFormat', value)}
                >
                  <SelectTrigger className="w-48 bg-slate-900/50 border-purple-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12h">{t('format12')}</SelectItem>
                    <SelectItem value="24h">{t('format24')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Monitor className="w-5 h-5 text-purple-400" />
              {t('appearance')}
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="hideLive">{t('hideLive')}</Label>
                  <p className="text-xs text-muted-foreground">Fsheh Live TV nga kategoritë</p>
                </div>
                <Switch
                  id="hideLive"
                  checked={settings.hideLive}
                  onCheckedChange={(checked) => updateSetting('hideLive', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="hideVOD">{t('hideVOD')}</Label>
                  <p className="text-xs text-muted-foreground">Fsheh Filma nga kategoritë</p>
                </div>
                <Switch
                  id="hideVOD"
                  checked={settings.hideVOD}
                  onCheckedChange={(checked) => updateSetting('hideVOD', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="hideSeries">{t('hideSeries')}</Label>
                  <p className="text-xs text-muted-foreground">Fsheh Seriale nga kategoritë</p>
                </div>
                <Switch
                  id="hideSeries"
                  checked={settings.hideSeries}
                  onCheckedChange={(checked) => updateSetting('hideSeries', checked)}
                />
              </div>
            </div>
          </div>

          {/* Playback */}
          <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Subtitles className="w-5 h-5 text-purple-400" />
              {t('playback')}
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="liveSort" className="text-muted-foreground">{t('liveSort')}</Label>
                <Select
                  value={settings.liveSort}
                  onValueChange={(value: string) => updateSetting('liveSort', value)}
                >
                  <SelectTrigger className="w-48 bg-slate-900/50 border-purple-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="az">{t('az')}</SelectItem>
                    <SelectItem value="za">{t('za')}</SelectItem>
                    <SelectItem value="newest">{t('newest')}</SelectItem>
                    <SelectItem value="oldest">{t('oldest')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label htmlFor="autoReload">{t('autoReload')}</Label>
                  <p className="text-xs text-muted-foreground">Rifreskon automatikisht playlist</p>
                </div>
                <Switch
                  id="autoReload"
                  checked={settings.autoReload}
                  onCheckedChange={(checked) => updateSetting('autoReload', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <Label htmlFor="externalPlayer" className="text-muted-foreground">{t('externalPlayer')}</Label>
                <Select
                  value={settings.externalPlayer}
                  onValueChange={(value: string) => updateSetting('externalPlayer', value)}
                >
                  <SelectTrigger className="w-48 bg-slate-900/50 border-purple-500/20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="system">{t('systemDefault')}</SelectItem>
                    <SelectItem value="mx">{t('mxPlayer')}</SelectItem>
                    <SelectItem value="vlc">{t('vlc')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Data Management */}
          <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-red-400" />
              Menaxhimi i të Dhënave
            </h3>
            
            <div className="space-y-4">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="w-full bg-red-500/10 border-red-500/20 hover:bg-red-500/20 text-red-400">
                    <Trash2 className="w-4 h-4 mr-2" />
                    {t('clearHistory')}
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Fshi Historikun?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Kjo veprim do të fshijë të gjithë historikun e shikimeve. Kjo veprim nuk mund të anulohet.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>{t('cancel')}</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClearHistory} className="bg-red-600 hover:bg-red-500">
                      {t('confirm')}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>

          {/* About */}
          <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-400" />
              {t('about')}
            </h3>
            
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><strong className="text-foreground">{t('appName')}</strong> - IPTV Player</p>
              <p><strong className="text-foreground">{t('version')}</strong> 1.0.0</p>
              <p className="pt-2">TvKudo është një aplikacion modern për streaming të kanaleve IPTV me mbështetje për M3U dhe Xtream Codes.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
