import { useEffect, useState, useCallback } from 'react';
import db from '../lib/shared/kliv-database.js';

export interface WatchHistoryItem {
  _row_id: number;
  channel_id: number;
  content_type: 'live' | 'movie' | 'series';
  watched_at: string;
  duration_seconds: number;
  completed: number;
  progress_percent: number;
}

export const useWatchHistory = () => {
  const [history, setHistory] = useState<WatchHistoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const { data } = await db.query('watch_history', {
        order: '-watched_at',
        limit: 50
      });
      setHistory(data || []);
    } catch (error) {
      console.error('Error loading watch history:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addToHistory = async (
    channelId: number,
    contentType: 'live' | 'movie' | 'series',
    durationSeconds: number = 0,
    progressPercent: number = 0
  ) => {
    try {
      await db.insert('watch_history', {
        channel_id: channelId,
        content_type: contentType,
        watched_at: new Date().toISOString(),
        duration_seconds: durationSeconds,
        completed: progressPercent >= 95 ? 1 : 0,
        progress_percent: progressPercent,
      });
      
      await loadHistory();
    } catch (error) {
      console.error('Error adding to watch history:', error);
    }
  };

  const clearHistory = async () => {
    try {
      await db.delete('watch_history', {});
      setHistory([]);
    } catch (error) {
      console.error('Error clearing history:', error);
      throw error;
    }
  };

  const getContinueWatching = useCallback(() => {
    return history.filter(item => item.progress_percent > 0 && item.progress_percent < 95);
  }, [history]);

  const getRecentlyWatched = useCallback((limit: number = 10) => {
    return history.slice(0, limit);
  }, [history]);

  return {
    history,
    isLoading,
    addToHistory,
    clearHistory,
    getContinueWatching,
    getRecentlyWatched,
    loadHistory,
  };
};
