
import { VideoContent, Genre, Region } from './types';

export const GENRES: Genre[] = [
  'Comedy', 'Drama', 'Romance', 'Action', 'Sci-Fi', 'Documentary', 'Family', 'Thriller'
];

export const LANGUAGES = [
  { code: 'en' as const, name: 'English', nativeName: 'English' },
  { code: 'am' as const, name: 'Amharic', nativeName: 'አማርኛ' },
  { code: 'ig' as const, name: 'Igbo', nativeName: 'Asụsụ Igbo' },
  { code: 'yo' as const, name: 'Yoruba', nativeName: 'Èdè Yorùbá' },
];

export const MOCK_VIDEOS: VideoContent[] = [
  {
    id: '1',
    title: 'The Wedding Party 3',
    description: 'The hilarious continuation of the Nigerian family drama we all love.',
    thumbnail: 'https://images.unsplash.com/photo-1512702889464-1adaf97a693f?q=80&w=1200',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    genre: 'Comedy',
    duration: '1h 45m',
    region: Region.NIGERIA,
    isTrending: true,
    rating: 'PG-13'
  },
  {
    id: '2',
    title: 'Lasta Streets',
    description: 'A gritty drama set in the heart of Addis Ababa exploring the lives of young dreamers.',
    thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    genre: 'Drama',
    duration: '1h 20m',
    region: Region.ETHIOPIA,
    rating: 'R'
  },
  {
    id: '3',
    title: 'Pwani Dreams',
    description: 'A beautiful journey across the Swahili coast, uncovering ancient secrets.',
    thumbnail: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    genre: 'Documentary',
    duration: '55m',
    region: Region.EAST_AFRICA,
    isTrending: true,
    rating: 'G'
  },
  {
    id: '4',
    title: 'King of Boys Returns',
    description: 'The saga continues in the Lagos underworld as Eniola Salami fights for her throne.',
    thumbnail: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=1200',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    genre: 'Thriller',
    duration: '2h 15m',
    region: Region.NIGERIA,
    rating: 'R'
  },
  {
    id: '5',
    title: 'Morning Star',
    description: 'A heart-wrenching tale of love and loss in rural Ethiopia.',
    thumbnail: 'https://images.unsplash.com/photo-1497124401559-3e75ec2ed774?q=80&w=1200',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    genre: 'Romance',
    duration: '1h 50m',
    region: Region.ETHIOPIA,
    rating: 'PG-13'
  },
  {
    id: '6',
    title: 'Cyber Lagos',
    description: 'A high-octane sci-fi thriller set in a futuristic Nigeria.',
    thumbnail: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=1200',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    genre: 'Sci-Fi',
    duration: '2h 05m',
    region: Region.NIGERIA,
    rating: 'R'
  },
  {
    id: '7',
    title: 'The Great Safari',
    description: 'A family adventure through the heart of the Serengeti.',
    thumbnail: 'https://images.unsplash.com/photo-1516422317184-268a71010ee2?q=80&w=1200',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    genre: 'Family',
    duration: '1h 30m',
    region: Region.EAST_AFRICA,
    rating: 'G'
  }
];
