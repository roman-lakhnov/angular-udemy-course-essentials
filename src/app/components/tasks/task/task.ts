import { DatePipe } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { Card } from '../../shared/card/card';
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
  imports: [DatePipe, Card],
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
