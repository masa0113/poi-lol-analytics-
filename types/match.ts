export interface Match {
  id: string;
  champion: string;
  kills: number;
  deaths: number;
  assists: number;
}

export interface MatchesResponse {
  matches: Match[];
}

export interface CachedMatchesResponse {
  matches: Match[];
  __fetchedAt: number;
}
