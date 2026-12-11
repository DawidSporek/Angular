import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WeatherService, WeatherLocation } from '../weather';

@Component({
  selector: 'app-locations',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './locations.component.html',
  styleUrl: './locations.component.css'
})
export class LocationsComponent implements OnInit {
  private weatherService = inject(WeatherService);
  locations: WeatherLocation[] = [];

  ngOnInit(): void {
    this.locations = this.weatherService.getLocations();
  }
}
