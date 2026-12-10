import { Service } from '@angular/core';

@Service()
export class Random {
  public getRandomNumber(max: number): number {
    const upperBound = Math.max(1, Math.floor(max));
    return Math.floor(Math.random() * upperBound) + 1;
  }
}