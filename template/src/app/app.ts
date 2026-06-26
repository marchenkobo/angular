import { Component, signal } from '@angular/core';
import {CatalogComponent} from '../componetns/catalog-component/catalog-component';

@Component({
  selector: 'app-root',
  imports: [CatalogComponent],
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
