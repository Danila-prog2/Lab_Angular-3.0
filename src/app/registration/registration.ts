// register.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

interface UserData {
  nickname: string;
  email: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrls: ['./registration.scss']
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {}

  ngOnInit(): void {
    this.registerForm = this.fb.group({
      nickname: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onSubmit() {
    const nickname = this.registerForm.value.nickname;
    const email = this.registerForm.value.email;
    const password = this.registerForm.value.password;

    if (!nickname || nickname.trim() === '') {
      alert('Поле "Логин" не заполнено');
      return;
    }

    if (!email || email.trim() === '') {
      alert('Поле "Электронная почта" не заполнено');
      return;
    }

    if (!password || password.trim() === '') {
      alert('Поле "Пароль" не заполнено');
      return;
    }

    // Additional validation for email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Введите корректный email');
      return;
    }

    // Additional validation for password length
    if (password.length < 6) {
      alert('Пароль должен содержать минимум 6 символов');
      return;
    }

    // Additional validation for nickname length
    if (nickname.length < 3) {
      alert('Логин должен содержать минимум 3 символа');
      return;
    }

    console.log('✅ Регистрация успешна:', this.registerForm.value);

    // Создаем объект с данными пользователя
    const userData: UserData = {
      nickname: this.registerForm.value.nickname,
      email: this.registerForm.value.email
    };

    // Сохраняем данные в localStorage только если в браузере
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('userData', JSON.stringify(userData));
    }

    // Переходим на страницу аккаунта с данными
    this.router.navigate(['/account'], { state: { userData } });
  }

  onLogin() {
    const nickname = this.registerForm.value.nickname;
    const password = this.registerForm.value.password;

    if (!nickname || nickname.trim() === '') {
      alert('Поле "Логин" не заполнено');
      return;
    }

    if (!password || password.trim() === '') {
      alert('Поле "Пароль" не заполнено');
      return;
    }

    alert('Удачный вход');
  }

  get f() {
    return this.registerForm.controls;
  }
}
