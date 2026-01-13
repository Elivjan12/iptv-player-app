import { useEffect, useState } from 'react';
import db from '../lib/shared/kliv-database.js';

export interface UserSettings {
  language: 'sq' | 'en';
  deviceType: 'auto' | 'android-tv' | 'android-box' | 'fire-tv' | 'mobile';
  timeFormat: '12h' | '24h';
  hideLive: boolean;
  hideVOD: boolean;
  hideSeries: boolean;
  liveSort: 'az' | 'za' | 'newest' | 'oldest';
  autoReload: boolean;
  externalPlayer: 'system' | 'mx' | 'vlc';
}

const defaultSettings: UserSettings = {
  language: 'sq',
  deviceType: 'auto',
  timeFormat: '24h',
  hideLive: false,
  hideVOD: false,
  hideSeries: false,
  liveSort: 'az',
  autoReload: false,
  externalPlayer: 'system',
};

export const useSettings = () => {
  const [settings, setSettings] = useState<UserSettings>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const { data } = await db.query('user_settings', {});
      if (data && data.length > 0) {
        const settingsObj = data.reduce((acc: Record<string, string>, item: { key: string; value: string }) => {
          acc[item.key] = item.value;
          return acc;
        }, {});
        
        setSettings({
          ...defaultSettings,
          ...settingsObj,
          hideLive: settingsObj.hideLive === 'true',
          hideVOD: settingsObj.hideVOD === 'true',
          hideSeries: settingsObj.hideSeries === 'true',
          autoReload: settingsObj.autoReload === 'true',
        });
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSetting = async (key: keyof UserSettings, value: string | number | boolean) => {
    try {
      // Delete existing setting if it exists
      await db.delete('user_settings', { key: `eq.${key}` });
      
      // Insert new setting
      await db.insert('user_settings', {
        key,
        value: String(value),
        updated_at: new Date().toISOString(),
      });
      
      // Update local state
      setSettings(prev => ({ ...prev, [key]: value }));
    } catch (error) {
      console.error('Error updating setting:', error);
      throw error;
    }
  };

  const resetSettings = async () => {
    try {
      await db.delete('user_settings', {});
      setSettings(defaultSettings);
    } catch (error) {
      console.error('Error resetting settings:', error);
      throw error;
    }
  };

  return {
    settings,
    isLoading,
    updateSetting,
    resetSettings,
  };
};
