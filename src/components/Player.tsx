'use client';

import { Play, SkipBack, SkipForward, Shuffle, Repeat, Mic2, Volume2, Heart, Maximize2 } from 'lucide-react';

export default function Player() {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-24 bg-[#181818] border-t border-[#282828] px-4 flex items-center justify-between">
      {/* Current Track Info */}
      <div className="flex items-center gap-4 flex-1 min-w-[180px]">
        <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded flex-shrink-0"></div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-sm font-medium text-white truncate hover:underline cursor-pointer">
            Blinding Lights
          </span>
          <span className="text-xs text-[#b3b3b3] truncate hover:underline cursor-pointer">
            The Weeknd
          </span>
        </div>
        <button className="ml-4 text-[#b3b3b3] hover:text-white transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Player Controls */}
      <div className="flex flex-col items-center gap-2 flex-[2] max-w-[722px]">
        <div className="flex items-center gap-4">
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <Shuffle className="w-4 h-4" />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipBack className="w-4 h-4 fill-current" />
          </button>
          <button className="bg-white hover:bg-white/90 text-black rounded-full p-2 transition-all hover:scale-105">
            <Play className="w-5 h-5 fill-current" />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
          <button className="text-[#b3b3b3] hover:text-white transition-colors">
            <Repeat className="w-4 h-4" />
          </button>
        </div>
        
        {/* Progress Bar */}
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs text-[#b3b3b3] min-w-[40px] text-right">2:34</span>
          <div className="flex-1 h-1 bg-[#4d4d4d] rounded-full group cursor-pointer relative">
            <div className="absolute h-1 bg-white rounded-full w-[40%] group-hover:bg-[#1db954] transition-colors">
              <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100"></div>
            </div>
          </div>
          <span className="text-xs text-[#b3b3b3] min-w-[40px]">4:21</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center gap-3 flex-1 justify-end min-w-[180px]">
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Mic2 className="w-4 h-4" />
        </button>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Volume2 className="w-4 h-4" />
        </button>
        <div className="w-24 h-1 bg-[#4d4d4d] rounded-full group cursor-pointer relative">
          <div className="absolute h-1 bg-white rounded-full w-[70%] group-hover:bg-[#1db954] transition-colors">
            <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100"></div>
          </div>
        </div>
        <button className="text-[#b3b3b3] hover:text-white transition-colors">
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
