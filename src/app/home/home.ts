import { Component, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { CommentsComponent } from '../comments/comments';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule, CommentsComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements AfterViewInit {
  isPlaying = false;
  audio!: HTMLAudioElement;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.audio = document.getElementById('bg-audio') as HTMLAudioElement;
    }
  }

  startMusic() {
    if (!this.audio) return;
    this.audio.play()
      .then(() => this.isPlaying = true)
      .catch(err => console.log('Ошибка запуска музыки', err));
  }

  toggleMusic() {
    if (!this.audio) return;
    if (this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
    } else {
      this.audio.play()
        .then(() => this.isPlaying = true)
        .catch(err => console.log('Ошибка воспроизведения', err));
    }
  }
}
