import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { WeatherService, WeatherLocation } from '../weather';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private weatherService = inject(WeatherService);
  locationData?: WeatherLocation;

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.locationData = this.weatherService.getLocationById(id);
    });
  }
}
