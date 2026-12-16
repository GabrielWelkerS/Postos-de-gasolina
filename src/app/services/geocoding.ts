import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeocodingService {

  private http = inject(HttpClient);

  obterEndereco(Latitude: number, Longitude: number): Observable<any> {
    const url = 'https://nominatim.openstreetmap.org/reverse';

    const params = {
        lat: Latitude.toString(),
        lon: Longitude.toString(),
        format: 'jsonv2',
        'accept-language': 'pt-BR'
    };
    return this.http.get(url, { params });
    }
}