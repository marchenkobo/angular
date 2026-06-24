import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-news-card-component',
  imports: [],
  templateUrl: './news-card-component.html',
  styleUrl: './news-card-component.scss',
})
export class NewsCardComponent {
  @Input() title!: string;
  @Input() text!: string;
  @Input() type: 'news' | 'alert' | 'promo' = 'news';
}
