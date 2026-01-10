// Parser cho file .lrc (định dạng chuẩn lyrics có timestamp)

export interface LyricLine {
  time: number; // thời gian bắt đầu (giây)
  text: string;
}

export interface LrcMetadata {
  title?: string;    // [ti:...]
  artist?: string;   // [ar:...]
  album?: string;    // [al:...]
}

export interface ParsedLrc {
  metadata: LrcMetadata;
  lines: LyricLine[];
}

/**
 * Parse timestamp từ format [mm:ss.xx] sang giây
 * Ví dụ: [01:23.45] -> 83.45 giây
 */
const parseTimestamp = (timestamp: string): number => {
  const match = timestamp.match(/\[(\d{2}):(\d{2})\.(\d{2,3})\]/);
  if (!match) return -1;
  
  const minutes = parseInt(match[1], 10);
  const seconds = parseInt(match[2], 10);
  const milliseconds = parseInt(match[3].padEnd(3, '0'), 10);
  
  return minutes * 60 + seconds + milliseconds / 1000;
};

/**
 * Parse nội dung file .lrc thành object có cấu trúc
 */
export const parseLrc = (lrcContent: string): ParsedLrc => {
  const lines = lrcContent.split('\n');
  const metadata: LrcMetadata = {};
  const lyricLines: LyricLine[] = [];

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine) continue;

    // Parse metadata tags
    const titleMatch = trimmedLine.match(/\[ti:(.+)\]/i);
    if (titleMatch) {
      metadata.title = titleMatch[1];
      continue;
    }

    const artistMatch = trimmedLine.match(/\[ar:(.+)\]/i);
    if (artistMatch) {
      metadata.artist = artistMatch[1];
      continue;
    }

    const albumMatch = trimmedLine.match(/\[al:(.+)\]/i);
    if (albumMatch) {
      metadata.album = albumMatch[1];
      continue;
    }

    // Parse lyric lines với timestamp
    const lyricMatch = trimmedLine.match(/^\[(\d{2}:\d{2}\.\d{2,3})\](.*)$/);
    if (lyricMatch) {
      const time = parseTimestamp(`[${lyricMatch[1]}]`);
      const text = lyricMatch[2].trim();
      
      if (time >= 0 && text) {
        lyricLines.push({ time, text });
      }
    }
  }

  // Sắp xếp theo thời gian
  lyricLines.sort((a, b) => a.time - b.time);

  return { metadata, lines: lyricLines };
};

/**
 * Fetch và parse file .lrc từ URL
 * @param lyricsSlug - Slug của file lyrics (ví dụ: tinh-yeu-mau-nang-truc-nhan)
 */
export const fetchLyrics = async (lyricsSlug: string): Promise<ParsedLrc | null> => {
  try {
    const response = await fetch(`/lyrics/${lyricsSlug}.lrc`);
    if (!response.ok) {
      console.warn(`Lyrics not found: ${lyricsSlug}.lrc`);
      return null;
    }
    
    const lrcContent = await response.text();
    return parseLrc(lrcContent);
  } catch (error) {
    console.error(`Error fetching lyrics for ${lyricsSlug}:`, error);
    return null;
  }
};
