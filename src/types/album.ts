import type { Artist } from "./artist";

export interface Album {
  id: number;
  title: string;
  genre: string;
  releaseYear: number;
  coverImageUrl: string;
  artist: Artist;
}
