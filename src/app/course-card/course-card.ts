import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { CourseItem } from '../courses/course.service';

@Component({
  selector: 'app-course-card',
  imports: [CommonModule, RouterModule],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss'
})
export class CourseCard {
  @Input() title!: string;
  @Input() image!: string;
  @Input() description!: string;
  @Input() price!: string;
  @Input() courseIndex!: number;

  constructor(private router: Router) {}

  onCardClick() {
    this.router.navigate(['/course', this.courseIndex]);
  }
}
