import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-content-card-component',
  imports: [],
  templateUrl: './content-card-component.html',
  styleUrl: './content-card-component.scss',
})
export class ContentCardComponent {
  @Input() title?: string;
  @Input() text?: string;
}
