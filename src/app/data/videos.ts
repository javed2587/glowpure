import { VideoItem } from '../models/models';

// Videos for the "Watch the Glow" section.
// type 'mp4'     -> src = 'videos/my-video.mp4' (file in public/videos/) or any .mp4 URL
// type 'youtube' -> src = YouTube video id (the part after watch?v=)
export const VIDEOS: VideoItem[] = [
  {
    title: 'Natural ingredients, real results',
    video: { type: 'mp4', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', poster: 'images/products/toner.svg' },
  },
  {
    title: 'How to use Vitamin C Serum',
    video: { type: 'mp4', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', poster: 'images/products/serum.svg' },
  },
  {
    title: 'My night-time routine',
    video: { type: 'mp4', src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', poster: 'images/products/cream.svg' },
  },
];
