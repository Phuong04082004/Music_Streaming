import React from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import MusicPlayer from './MusicPlayer';

interface MainLayoutProps {
  children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <Header />
      <main className="ml-[240px] mt-[70px] pb-[100px] min-h-[calc(100vh-70px)]">
        {children}
      </main>
      <MusicPlayer />
    </div>
  );
};

export default MainLayout;
