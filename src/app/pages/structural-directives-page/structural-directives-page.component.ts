import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-structural-directives-page',
  imports: [],
  templateUrl: './structural-directives-page.component.html',
})
export class StructuralDirectivesPageComponent {
  isVisible = signal(true);
  toggleVisibility() {
    this.isVisible.update((v) => !v);
  }
  viewMode = signal<'none' | 'list' | 'grid'>('none');
  setViewMode(mode: 'none' | 'list' | 'grid') {
    this.viewMode.set(mode);
  }
  users = signal([
    { id: 1, name: 'Peter', role: 'admin' },
    { id: 2, name: 'Maria', role: 'user' },
    { id: 3, name: ' John', role: 'user' },
  ]);
}
