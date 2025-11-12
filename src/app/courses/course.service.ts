import { Injectable } from '@angular/core';

export interface CourseItem {
  id: number;
  title: string;
  description: string;
  detailedDescription: string;
  image: string;
  price: string;
  duration: string;
  skills: string[];
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {

 private courses: CourseItem[] = [
  {
    id: 1,
    title: 'Основы программирования',
    description: 'Изучите базовые принципы алгоритмов, переменных и структур данных.',
    detailedDescription: 'Этот курс поможет вам понять основы программирования. Вы узнаете о принципах алгоритмизации, работе с переменными, типами данных и базовых структурах. Курс включает практические занятия и создание собственных программ.',
    image: 'assets/colorbeg.jpg',
    price: '4 000 руб.',
    duration: '4 недели',
    skills: ['Алгоритмы', 'Переменные', 'Структуры данных']
  },
  {
    id: 2,
    title: 'JavaScript для начинающих',
    description: 'Освойте основы JavaScript от синтаксиса до работы с DOM.',
    detailedDescription: 'Курс посвящен изучению JavaScript. Вы научитесь работать с синтаксисом языка, использовать переменные и функции, осуществлять манипуляции с DOM и создавать интерактивные веб-страницы.',
    image: 'assets/photoshopbegginer.jpg',
    price: '5 000 руб.',
    duration: '6 недель',
    skills: ['Синтаксис языка', 'Функции', 'Работа с DOM']
  },
  {
    id: 3,
    title: 'Python для анализа данных',
    description: 'Изучайте Python для обработки и анализа больших объемов данных.',
    detailedDescription: 'Изучите работу с Python для анализа данных. Курс охватывает работу с библиотеками pandas и numpy, визуализацию данных и создание отчетов.',
    image: 'assets/vectorart.jpg',
    price: '6 000 руб.',
    duration: '5 недель',
    skills: ['Pandas', 'NumPy', 'Визуализация данных']
  },
  {
    id: 4,
    title: 'Веб-разработка с HTML/CSS',
    description: 'Принципы создания современных веб-сайтов и пользовательских интерфейсов.',
    detailedDescription: 'Курс по веб-разработке научит вас создавать responsive веб-сайты. Вы изучите HTML5, CSS3, Flexbox, Grid и основы адаптивного дизайна.',
    image: 'assets/fotodesign.jpg',
    price: '7 000 руб.',
    duration: '8 недель',
    skills: ['HTML5', 'CSS3', 'Адаптивный дизайн']
  },
  {
    id: 5,
    title: 'Разработка мобильных приложений',
    description: 'От концепции до публикации мобильного приложения.',
    detailedDescription: 'Курс посвящен созданию мобильных приложений. Вы изучите принципы мобильной разработки, работу с React Native и публикацию приложений в магазинах.',
    image: 'assets/logo.jpg',
    price: '9 000 руб.',
    duration: '3 недели',
    skills: ['React Native', 'Мобильная разработка', 'Публикация приложений']
  },
  {
    id: 6,
    title: 'Базы данных и SQL',
    description: 'Как проектировать и работать с реляционными базами данных.',
    detailedDescription: 'Узнайте, как создавать и управлять базами данных. Курс охватывает проектирование схем, написание SQL-запросов и оптимизацию производительности.',
    image: 'assets/mercedes3D.jpg',
    price: '5 000 руб.',
    duration: '6 недель',
    skills: ['SQL', 'Проектирование БД', 'Оптимизация']
  }
];



  constructor() { }

  getCourses(): CourseItem[] {
    return this.courses;
  }

  getCourse(id: number): CourseItem | undefined {
    return this.courses.find(course => course.id === id);
  }
}
