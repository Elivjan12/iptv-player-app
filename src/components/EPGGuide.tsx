import { useState, useEffect, useCallback } from 'react';
import { Clock, Calendar } from 'lucide-react';
import db from '../lib/shared/kliv-database.js';
import { format } from 'date-fns';

interface EPGGuideProps {
  channelId: number;
}

interface EPGProgram {
  _row_id: number;
  title: string;
  description: string;
  start_time: string;
  end_time: string;
}

export const EPGGuide = ({ channelId }: EPGGuideProps) => {
  const [programs, setPrograms] = useState<EPGProgram[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const loadPrograms = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data } = await db.query('epg_programs', {
        channel_id: `eq.${channelId}`,
      });
      
      // Sort by start time
      const sorted = data.sort((a: EPGProgram, b: EPGProgram) => 
        new Date(a.start_time).getTime() - new Date(b.start_time).getTime()
      );
      
      setPrograms(sorted);
    } catch (error) {
      console.error('Error loading EPG programs:', error);
    } finally {
      setIsLoading(false);
    }
  }, [channelId]);

  useEffect(() => {
    loadPrograms();
  }, [loadPrograms]);

  const getCurrentProgram = () => {
    const now = new Date();
    return programs.find(prog => {
      const start = new Date(prog.start_time);
      const end = new Date(prog.end_time);
      return now >= start && now <= end;
    });
  };

  const getCurrentOrNextProgram = () => {
    const current = getCurrentProgram();
    if (current) return current;
    
    // Return next program
    const now = new Date();
    return programs.find(prog => new Date(prog.start_time) > now);
  };

  const formatTime = (dateString: string) => {
    try {
      return format(new Date(dateString), 'HH:mm');
    } catch {
      return dateString;
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch {
      return dateString;
    }
  };

  const isProgramLive = (program: EPGProgram) => {
    const now = new Date();
    const start = new Date(program.start_time);
    const end = new Date(program.end_time);
    return now >= start && now <= end;
  };

  const currentProgram = getCurrentOrNextProgram();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-muted-foreground">Loading program guide...</p>
        </div>
      </div>
    );
  }

  if (programs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center">
        <Calendar className="w-12 h-12 text-muted-foreground mb-4" />
        <p className="text-lg font-medium">No program information available</p>
        <p className="text-sm text-muted-foreground mt-2">
          Program guide data will appear here when available
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Current/Next Program */}
      {currentProgram && (
        <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              {isProgramLive(currentProgram) ? 'Now Playing' : 'Coming Up Next'}
            </span>
          </div>
          <h3 className="text-xl font-bold mb-2">{currentProgram.title}</h3>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
            <span>{formatTime(currentProgram.start_time)}</span>
            <span>→</span>
            <span>{formatTime(currentProgram.end_time)}</span>
          </div>
          {currentProgram.description && (
            <p className="text-sm text-muted-foreground">{currentProgram.description}</p>
          )}
        </div>
      )}

      {/* Program Timeline */}
      <div className="space-y-2">
        <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
          Schedule
        </h4>
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {programs.map((program) => (
            <div
              key={program._row_id}
              className={`flex gap-3 p-3 rounded-lg border transition-all ${
                isProgramLive(program)
                  ? 'bg-primary/10 border-primary/50 shadow-sm'
                  : 'bg-card border-border hover:border-primary/30'
              }`}
            >
              <div className="flex-shrink-0 text-right min-w-[80px]">
                <div className="font-medium text-sm">{formatTime(program.start_time)}</div>
                <div className="text-xs text-muted-foreground">{formatTime(program.end_time)}</div>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h5 className="font-medium text-sm truncate">{program.title}</h5>
                  {isProgramLive(program) && (
                    <span className="flex-shrink-0 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full animate-pulse">
                      LIVE
                    </span>
                  )}
                </div>
                {program.description && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                    {program.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
