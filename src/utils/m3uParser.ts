export interface M3UChannel {
  name: string;
  url: string;
  logo?: string;
  groupTitle?: string;
  tvgId?: string;
  tvgName?: string;
  tvgLogo?: string;
  isVOD: boolean;
}

export interface PlatedPlaylist {
  name: string;
  channels: M3UChannel[];
  groups: Set<string>;
}

export function parseM3U(content: string): M3UChannel[] {
  const lines = content.split('\n');
  const channels: M3UChannel[] = [];
  let currentChannel: Partial<M3UChannel> = {};
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    
    if (!line) continue;
    
    if (line.startsWith('#EXTINF:')) {
      const info = line.substring(8);
      const attributes: Record<string, string> = {};
      
      const attrRegex = /([a-zA-Z0-9-]+)="([^"]*)"/g;
      let match;
      
      while ((match = attrRegex.exec(info)) !== null) {
        const key = match[1].toLowerCase();
        const value = match[2];
        attributes[key] = value;
      }
      
      const nameMatch = info.match(/,(.+)$/);
      const name = nameMatch ? nameMatch[1].trim() : 'Unknown Channel';
      
      currentChannel = {
        name,
        tvgId: attributes['tvg-id'],
        tvgName: attributes['tvg-name'],
        tvgLogo: attributes['tvg-logo'],
        logo: attributes['tvg-logo'] || attributes['logo'],
        groupTitle: attributes['group-title'],
        isVOD: false,
      };
    } else if (!line.startsWith('#')) {
      const url = line.trim();
      
      if (url && currentChannel.name) {
        currentChannel.url = url;
        channels.push({
          name: currentChannel.name,
          url: currentChannel.url,
          logo: currentChannel.logo,
          groupTitle: currentChannel.groupTitle || 'Uncategorized',
          tvgId: currentChannel.tvgId,
          tvgName: currentChannel.tvgName,
          tvgLogo: currentChannel.tvgLogo,
          isVOD: currentChannel.isVOD || false,
        });
        
        currentChannel = {};
      }
    }
  }
  
  return channels;
}

export function detectVODChannels(channels: M3UChannel[]): M3UChannel[] {
  return channels.map(channel => {
    const vodPatterns = [
      /vod/i,
      /movie/i,
      /film/i,
      /series/i,
      /vod/i,
      /\/vod\//i,
      /\/movies\//i,
    ];
    
    const isVOD = vodPatterns.some(pattern => 
      pattern.test(channel.name) || 
      pattern.test(channel.url) ||
      pattern.test(channel.groupTitle || '')
    );
    
    return {
      ...channel,
      isVOD,
    };
  });
}

export function groupChannelsByCategory(channels: M3UChannel[]): Map<string, M3UChannel[]> {
  const groups = new Map<string, M3UChannel[]>();
  
  channels.forEach(channel => {
    const group = channel.groupTitle || 'Uncategorized';
    if (!groups.has(group)) {
      groups.set(group, []);
    }
    groups.get(group)!.push(channel);
  });
  
  return groups;
}

export function filterChannels(
  channels: M3UChannel[],
  searchQuery: string,
  selectedGroup?: string
): M3UChannel[] {
  let filtered = channels;
  
  if (selectedGroup && selectedGroup !== 'All Channels') {
    filtered = filtered.filter(ch => ch.groupTitle === selectedGroup);
  }
  
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(ch => 
      ch.name.toLowerCase().includes(query) ||
      (ch.groupTitle && ch.groupTitle.toLowerCase().includes(query))
    );
  }
  
  return filtered;
}
