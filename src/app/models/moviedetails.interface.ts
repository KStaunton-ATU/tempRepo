export interface MovieDetails {
  imdbID?: string;
  Title?: string;
  Year?: string;
  Poster?: string;
  Genre?: string;
  Plot?: string;
  Director?: string;
  Actors?: string;
  Ratings?: movieRatings[];
  imdbRating?: number;
  Response: string; // "True" or "False"
  Error?: string;   // Only present when Response = "False"
}

export interface movieRatings {
  Source?: string;
  Value?: number;
}

export interface SearchResults {
  Search: MovieResults[];
  totalResults?: string;
  Response: string;
  Error?: string;
}

export interface MovieResults {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
}