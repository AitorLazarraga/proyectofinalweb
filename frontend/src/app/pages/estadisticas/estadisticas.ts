import { Component, ElementRef, inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Chart } from 'chart.js/auto';
import { Cars } from '../../services/cars';
import { Car } from '../../models/car';
import * as L from 'leaflet';
import { Auth } from '../../services/auth';

@Component({
  imports: [Navbar],
  selector: 'app-estadisticas',
  styleUrl: './estadisticas.css',
  templateUrl: './estadisticas.html',
})

export class Estadisticas implements OnInit, OnDestroy {
  canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('grafico');
  mapaEl = viewChild.required<ElementRef<HTMLDivElement>>('mapa');
  mapa?: L.Map;
  carService = inject(Cars)
  authService = inject(Auth)
  coches = signal<Car[]>([]);
  cargando = signal(true);
  mensaje_error = signal("");
  error_mapa = signal("");
  grafico? : Chart;

  ngOnInit(): void {
    this.authService.get_locations().subscribe({
      next: (usuarios) => {
        this.mapa = L.map(this.mapaEl().nativeElement).setView([40.4, -3.7], 5);

        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors',
        }).addTo(this.mapa);
        usuarios.forEach(usuario => {
              const etiqueta = document.createElement('span');
              etiqueta.textContent = usuario.username;

              L.circleMarker([usuario.latitude, usuario.longitude], {
                radius: 8,
                color: '#0d6efd',
                fillOpacity: 0.7,
              })
                .addTo(this.mapa!)
                .bindPopup(etiqueta);
            });
      },
      error: () => this.error_mapa.set('No se ha podido cargar el mapa de usuarios')
    })
    this.carService.get_cars().subscribe({
      next: (datos) => {
        this.coches.set(datos);
        this.cargando.set(false);

        const vendidos = datos.filter(coche => coche.state === 'Comprado').length;
        const enVenta = this.coches().length - vendidos;

        this.grafico = new Chart(this.canvas().nativeElement, {
          type: 'doughnut',
          data: {
            labels: ['Vendidos', 'En venta'],
            datasets: [{
              data: [vendidos, enVenta],
              backgroundColor: ['#6c757d', '#198754'],
            }]
          },
          options: {
            responsive: true,
            plugins: {
              legend: { position: 'bottom' }
            }
          }
        });
      },
      error: (err) => {
        this.mensaje_error.set('No se han podido cargar los coches');
        this.cargando.set(false);
      }
    });
  }

  ngOnDestroy(): void {
    this.grafico?.destroy();
    this.mapa?.remove();
  }
}
