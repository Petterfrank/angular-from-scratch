import { Component, signal } from '@angular/core';
import { Itask } from '../../core/intefaces';

@Component({
  selector: 'app-data-binding-page',
  imports: [],
  templateUrl: './data-binding-page.component.html',
})
export class DataBindingPageComponent {
  title = 'Data Binding';
  text_field = signal('');
  messageError = signal('');
  tasks = signal<Itask[]>([]);

  resetTask() {
    this.text_field.set('');
    this.messageError.set('');
  }
  deleteTask(id: number) {
    this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
  }

  addTask() {
    if (!this.text_field().trim()) {
      this.messageError.set('The task name is required');
      return;
    }
    const newTask: Itask = {
      id: this.tasks().length + 1,
      name: this.text_field(),
    };
    this.tasks.update((tasks) => [...tasks, newTask]);
    this.resetTask();
  }
}
