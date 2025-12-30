import { Component, inject, Input } from '@angular/core';
import { TasksService } from '../../../services/tasks-service';

export interface TaskType {
  id: string;
  userId: string;
  title: string;
  summary: string;
  dueTime: string;
}

@Component({
  selector: 'app-task',
  standalone: false,
  templateUrl: './task.html',
  styleUrl: './task.scss',
})
export class Task {
  @Input({ required: true }) task!: TaskType;
  private readonly tasksService = inject(TasksService);

  onCompleteTask() {
    this.tasksService.removeTask(this.task.id);
  }
}
