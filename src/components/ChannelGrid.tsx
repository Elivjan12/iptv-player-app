import { ChannelCard } from './ChannelCard';

interface M3UChannel {
  _row_id?: number;
  name: string;
  url: string;
  logo?: string;
  groupTitle?: string;
  isVOD?: boolean;
}

interface ChannelGridProps {
  channels: M3UChannel[];
  favoriteIds: Set<number>;
  onPlay: (channel: M3UChannel) => void;
  onToggleFavorite: (channel: M3UChannel) => void;
  isLoading?: boolean;
}

export const ChannelGrid = ({ channels, favoriteIds, onPlay, onToggleFavorite, isLoading }: ChannelGridProps) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground">Loading channels...</p>
        </div>
      </div>
    );
  }

  if (channels.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="text-6xl mb-4">📺</div>
          <p className="text-xl text-muted-foreground">No channels found</p>
          <p className="text-sm text-muted-foreground mt-2">
            Upload a playlist to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {channels.map((channel) => (
        <ChannelCard
          key={channel._row_id || channel.url}
          channel={channel}
          isFavorite={favoriteIds.has(channel._row_id || 0)}
          onPlay={onPlay}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
};
