import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../../../services/tasks-service';

export interface NewTaskDataType {
  title: string;
  summary: string;
  dueTime: string;
}

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.scss',
})
export class NewTask {
  @Input({ required: true }) userId!: string;
  @Output() closeModal = new EventEmitter<void>();
  enteredTitle = '';
  enteredSummary = '';
  enteredDueTime = '';
  private readonly tasksService = inject(TasksService);

  onCancel() {
    this.closeModal.emit();
  }

  onSubmit() {
    this.tasksService.addTask(
      {
        title: this.enteredTitle,
        summary: this.enteredSummary,
        dueTime: this.enteredDueTime,
      },
      this.userId
    );
    this.closeModal.emit();
  }
}
