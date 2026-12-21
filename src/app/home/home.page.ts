import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Geolocation } from '@capacitor/geolocation';
import { 
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonButton
} from '@ionic/angular';

import { GeocodingService } from '../services/geocoding';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonAvatar, 
    IonLabel,
    IonButton
  ],
})
export class HomePage {
  
   // Injeção de dependências
  private cdr = inject(ChangeDetectorRef);
  private geocodingService = inject(GeocodingService);

  // Propriedades da localização
  latitude: number | null = null;
  longitude: number | null = null;
  
  endereco: string = '';

  // Obter a localização atual do usuário
  async obterLocalizacao(): Promise<void> {

    try {
      // Solicita as coordenadas ao GPS
      const coordenadas = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      });

      this.latitude = coordenadas.coords.latitude;
      this.longitude = coordenadas.coords.longitude;

      // Atualiza a exibição das coordenadas
      this.cdr.detectChanges();

      // Converte as coordenadas em endereço
      this.geocodingService.obterEndereco(
        coordenadas.coords.latitude,
        coordenadas.coords.longitude
      ).subscribe({
        next: (resposta: any) => {
          this.endereco = resposta.display_name;

          console.log('Endereço:', this.endereco);

          // Atualiza a exibição do endereço
          this.cdr.detectChanges();
        },

        error: (erro) => {
          console.error('Erro ao obter endereço:', erro);
          this.endereco = 'Não foi possível obter o endereço.';
          this.cdr.detectChanges();
        }
      });
      //Data e horário em que a localização foi obtida (timestamp)
      console.log('Data da localização:', coordenadas.timestamp);
      //Latitude: posição norte ou sul do planeta.
      console.log('Latitude:', this.latitude);
      //Longitude: posição leste ou oeste do planeta.
      console.log('Longitude:', this.longitude);
      //Precisão estimada  das coordenadas, em metros.
      console.log('Precisão:', coordenadas.coords.accuracy);
      //Altitude em relação ao nivel do mar, em metros.
      console.log('Altitude:', coordenadas.coords.altitude);
      //Precisão estimada da altitude, em metros.
      console.log('Precisão da altitude:', coordenadas.coords.altitudeAccuracy);
      //Direção do deslocamento em graus (0° a 360°)
      console.log('Direção:', coordenadas.coords.heading);
      //Velocidade de deslocamento em metros por segundo(m/s).
      console.log('Velocidade:', coordenadas.coords.speed);

    } catch (erro) {
      console.error('Erro no GPS:', erro);
      this.endereco = 'Não foi possível obter sua localização.';
      this.cdr.detectChanges();
    }
  }

  items = [
    {
      title: 'Posto Cidade',
      subTitle: 'Gasolina R$ 4,80',
      image: 'https://images.emojiterra.com/google/android-11/512px/26fd.png'
    },
    {
      title: 'Posto Expresso',
      subTitle: 'Álcool R$ 3,80',
      image: 'https://images.emojiterra.com/google/android-11/512px/26fd.png'
    },
    {
      title: 'Central dos Combustíveis',
      subTitle: 'Gasolina Super R$ 5,30',
      image: 'https://images.emojiterra.com/google/android-11/512px/26fd.png'
    },
    {
      title: 'Posto Rio',
      subTitle: 'Álcool R$ 3,90',
      image: 'https://images.emojiterra.com/google/android-11/512px/26fd.png'
    },
    {
      title: 'Posto BH',
      subTitle: 'Gás natural R$ 2,60',
      image: 'https://images.emojiterra.com/google/android-11/512px/26fd.png'
    }
  ];
}

