import React from 'react';
import MainLayout from '@/components/layout/MainLayout';
import { Link } from 'react-router-dom';

const genres = [
  { id: 'vpop', name: 'V-Pop', color: 'from-purple-500 to-pink-500' },
  { id: 'kpop', name: 'K-Pop', color: 'from-blue-500 to-cyan-500' },
  { id: 'usuk', name: 'US-UK', color: 'from-green-500 to-teal-500' },
  { id: 'edm', name: 'EDM', color: 'from-yellow-500 to-orange-500' },
  { id: 'rap', name: 'Rap Việt', color: 'from-red-500 to-pink-500' },
  { id: 'ballad', name: 'Ballad', color: 'from-indigo-500 to-purple-500' },
  { id: 'acoustic', name: 'Acoustic', color: 'from-amber-500 to-yellow-500' },
  { id: 'lofi', name: 'Lo-Fi', color: 'from-slate-500 to-gray-500' },
  { id: 'indie', name: 'Indie', color: 'from-emerald-500 to-green-500' },
  { id: 'rock', name: 'Rock', color: 'from-zinc-600 to-stone-500' },
  { id: 'jazz', name: 'Jazz', color: 'from-violet-500 to-purple-500' },
  { id: 'classical', name: 'Cổ Điển', color: 'from-rose-500 to-red-500' },
];

const themes = [
  { id: 'chill', name: 'Chill', icon: '☕' },
  { id: 'workout', name: 'Workout', icon: '💪' },
  { id: 'party', name: 'Party', icon: '🎉' },
  { id: 'sleep', name: 'Ngủ Ngon', icon: '😴' },
  { id: 'focus', name: 'Tập Trung', icon: '🎯' },
  { id: 'sad', name: 'Buồn', icon: '💔' },
  { id: 'happy', name: 'Vui Vẻ', icon: '😊' },
  { id: 'romantic', name: 'Lãng Mạn', icon: '❤️' },
];

const Genres: React.FC = () => {
  return (
    <MainLayout>
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-8">Chủ Đề & Thể Loại</h1>

        {/* Themes */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4">Tâm Trạng</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
            {themes.map((theme) => (
              <Link
                key={theme.id}
                to={`/genres/${theme.id}`}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-card hover:bg-secondary transition-colors"
              >
                <span className="text-3xl">{theme.icon}</span>
                <span className="text-sm font-medium">{theme.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Genres */}
        <section>
          <h2 className="text-xl font-bold mb-4">Thể Loại</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {genres.map((genre) => (
              <Link
                key={genre.id}
                to={`/genres/${genre.id}`}
                className="relative h-32 rounded-xl overflow-hidden group"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${genre.color}`} />
                <div className="absolute inset-0 bg-background/20 group-hover:bg-background/0 transition-colors" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-primary-foreground">{genre.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Genres;
