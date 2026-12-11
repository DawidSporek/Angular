import { Injectable } from '@angular/core';

export interface WeatherLocation {
  id: number;
  name: string;
  temperature: number;
  humidity: number;
  pressure: number;
}

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  // Statyczna pula danych (stub)
  private locations: WeatherLocation[] = [
    { id: 1, name: 'Szczecin', temperature: 14, humidity: 78, pressure: 1012 },
    { id: 2, name: 'Warszawa', temperature: 16, humidity: 65, pressure: 1015 },
    { id: 3, name: 'Police', temperature: 12, humidity: 82, pressure: 1010 },
    { id: 4, name: 'Siedlice', temperature: 18, humidity: 60, pressure: 1018 }
  ];

  getLocations(): WeatherLocation[] {
    return this.locations;
  }

  getLocationById(id: number): WeatherLocation | undefined {
    return this.locations.find(loc => loc.id === id);
  }
}
