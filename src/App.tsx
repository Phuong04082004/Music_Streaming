import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { PlayerProvider } from "@/context/PlayerContext";
import Index from "./pages/Index";
import ZingChart from "./pages/ZingChart";
import Library from "./pages/Library";
import Search from "./pages/Search";
import PlaylistDetail from "./pages/PlaylistDetail";
import Radio from "./pages/Radio";
import Genres from "./pages/Genres";
import Top100 from "./pages/Top100";
import NewMusic from "./pages/NewMusic";
import MV from "./pages/MV";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <PlayerProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/zingchart" element={<ZingChart />} />
              <Route path="/library" element={<Library />} />
              <Route path="/search" element={<Search />} />
              <Route path="/playlist/:id" element={<PlaylistDetail />} />
              <Route path="/radio" element={<Radio />} />
              <Route path="/genres" element={<Genres />} />
              <Route path="/genres/:id" element={<Genres />} />
              <Route path="/top100" element={<Top100 />} />
              <Route path="/new-music" element={<NewMusic />} />
              <Route path="/mv" element={<MV />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </PlayerProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
