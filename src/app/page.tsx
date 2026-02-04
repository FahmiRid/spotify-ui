'use client';

import Sidebar from '@/components/Sidebar';
import Player from '@/components/Player';
import { Clock, Play } from 'lucide-react';

export default function Home() {
  const playlists = [
    { name: 'Today\'s Top Hits', subtitle: 'Ed Sheeran is on top of the Hottest 50!', gradient: 'from-rose-500 to-orange-400' },
    { name: 'RapCaviar', subtitle: 'New music from Drake, 21 Savage and more.', gradient: 'from-purple-600 to-pink-500' },
    { name: 'All Out 2010s', subtitle: 'The biggest songs of the 2010s.', gradient: 'from-blue-500 to-cyan-400' },
    { name: 'Rock Classics', subtitle: 'Rock legends & epic songs that continue to inspire.', gradient: 'from-amber-500 to-red-500' },
    { name: 'Chill Hits', subtitle: 'Kick back to the best new and recent chill hits.', gradient: 'from-green-500 to-teal-400' },
    { name: 'Viva Latino', subtitle: 'Today\'s top Latin hits.', gradient: 'from-pink-500 to-purple-600' },
  ];

  const recentlyPlayed = [
    { name: 'Liked Songs', count: '247 songs', gradient: 'from-purple-600 via-blue-500 to-indigo-600' },
    { name: 'Discover Weekly', artist: 'Your weekly mixtape', gradient: 'from-indigo-900 to-purple-900' },
    { name: 'Daily Mix 1', artist: 'The Weeknd, Drake, and more', gradient: 'from-red-500 to-orange-500' },
  ];

  return (
    <div className="flex h-screen bg-black">
      <Sidebar />
      
      <main className="flex-1 overflow-y-auto pb-24">
        {/* Header with gradient */}
        <div className="h-80 bg-gradient-to-b from-indigo-600 to-[#121212] p-8 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent"></div>
          <div className="relative z-10">
            <h1 className="text-3xl font-bold text-white mb-6">Good evening</h1>
            
            {/* Recently Played Grid */}
            <div className="grid grid-cols-3 gap-4">
              {recentlyPlayed.map((item) => (
                <div 
                  key={item.name}
                  className="bg-white/10 backdrop-blur-sm hover:bg-white/20 rounded flex items-center gap-4 overflow-hidden group cursor-pointer transition-all"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${item.gradient} flex-shrink-0`}></div>
                  <span className="font-bold text-white flex-1 truncate">{item.name}</span>
                  <button className="w-12 h-12 bg-[#1db954] rounded-full flex items-center justify-center mr-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-xl">
                    <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="bg-gradient-to-b from-[#121212] to-black p-8">
          {/* Spotify Playlists Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">Spotify Playlists</h2>
              <a href="#" className="text-sm font-bold text-[#b3b3b3] hover:text-white hover:underline">
                Show all
              </a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {playlists.map((playlist) => (
                <div 
                  key={playlist.name}
                  className="bg-[#181818] hover:bg-[#282828] rounded-lg p-4 cursor-pointer transition-all group"
                >
                  <div className="relative mb-4">
                    <div className={`w-full aspect-square bg-gradient-to-br ${playlist.gradient} rounded-md shadow-2xl`}></div>
                    <button className="absolute bottom-2 right-2 w-12 h-12 bg-[#1db954] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-2xl hover:scale-105 hover:bg-[#1ed760]">
                      <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                    </button>
                  </div>
                  <h3 className="font-bold text-white mb-2 truncate">{playlist.name}</h3>
                  <p className="text-sm text-[#b3b3b3] line-clamp-2">{playlist.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Focus Section */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">Focus</h2>
              <a href="#" className="text-sm font-bold text-[#b3b3b3] hover:text-white hover:underline">
                Show all
              </a>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {[
                { name: 'Peaceful Piano', subtitle: 'Relax and indulge with beautiful piano pieces', gradient: 'from-sky-400 to-blue-600' },
                { name: 'Deep Focus', subtitle: 'Keep calm and focus with ambient and post-rock music', gradient: 'from-violet-500 to-purple-700' },
                { name: 'Instrumental Study', subtitle: 'Focus with soft study music in the background', gradient: 'from-emerald-400 to-green-600' },
                { name: 'Jazz Vibes', subtitle: 'The original chill instrumental beats playlist', gradient: 'from-orange-400 to-red-600' },
              ].map((item) => (
                <div 
                  key={item.name}
                  className="bg-[#181818] hover:bg-[#282828] rounded-lg p-4 cursor-pointer transition-all group"
                >
                  <div className="relative mb-4">
                    <div className={`w-full aspect-square bg-gradient-to-br ${item.gradient} rounded-md shadow-2xl`}></div>
                    <button className="absolute bottom-2 right-2 w-12 h-12 bg-[#1db954] rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-2xl hover:scale-105 hover:bg-[#1ed760]">
                      <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                    </button>
                  </div>
                  <h3 className="font-bold text-white mb-2 truncate">{item.name}</h3>
                  <p className="text-sm text-[#b3b3b3] line-clamp-2">{item.subtitle}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      
      <Player />
    </div>
  );
}
