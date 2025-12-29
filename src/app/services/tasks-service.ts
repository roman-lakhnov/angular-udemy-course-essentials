import { Injectable } from '@angular/core';
import { TaskType } from '../components/tasks/task/task';
import { NewTaskDataType } from '../components/tasks/new-task/new-task';
@Injectable({
  providedIn: 'root',
})
export class TasksService {
  private tasks: TaskType[] = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Task 1',
      summary: 'This is the summary of task 1. its id is t1 and it belongs to user u1',
      dueTime: '2024-07-01T10:00:00Z',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Task 2',
      summary: 'This is the summary of task 2. its id is t2 and it belongs to user u3',
      dueTime: '2024-07-01T10:00:00Z',
    },
    {
      id: 't3',
      userId: 'u1',
      title: 'Task 3',
      summary: 'This is the summary of task 3. its id is t3 and it belongs to user u1',
      dueTime: '2024-07-01T10:00:00Z',
    },
  ];

  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  getUserTasks(userId: string) {
    return this.tasks.filter((task) => task.userId === userId);
  }

  addTask(taskData: NewTaskDataType, userId: string) {
    const newTask: TaskType = {
      id: Date.now().toString(),
      userId: userId,
      title: taskData.title,
      summary: taskData.summary,
      dueTime: taskData.dueTime,
    };
    this.tasks.unshift(newTask);
    this.saveTasksToStorage();
  }

  removeTask(taskId: string) {
    this.tasks = this.tasks.filter((task) => task.id !== taskId);
    this.saveTasksToStorage();
  }

  private saveTasksToStorage() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
