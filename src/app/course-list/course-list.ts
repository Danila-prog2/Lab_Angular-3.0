import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseService, CourseItem } from '../courses/course.service';
import { CourseCard } from '../course-card';

@Component({
  selector: 'app-course-list',       // селектор для использования в шаблоне (<app-course-list></app-course-list>)
  standalone: true,                  // 🔹 делает компонент самостоятельным (без необходимости объявлять в NgModule)
  imports: [CommonModule, CourseCard], // 🔹 подключаем нужные модули и компоненты (standalone-синтаксис)
  templateUrl: './course-list.html',  // путь к HTML-шаблону компонента
  styleUrls: ['./course-list.scss']   // путь к файлу стилей
})
export class CourseList implements OnInit {
  // Массив курсов, который будет отображаться в шаблоне
  courses: CourseItem[] = [];

  // Внедряем сервис курсов через конструктор (Dependency Injection)
  constructor(private courseService: CourseService) {}

  // Хук жизненного цикла Angular — вызывается после инициализации компонента
  ngOnInit() {
    // Получаем список курсов из сервиса при загрузке компонента
    this.courses = this.courseService.getCourses();
  }
}
