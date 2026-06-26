import { Component } from '@angular/core';
import {BreadcrumbPipe} from '../../pipes/breadcrumb-pipe';

@Component({
  selector: 'app-catalog-component',
  imports: [
    BreadcrumbPipe
  ],
  templateUrl: './catalog-component.html',
  styleUrl: './catalog-component.scss',
})
export class CatalogComponent {
  categories = [
    {
      id: 1,
      path: ['Електроніка']
    },
    {
      id: 2,
      path: ['Електроніка', 'Смартфони']
    },
    {
      id: 3,
      path: ['Електроніка', 'Комп\'ютери', 'Ноутбуки']
    },
    {
      id: 4,
      path: ['Електроніка', 'Комп\'ютери', 'Ноутбуки', 'Ігрові']
    },
    {
      id: 5,
      path: ['Електроніка', 'Комп\'ютери', 'Ноутбуки', 'Ігрові', 'До 30 000 грн']
    },
    {
      id: 6,
      path: ['Одяг', 'Чоловічий', 'Верхній одяг', 'Куртки', 'Зимові', 'Розмір XL']
    },
    {
      id: 7,
      path: ['Дім і сад', 'Меблі']
    },
    {
      id: 8,
      path: ['Дім і сад', 'Меблі', 'Дивани', 'Кутові']
    },
  ];
}
