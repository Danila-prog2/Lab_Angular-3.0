import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

interface UserData {
  nickname: string;
  email: string;
}

@Component({
  selector: 'app-user-account',
  standalone: true,
  imports: [],
  templateUrl: './user-account.html',
  styleUrl: './user-account.scss'
})
export class UserAccountComponent implements OnInit {

  userData?: UserData;
  registrationDate: string = new Date().toLocaleDateString();

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    // Аналогично registration компоненту, добавляем проверку на браузер
    if (typeof window !== 'undefined' && window.localStorage) {
      // Получаем данные пользователя из параметров маршрута или localStorage
      const navigation = this.router.getCurrentNavigation();
      if (navigation?.extras.state?.['userData']) {
        this.userData = navigation.extras.state['userData'] as UserData;
        // Сохраняем в localStorage для будущих посещений
        localStorage.setItem('userData', JSON.stringify(this.userData));
      } else {
        // Проверяем localStorage
        const storedData = localStorage.getItem('userData');
        if (storedData) {
          this.userData = JSON.parse(storedData);
        }
      }
    }
  }

  goToCourses() {
    this.router.navigate(['/courses']);
  }

  goHome() {
    this.router.navigate(['/']);
  }
}
