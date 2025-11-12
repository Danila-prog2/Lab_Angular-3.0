import { Component, OnInit, OnChanges, DoCheck, AfterContentInit, AfterContentChecked,
         AfterViewInit, AfterViewChecked, Input, SimpleChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseService, CourseItem } from './course.service';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-course',       // селектор компонента (<app-course></app-course>)
  standalone: true,             // 🔹 делает компонент самостоятельным, без модуля
  imports: [NgIf],              // 🔹 подключаем директиву *ngIf (так как standalone)
  templateUrl: './courses.html', // HTML-шаблон компонента
  styleUrls: ['./courses.scss']  // SCSS-стили для компонента
})
export class Course implements 
  OnInit,               // 🔹 вызывается после инициализации компонента
  OnChanges,            // 🔹 вызывается при изменении входных данных @Input()
  DoCheck,              // 🔹 кастомное отслеживание изменений
  AfterContentInit,     // 🔹 вызывается после вставки контента (ng-content)
  AfterContentChecked,  // 🔹 вызывается после проверки контента
  AfterViewInit,        // 🔹 вызывается после инициализации view (шаблона)
  AfterViewChecked      // 🔹 вызывается после каждой проверки view
{
  // Объект курса, полученный из сервиса
  course?: CourseItem;

  // ✅ Внедрение зависимостей через конструктор
  constructor(
    private route: ActivatedRoute,   // для доступа к параметрам маршрута (/courses/:id)
    private courseService: CourseService, // для получения данных о курсе
    private router: Router           // для навигации (редирект на другую страницу)
  ) {}

  // 🔹 Хук, вызывается один раз при инициализации компонента
  ngOnInit() {
    // Получаем параметр "id" из URL и приводим к числу
    const id = +this.route.snapshot.params['id'];

    // Загружаем курс по id из сервиса
    this.course = this.courseService.getCourse(id);
    console.log('ngOnInit', this.course);

    // ✅ Если курс не найден — перенаправляем пользователя на страницу 404
    if (!this.course) {
      this.router.navigate(['/not-found']);
    }
  }

  // 🔹 Хук, вызывается при изменении входных свойств @Input()
  ngOnChanges(changes: SimpleChanges) { 
    console.log('ngOnChanges', changes); 
  }

  // 🔹 Хук, вызывается при каждой проверке изменений Angular
  ngDoCheck() { 
    console.log('ngDoCheck'); 
  }

  // 🔹 Хук, вызывается один раз после вставки контента в компонент (ng-content)
  ngAfterContentInit() { 
    console.log('ngAfterContentInit'); 
  }

  // 🔹 Хук, вызывается после каждой проверки вставленного контента
  ngAfterContentChecked() { 
    console.log('ngAfterContentChecked'); 
  }

  // 🔹 Хук, вызывается один раз после инициализации представления (view)
  ngAfterViewInit() { 
    console.log('ngAfterViewInit'); 
  }

  // 🔹 Хук, вызывается после каждой проверки представления (view)
  ngAfterViewChecked() { 
    console.log('ngAfterViewChecked'); 
  }

  // ✅ Метод для "записи" на курс
  enroll() {
    if (this.course) {
      // Просто отображаем всплывающее сообщение
      alert(`Вы записались на курс: ${this.course.title}`);
    }
  }
}
