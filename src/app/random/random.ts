import { Component, Input, OnInit, inject } from '@angular/core';
import { Random as RandomService } from '../random';

@Component({
  selector: 'app-random',
  templateUrl: './random.html',
  styleUrl: './random.css',
})
export class Random implements OnInit {
  @Input() max: number = 100;

  private readonly randomService = inject(RandomService);
  currentNumber: number = 1;

  ngOnInit(): void {
    this.generateNumber();
  }

  generateNumber(): void {
    this.currentNumber = this.randomService.getRandomNumber(this.max);
  }

  get isLowOrHalf(): boolean {
    return this.currentNumber <= 0.5 * this.max;
  }

  get comment(): string {
    return this.isLowOrHalf
      ? `Wylosowana liczba (${this.currentNumber}) jest <= 0.5 * ${this.max} (niska lub połowa zakresu).`
      : `Wylosowana liczba (${this.currentNumber}) jest > 0.5 * ${this.max} (wysoka).`;
  }
}