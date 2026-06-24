import { Component, signal } from '@angular/core';
import {NewsCardComponent} from '../componetns/news-card-component/news-card-component';
import {NgClass} from '@angular/common';
import {ProfileCardComponent} from '../componetns/profile-card-component/profile-card-component';
import {ThemePanelComponent} from '../componetns/theme-panel-component/theme-panel-component';
import {ContentCardComponent} from '../componetns/content-card-component/content-card-component';

@Component({
  selector: 'app-root',
  imports: [NewsCardComponent, NgClass, ProfileCardComponent, ThemePanelComponent, ContentCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('template');

  news = [
    {
      title: 'Оновлення Angular 20',
      text:  'Вийшла нова версія з підтримкою Signals.',
      type:  'news' as const
    },
    {
      title: 'Увага! Технічні роботи',
      text:  'Сервіс буде недоступний з 02:00 до 04:00.',
      type:  'alert' as const
    },
    {
      title: 'Знижка 30% на курси',
      text:  'Тільки до кінця тижня — промокод ANGULAR20.',
      type:  'promo' as const
    },
  ];


  user = { name: 'Олена Коваль', role: 'Розробниця', online: true };

  onNameChanged(newName: string) {
    this.user = { ...this.user, name: newName };
  }
}
