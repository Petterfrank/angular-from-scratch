import { Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-counterpage',
  imports: [],
  templateUrl: './counterpage.component.html',
})
export class CounterpageComponent {
  counter = signal(10);
  increaseBy(value: number) {
    this.counter.update((current) => current + value);
  }
  decreaseBy(value: number) {
    this.counter.update((current) => current - value);
  }

  constructor() {
    const savedValue = localStorage.getItem('counter-value');
    if (savedValue) {
      this.counter.set(+savedValue);
    }
    effect(() => {
      console.log('Counter value is: ', this.counter());
      localStorage.setItem('counter-value', this.counter().toString());
    });
  }
}
