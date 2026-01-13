import { useState } from 'react';
import { ChevronRight, ChevronDown, Video } from 'lucide-react';

interface Category {
  name: string;
  count: number;
}

interface CategorySidebarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  favoritesCount: number;
  showFavorites: boolean;
  onShowFavorites: () => void;
  vodCount: number;
  showVOD: boolean;
  onShowVOD: () => void;
}

export const CategorySidebar = ({
  categories,
  selectedCategory,
  onSelectCategory,
  favoritesCount,
  showFavorites,
  onShowFavorites,
  vodCount,
  showVOD,
  onShowVOD,
}: CategorySidebarProps) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className={`${isExpanded ? 'w-64' : 'w-16'} transition-all duration-300 bg-card/50 backdrop-blur-sm border-r border-purple-500/20 flex flex-col`}>
      <div className="p-4 border-b border-purple-500/20">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex items-center justify-between text-foreground hover:text-purple-400 transition-colors"
        >
          {isExpanded && (
            <>
              <span className="font-bold">Categories</span>
              {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </>
          )}
          {!isExpanded && <ChevronRight className="w-4 h-4 mx-auto" />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        <button
          onClick={() => onSelectCategory('All Channels')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
            selectedCategory === 'All Channels'
              ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
              : 'text-muted-foreground hover:bg-purple-500/10 hover:text-purple-400'
          }`}
        >
          <div className="w-6 h-6 flex items-center justify-center">
            📺
          </div>
          {isExpanded && (
            <>
              <span className="flex-1 text-left truncate">All Channels</span>
            </>
          )}
        </button>

        {favoritesCount > 0 && (
          <button
            onClick={onShowFavorites}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              showFavorites
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                : 'text-muted-foreground hover:bg-purple-500/10 hover:text-purple-400'
            }`}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              ⭐
            </div>
            {isExpanded && (
              <>
                <span className="flex-1 text-left truncate">Favorites</span>
                <span className="text-xs bg-purple-500/20 px-2 py-0.5 rounded-full">
                  {favoritesCount}
                </span>
              </>
            )}
          </button>
        )}

        {vodCount > 0 && (
          <button
            onClick={onShowVOD}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              showVOD
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                : 'text-muted-foreground hover:bg-purple-500/10 hover:text-purple-400'
            }`}
          >
            <Video className="w-4 h-4" />
            {isExpanded && (
              <>
                <span className="flex-1 text-left truncate">VOD</span>
                <span className="text-xs bg-purple-500/20 px-2 py-0.5 rounded-full">
                  {vodCount}
                </span>
              </>
            )}
          </button>
        )}

        {isExpanded && categories.length > 0 && (
          <div className="pt-2">
            <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Groups
            </div>
          </div>
        )}

        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => onSelectCategory(category.name)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              selectedCategory === category.name
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/20'
                : 'text-muted-foreground hover:bg-purple-500/10 hover:text-purple-400'
            }`}
          >
            <div className="w-6 h-6 flex items-center justify-center">
              📂
            </div>
            {isExpanded && (
              <>
                <span className="flex-1 text-left truncate" title={category.name}>
                  {category.name}
                </span>
                <span className="text-xs bg-purple-500/20 px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
