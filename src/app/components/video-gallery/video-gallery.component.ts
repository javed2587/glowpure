import { Component } from '@angular/core';
import { VideoPlayerComponent } from './video-player.component';
import { VIDEOS } from '../../data/videos';

@Component({
  selector: 'app-video-gallery',
  imports: [VideoPlayerComponent],
  templateUrl: './video-gallery.component.html',
  styleUrl: './video-gallery.component.scss',
})
export class VideoGalleryComponent {
  videos = VIDEOS;
}
