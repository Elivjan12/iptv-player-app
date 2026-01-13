import { Play, Star } from 'lucide-react';

interface M3UChannel {
  _row_id?: number;
  name: string;
  url: string;
  logo?: string;
  groupTitle?: string;
  isVOD?: boolean;
}

interface ChannelCardProps {
  channel: M3UChannel;
  isFavorite: boolean;
  onPlay: (channel: M3UChannel) => void;
  onToggleFavorite: (channel: M3UChannel) => void;
}

export const ChannelCard = ({ channel, isFavorite, onPlay, onToggleFavorite }: ChannelCardProps) => {
  return (
    <div className="group relative bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-lg overflow-hidden hover:border-purple-500/50 transition-all duration-200 hover:shadow-lg hover:shadow-purple-500/10">
      <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center relative">
        {channel.logo ? (
          <img
            src={channel.logo}
            alt={channel.name}
            className="max-w-full max-h-full object-contain p-4"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="text-4xl font-bold text-purple-400/50 text-center p-4">
            {channel.name.slice(0, 2).toUpperCase()}
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-purple-950/90 via-purple-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button
            onClick={() => onPlay(channel)}
            className="p-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full hover:from-purple-500 hover:to-blue-500 transition-colors transform hover:scale-110 shadow-lg shadow-purple-500/30"
            title="Play"
          >
            <Play className="w-6 h-6" fill="currentColor" />
          </button>
        </div>
      </div>
      
      <div className="p-3 bg-gradient-to-r from-purple-500/5 to-blue-500/5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-medium text-sm text-foreground truncate" title={channel.name}>
              {channel.name}
            </h3>
            {channel.groupTitle && (
              <p className="text-xs text-purple-400/70 truncate" title={channel.groupTitle}>
                {channel.groupTitle}
              </p>
            )}
          </div>
          
          <button
            onClick={() => onToggleFavorite(channel)}
            className={`p-2 rounded transition-colors flex-shrink-0 ${
              isFavorite
                ? 'text-yellow-500 hover:text-yellow-400'
                : 'text-muted-foreground hover:text-foreground'
            }`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
};
