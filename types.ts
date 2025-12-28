
export type Genre = 'Comedy' | 'Drama' | 'Romance' | 'Action' | 'Sci-Fi' | 'Documentary' | 'Family' | 'Thriller';

export enum Region {
  NIGERIA = 'Nigeria',
  ETHIOPIA = 'Ethiopia',
  EAST_AFRICA = 'East Africa'
}

export type LanguageCode = 'en' | 'am' | 'ig' | 'yo';

export interface Subtitle {
  time: string;
  text: string;
}

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  genre: Genre;
  duration: string;
  region: Region;
  isTrending?: boolean;
  rating?: string;
}

export interface UserState {
  isUpgraded: boolean;
}
