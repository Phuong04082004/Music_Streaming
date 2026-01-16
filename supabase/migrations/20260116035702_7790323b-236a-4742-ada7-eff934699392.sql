-- Create songs table
CREATE TABLE public.songs (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  artist TEXT NOT NULL,
  album TEXT,
  cover_url TEXT NOT NULL,
  audio_url TEXT NOT NULL,
  duration INTEGER NOT NULL DEFAULT 0,
  release_date TEXT,
  genre TEXT,
  plays INTEGER DEFAULT 0,
  lyrics_slug TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.songs ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read songs (public music app)
CREATE POLICY "Anyone can view songs" 
ON public.songs 
FOR SELECT 
USING (true);

-- Only authenticated users can insert/update/delete (for admin)
CREATE POLICY "Authenticated users can insert songs" 
ON public.songs 
FOR INSERT 
TO authenticated
WITH CHECK (true);

CREATE POLICY "Authenticated users can update songs" 
ON public.songs 
FOR UPDATE 
TO authenticated
USING (true);

CREATE POLICY "Authenticated users can delete songs" 
ON public.songs 
FOR DELETE 
TO authenticated
USING (true);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_songs_updated_at
BEFORE UPDATE ON public.songs
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();