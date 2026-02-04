'use client';

import { Home, Search, Library, Plus, Heart } from 'lucide-react';

export default function Sidebar() {
  return (
    <div className="flex flex-col w-64 bg-black h-full p-6 gap-6">
      {/* Logo */}
      <div className="mb-4">
        <svg viewBox="0 0 1134 340" className="h-10 w-auto fill-white">
          <path d="M170 169.5c-93.9 0-170 76.1-170 170s76.1 170 170 170 170-76.1 170-170-76.1-170-170-170zm77.9 245.3c-3.1 5.1-9.7 6.7-14.7 3.6-40.3-24.6-91.1-30.2-150.8-16.5-5.8 1.3-11.5-2.2-12.8-8-.8-5.8 2.2-11.5 8-12.8 65.5-15 121.9-8.5 167.8 19.1 4.9 3.1 6.6 9.6 3.5 14.6zm21-46.7c-3.9 6.3-12.2 8.3-18.6 4.4-46-28.3-116-36.4-170.3-19.9-6.9 2.1-14.2-1.8-16.3-8.7-2.1-6.9 1.8-14.2 8.7-16.3 62-18.8 140.5-9.7 194.2 22.8 6.4 3.9 8.4 12.2 4.5 18.5zm1.8-48.7c-55.2-32.8-146.2-35.8-198.9-19.8-8.3 2.5-17-2.2-19.5-10.5s2.2-17 10.5-19.5c60.5-18.4 162-14.8 227.3 22.9 7.5 4.4 10 14 5.6 21.5-4.4 7.4-14 9.9-21.5 5.5h-.5z"/>
        </svg>
      </div>
      
      {/* Navigation */}
      <nav className="flex flex-col gap-4">
        <a href="#" className="flex items-center gap-4 text-white hover:text-white group">
          <Home className="w-6 h-6" />
          <span className="font-bold text-sm">Home</span>
        </a>
        <a href="#" className="flex items-center gap-4 text-[#b3b3b3] hover:text-white group">
          <Search className="w-6 h-6" />
          <span className="font-bold text-sm">Search</span>
        </a>
        <a href="#" className="flex items-center gap-4 text-[#b3b3b3] hover:text-white group">
          <Library className="w-6 h-6" />
          <span className="font-bold text-sm">Your Library</span>
        </a>
      </nav>

      {/* Spacing */}
      <div className="h-6"></div>

      {/* Create & Liked */}
      <div className="flex flex-col gap-4">
        <a href="#" className="flex items-center gap-4 text-[#b3b3b3] hover:text-white group">
          <Plus className="w-6 h-6" />
          <span className="font-bold text-sm">Create Playlist</span>
        </a>
        <a href="#" className="flex items-center gap-4 text-[#b3b3b3] hover:text-white group">
          <div className="w-6 h-6 bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center rounded-sm">
            <Heart className="w-3 h-3 fill-white text-white" />
          </div>
          <span className="font-bold text-sm">Liked Songs</span>
        </a>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-800"></div>

      {/* Playlists */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex flex-col gap-3">
          {['Chill Vibes', 'Workout Mix', 'Focus Flow', 'Party Hits', 'Road Trip', 'Late Night Jazz'].map((playlist) => (
            <a key={playlist} href="#" className="text-sm text-[#b3b3b3] hover:text-white transition-colors">
              {playlist}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
