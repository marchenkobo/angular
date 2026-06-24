import {Component, Input} from '@angular/core';
import {AvatarComponent} from '../avatar-component/avatar-component';

@Component({
  selector: 'app-profile-card-component',
  imports: [
    AvatarComponent,
  ],
  templateUrl: './profile-card-component.html',
  styleUrl: './profile-card-component.scss',
})
export class ProfileCardComponent {
  @Input() user!: { name: string; role: string; online: boolean };
}
