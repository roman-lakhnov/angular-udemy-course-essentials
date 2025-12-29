import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DUMMY_USERS } from '../../ dummy-users';
import { Card } from '../shared/card/card';

const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.scss',
})
export class User {
  @Input({ required: true }) user!: (typeof DUMMY_USERS)[0];
  @Input({ required: true }) selected!: boolean;
  @Output() userSelect = new EventEmitter();

  get imagePath() {
    return 'assets/users/' + this.user.avatar;
  }

  onSelectUser() {
    this.userSelect.emit(this.user.id);
  }
}
