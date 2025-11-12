import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Comment {
  id: number;
  author: string;
  text: string;
  timestamp: Date;
}

@Component({
  selector: 'app-comments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comments.html',
  styleUrls: ['./comments.scss']
})
export class CommentsComponent {
  comments: Comment[] = [];
  newCommentText = '';
  newCommentAuthor = '';

  addComment() {
    if (this.newCommentText.trim() && this.newCommentAuthor.trim()) {
      const comment: Comment = {
        id: Date.now(),
        author: this.newCommentAuthor.trim(),
        text: this.newCommentText.trim(),
        timestamp: new Date()
      };

      this.comments.unshift(comment); // Add to beginning of array
      this.newCommentText = '';
      this.newCommentAuthor = '';
    }
  }

  formatTimestamp(date: Date): string {
    return date.toLocaleString('ru-RU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
