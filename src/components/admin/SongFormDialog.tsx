import { useState, useRef, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Song } from '@/types/music';
import { Upload, Music, Image } from 'lucide-react';

interface SongFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  song?: Song | null;
  onSubmit: (data: {
    title: string;
    artist: string;
    album?: string;
    genre?: string;
    duration: number;
    coverFile?: File;
    audioFile?: File;
  }) => Promise<{ success: boolean }>;
  isEdit?: boolean;
}

export function SongFormDialog({ open, onOpenChange, song, onSubmit, isEdit }: SongFormDialogProps) {
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [album, setAlbum] = useState('');
  const [genre, setGenre] = useState('');
  const [duration, setDuration] = useState(0);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [coverPreview, setCoverPreview] = useState<string>('');
  
  const audioInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (song && isEdit) {
      setTitle(song.title);
      setArtist(song.artist);
      setAlbum(song.album || '');
      setGenre(song.genre || '');
      setDuration(song.duration);
      setCoverPreview(song.cover);
    } else {
      resetForm();
    }
  }, [song, isEdit, open]);

  const resetForm = () => {
    setTitle('');
    setArtist('');
    setAlbum('');
    setGenre('');
    setDuration(0);
    setCoverFile(null);
    setAudioFile(null);
    setCoverPreview('');
  };

  const handleCoverChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCoverFile(file);
      const reader = new FileReader();
      reader.onload = () => setCoverPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAudioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAudioFile(file);
      // Get duration from audio file
      const audio = new Audio();
      audio.src = URL.createObjectURL(file);
      audio.onloadedmetadata = () => {
        setDuration(Math.round(audio.duration));
        URL.revokeObjectURL(audio.src);
      };
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isEdit && (!coverFile || !audioFile)) {
      return;
    }

    setLoading(true);
    try {
      const result = await onSubmit({
        title,
        artist,
        album: album || undefined,
        genre: genre || undefined,
        duration,
        coverFile: coverFile || undefined,
        audioFile: audioFile || undefined,
      });

      if (result.success) {
        onOpenChange(false);
        resetForm();
      }
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? 'Sửa bài hát' : 'Thêm bài hát mới'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Cover Image */}
          <div className="space-y-2">
            <Label>Ảnh bìa {!isEdit && <span className="text-destructive">*</span>}</Label>
            <div 
              className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => coverInputRef.current?.click()}
            >
              {coverPreview ? (
                <img src={coverPreview} alt="Cover" className="w-32 h-32 mx-auto rounded-lg object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-2 py-4">
                  <Image className="w-8 h-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Click để chọn ảnh bìa</p>
                </div>
              )}
            </div>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              onChange={handleCoverChange}
              className="hidden"
            />
          </div>

          {/* Audio File */}
          <div className="space-y-2">
            <Label>File nhạc (MP3) {!isEdit && <span className="text-destructive">*</span>}</Label>
            <div 
              className="border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => audioInputRef.current?.click()}
            >
              {audioFile ? (
                <div className="flex items-center justify-center gap-2">
                  <Music className="w-5 h-5 text-primary" />
                  <span className="text-sm">{audioFile.name}</span>
                  {duration > 0 && (
                    <span className="text-xs text-muted-foreground">({formatDuration(duration)})</span>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center gap-2 py-2">
                  <Upload className="w-8 h-8 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Click để chọn file nhạc</p>
                </div>
              )}
            </div>
            <input
              ref={audioInputRef}
              type="file"
              accept="audio/*"
              onChange={handleAudioChange}
              className="hidden"
            />
          </div>

          {/* Title */}
          <div className="space-y-2">
            <Label htmlFor="title">Tên bài hát <span className="text-destructive">*</span></Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Nhập tên bài hát"
              required
            />
          </div>

          {/* Artist */}
          <div className="space-y-2">
            <Label htmlFor="artist">Nghệ sĩ <span className="text-destructive">*</span></Label>
            <Input
              id="artist"
              value={artist}
              onChange={(e) => setArtist(e.target.value)}
              placeholder="Nhập tên nghệ sĩ"
              required
            />
          </div>

          {/* Album */}
          <div className="space-y-2">
            <Label htmlFor="album">Album</Label>
            <Input
              id="album"
              value={album}
              onChange={(e) => setAlbum(e.target.value)}
              placeholder="Nhập tên album (tùy chọn)"
            />
          </div>

          {/* Genre */}
          <div className="space-y-2">
            <Label htmlFor="genre">Thể loại</Label>
            <Input
              id="genre"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              placeholder="Nhập thể loại (tùy chọn)"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
              Hủy
            </Button>
            <Button type="submit" className="flex-1" disabled={loading || (!isEdit && (!coverFile || !audioFile))}>
              {loading ? 'Đang xử lý...' : isEdit ? 'Cập nhật' : 'Thêm bài hát'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
