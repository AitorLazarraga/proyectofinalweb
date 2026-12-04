import { Component, ElementRef, inject, OnDestroy, OnInit, signal, viewChild } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';
import { Chart } from 'chart.js/auto';
import { Cars } from '../../services/cars';
import { Car } from '../../models/car';

@Component({
  imports: [Navbar],
  selector: 'app-estadisticas',
  styleUrl: './estadisticas.css',
  templateUrl: './estadisticas.html',
})

export class Estadisticas implements OnInit, OnDestroy {
  canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('grafico');
  carService = inject(Cars)
  coches = signal<Car[]>([]);
  cargando = signal(true);
  mensaje_error = signal("");
  grafico? : Chart;

  ngOnInit(): void {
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
  }
}
