import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useSongs } from '@/hooks/useSongs';
import { useAuth } from '@/hooks/useAuth';
import { SongFormDialog } from './SongFormDialog';
import { AuthDialog } from './AuthDialog';
import { Song } from '@/types/music';
import { Plus, Pencil, Trash2, LogOut, Music, Shield } from 'lucide-react';

export function AdminPanel() {
  const { user, isAdmin, loading: authLoading, signOut } = useAuth();
  const { songs, loading: songsLoading, addSong, updateSong, deleteSong } = useSongs();
  const [showAuthDialog, setShowAuthDialog] = useState(false);
  const [showSongForm, setShowSongForm] = useState(false);
  const [editingSong, setEditingSong] = useState<Song | null>(null);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAddSong = async (data: any) => {
    return await addSong(data);
  };

  const handleUpdateSong = async (data: any) => {
    if (!editingSong) return { success: false };
    return await updateSong(editingSong.id, data);
  };

  const handleDelete = async (id: string) => {
    await deleteSong(id);
  };

  const handleEdit = (song: Song) => {
    setEditingSong(song);
    setShowSongForm(true);
  };

  const handleCloseSongForm = (open: boolean) => {
    setShowSongForm(open);
    if (!open) {
      setEditingSong(null);
    }
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-muted-foreground">Đang tải...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Shield className="w-16 h-16 text-muted-foreground" />
        <h2 className="text-xl font-semibold">Yêu cầu đăng nhập</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Bạn cần đăng nhập với tài khoản admin để quản lý bài hát
        </p>
        <Button onClick={() => setShowAuthDialog(true)}>
          Đăng nhập
        </Button>
        <AuthDialog open={showAuthDialog} onOpenChange={setShowAuthDialog} />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <Shield className="w-16 h-16 text-destructive" />
        <h2 className="text-xl font-semibold">Không có quyền truy cập</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Tài khoản của bạn không có quyền admin. Liên hệ quản trị viên để được cấp quyền.
        </p>
        <Button variant="outline" onClick={signOut}>
          <LogOut className="w-4 h-4 mr-2" />
          Đăng xuất
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Quản lý bài hát</h1>
          <p className="text-muted-foreground">Thêm, sửa, xóa bài hát trong thư viện</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={signOut}>
            <LogOut className="w-4 h-4 mr-2" />
            Đăng xuất
          </Button>
          <Button onClick={() => setShowSongForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Thêm bài hát
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Music className="w-5 h-5" />
            Danh sách bài hát ({songs.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {songsLoading ? (
            <div className="text-center py-8 text-muted-foreground">Đang tải...</div>
          ) : songs.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              Chưa có bài hát nào. Bấm "Thêm bài hát" để bắt đầu.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">Ảnh</TableHead>
                  <TableHead>Tên bài hát</TableHead>
                  <TableHead>Nghệ sĩ</TableHead>
                  <TableHead>Album</TableHead>
                  <TableHead className="w-[80px]">Thời lượng</TableHead>
                  <TableHead className="w-[100px] text-right">Hành động</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {songs.map((song) => (
                  <TableRow key={song.id}>
                    <TableCell>
                      <img 
                        src={song.cover} 
                        alt={song.title} 
                        className="w-10 h-10 rounded object-cover"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{song.title}</TableCell>
                    <TableCell>{song.artist}</TableCell>
                    <TableCell className="text-muted-foreground">{song.album || '-'}</TableCell>
                    <TableCell>{formatDuration(song.duration)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => handleEdit(song)}
                        >
                          <Pencil className="w-4 h-4" />
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Xác nhận xóa</AlertDialogTitle>
                              <AlertDialogDescription>
                                Bạn có chắc muốn xóa bài hát "{song.title}"? Hành động này không thể hoàn tác.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Hủy</AlertDialogCancel>
                              <AlertDialogAction 
                                onClick={() => handleDelete(song.id)}
                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                              >
                                Xóa
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <SongFormDialog
        open={showSongForm}
        onOpenChange={handleCloseSongForm}
        song={editingSong}
        onSubmit={editingSong ? handleUpdateSong : handleAddSong}
        isEdit={!!editingSong}
      />
    </div>
  );
}
