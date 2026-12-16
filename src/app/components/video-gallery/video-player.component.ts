import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ProductVideo } from '../../models/models';

/** Plays an .mp4 file or a YouTube video. Reused in product page and video section. */
@Component({
  selector: 'app-video-player',
  template: `
    @if (video().type === 'youtube') {
      <iframe [src]="youtubeUrl()" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe>
    } @else {
      <video [src]="video().src" [poster]="video().poster ?? ''" [autoplay]="autoplay()" [muted]="autoplay()" controls playsinline preload="metadata"></video>
    }
  `,
  styles: `
    :host { display: block; width: 100%; height: 100%; background: #000; }
    video, iframe { width: 100%; height: 100%; object-fit: cover; border: 0; display: block; }
  `,
})
export class VideoPlayerComponent {
  video = input.required<ProductVideo>();
  autoplay = input(false);
  private sanitizer = inject(DomSanitizer);

  youtubeUrl = computed(() =>
    this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube.com/embed/${this.video().src}?rel=0${this.autoplay() ? '&autoplay=1&mute=1' : ''}`,
    ),
  );
}
