import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared.module';
import { NewTask } from './new-task/new-task';
import { Task } from './task/task';
import { Tasks } from './tasks';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [Tasks, Task, NewTask],
  exports: [Tasks],
  imports: [SharedModule, CommonModule, FormsModule],
})
export class TasksModule {}
