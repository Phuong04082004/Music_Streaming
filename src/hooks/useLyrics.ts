import { useState, useEffect } from 'react';
import { fetchLyrics, ParsedLrc, LyricLine } from '@/lib/lrcParser';

interface UseLyricsResult {
  lyrics: LyricLine[];
  metadata: ParsedLrc['metadata'] | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook để fetch và quản lý lyrics cho một bài hát
 * @param lyricsSlug - Slug của file lyrics (ví dụ: tinh-yeu-mau-nang-truc-nhan)
 */
export const useLyrics = (lyricsSlug: string | undefined): UseLyricsResult => {
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [metadata, setMetadata] = useState<ParsedLrc['metadata'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!lyricsSlug) {
      setLyrics([]);
      setMetadata(null);
      return;
    }

    const loadLyrics = async () => {
      setIsLoading(true);
      setError(null);

      const result = await fetchLyrics(lyricsSlug);
      
      if (result) {
        setLyrics(result.lines);
        setMetadata(result.metadata);
      } else {
        setLyrics([]);
        setMetadata(null);
        setError('Không tìm thấy lời bài hát');
      }
      
      setIsLoading(false);
    };

    loadLyrics();
  }, [lyricsSlug]);

  return { lyrics, metadata, isLoading, error };
};
