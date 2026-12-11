import { Component, signal } from '@angular/core';
import { Random } from './random/random';
import { List } from './list/list';
import { RouterOutlet, RouterLink } from '@angular/router';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, Random, List],
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('projekt3');
}