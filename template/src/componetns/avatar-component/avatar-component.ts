import {Component, EventEmitter, Input, Output} from '@angular/core';
import {EditNameComponent} from '../edit-name-component/edit-name-component';

@Component({
  selector: 'app-avatar-component',
  imports: [
    EditNameComponent
  ],
  templateUrl: './avatar-component.html',
  styleUrl: './avatar-component.scss',
})
export class AvatarComponent {
  @Input() name!: string;

  onChangeName(name: string): void {
    this.name = name;
    this.getInitials(name);
  }

  getInitials(fullName: string): string {
    if (!fullName) return '';
    return fullName
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  }
}
