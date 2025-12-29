import { Component } from '@angular/core';
import { DUMMY_USERS } from './ dummy-users';
import { Header } from './components/header/header';
import { User } from './components/user/user';
import { Tasks } from './components/tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  users = DUMMY_USERS;
  selectedUserId?: string;

  get selectedUser() {
    return this.users.find((user) => user.id === this.selectedUserId);
  }

  onSelectUser(id: string) {
    this.selectedUserId = id;
  }
}
