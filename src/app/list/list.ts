import { Component } from '@angular/core';

@Component({
  selector: 'app-list',
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
  newItemText: string = '';
  items: string[] = [];

  addItem(event?: Event): void {
    event?.preventDefault();
    const trimmed = this.newItemText.trim();
    if (!trimmed) {
      return;
    }
    this.items.push(trimmed);
    this.newItemText = '';
  }

  removeItem(index: number, event: Event): void {
    event.preventDefault();
    if (index >= 0 && index < this.items.length) {
      this.items.splice(index, 1);
    }
  }
}