import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const banners = [
  {
    id: 1,
    title: 'V-Pop Đỉnh Cao',
    subtitle: 'Những bản hit V-Pop được yêu thích nhất',
    gradient: 'from-purple-600 to-pink-500',
  },
  {
    id: 2,
    title: '#ZingChart',
    subtitle: 'Bảng xếp hạng nhạc Việt Nam',
    gradient: 'from-blue-600 to-cyan-500',
  },
  {
    id: 3,
    title: 'Nhạc Mới Mỗi Ngày',
    subtitle: 'Khám phá những bài hát mới nhất',
    gradient: 'from-green-600 to-teal-500',
  },
];

const Banner: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  return (
    <div className="relative w-full h-[300px] rounded-2xl overflow-hidden group">
      {banners.map((banner, index) => (
        <div
          key={banner.id}
          className={cn(
            'absolute inset-0 transition-all duration-700 ease-in-out bg-gradient-to-r',
            banner.gradient,
            index === currentIndex
              ? 'opacity-100 translate-x-0'
              : index < currentIndex
              ? 'opacity-0 -translate-x-full'
              : 'opacity-0 translate-x-full'
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(255,255,255,0.1),transparent)]" />
          <div className="absolute inset-0 flex flex-col justify-center px-12">
            <h2 className="text-5xl font-bold text-primary-foreground mb-4 animate-fade-in">
              {banner.title}
            </h2>
            <p className="text-xl text-primary-foreground/80 animate-fade-in">
              {banner.subtitle}
            </p>
          </div>
        </div>
      ))}

      {/* Navigation */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/30 hover:bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={goToPrev}
      >
        <ChevronLeft className="w-6 h-6 text-primary-foreground" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background/30 hover:bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={goToNext}
      >
        <ChevronRight className="w-6 h-6 text-primary-foreground" />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            className={cn(
              'w-2 h-2 rounded-full transition-all',
              index === currentIndex
                ? 'bg-primary-foreground w-6'
                : 'bg-primary-foreground/50'
            )}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Banner;
