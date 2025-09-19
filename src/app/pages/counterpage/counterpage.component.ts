import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-counterpage',
  imports: [],
  templateUrl: './counterpage.component.html',
})
export class CounterpageComponent { 
  counter = signal(10);
  increaseBy(value: number) {
    this.counter.update( (current) => current + value );
  }
  decreaseBy(value: number) {
    this.counter.update( (current) => current - value );
  }
}
