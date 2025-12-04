import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  TrendingUp, 
  Radio, 
  Music2, 
  ListMusic, 
  Disc3,
  Star,
  Mic2,
  Album
} from 'lucide-react';
import { cn } from '@/lib/utils';

const menuItems = [
  { icon: Home, label: 'Khám Phá', path: '/' },
  { icon: TrendingUp, label: '#zingchart', path: '/zingchart' },
  { icon: Radio, label: 'Radio', path: '/radio' },
  { icon: ListMusic, label: 'Thư Viện', path: '/library' },
];

const categoryItems = [
  { icon: Star, label: 'BXH Nhạc Mới', path: '/new-music' },
  { icon: Music2, label: 'Chủ Đề & Thể Loại', path: '/genres' },
  { icon: Album, label: 'Top 100', path: '/top100' },
  { icon: Mic2, label: 'MV', path: '/mv' },
];

const Sidebar: React.FC = () => {
  return (
    <aside className="fixed left-0 top-0 bottom-[90px] w-[240px] bg-sidebar flex flex-col z-50">
      {/* Logo */}
      <div className="h-[70px] flex items-center px-6">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
            <Disc3 className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="text-2xl font-bold gradient-text">ZingMP3</span>
        </NavLink>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary/20 text-primary border-l-4 border-primary'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}

        <div className="h-px bg-border my-4" />

        {categoryItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-primary/20 text-primary border-l-4 border-primary'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* VIP Banner */}
      <div className="mx-4 mb-4 p-4 rounded-xl gradient-bg">
        <p className="text-sm font-medium text-primary-foreground mb-2">
          Nghe nhạc không quảng cáo cùng
        </p>
        <span className="text-lg font-bold text-primary-foreground">Zing MP3 VIP</span>
      </div>
    </aside>
  );
};

export default Sidebar;
