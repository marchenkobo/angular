import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-edit-name-component',
  imports: [
    FormsModule
  ],
  templateUrl: './edit-name-component.html',
  styleUrl: './edit-name-component.scss',
  standalone: true,
})
export class EditNameComponent implements OnInit {
  @Output() nameChange = new EventEmitter<string>();

  @Input() currentName!: string;
  draft: string = '';

  save() {
    this.nameChange.emit(this.draft); // Отправляем финальный результат родителю
  }

  ngOnInit() {
    this.draft = this.currentName;
  }
}
