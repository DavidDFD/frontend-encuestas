import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})


export class App implements OnInit { // <-- Agregamos OnInit
  title = 'frontend-encuestas';
  
  // Aquí guardaremos la lista de encuestas que nos mande el servidor
  encuestas: any[] = []; 

  // Esta función se ejecuta mágicamente apenas se abre la página
  ngOnInit() {
    this.obtenerEncuestas();
  }

  // Función para PEDIR los datos (GET)
  async obtenerEncuestas() {
    try {
      const respuesta = await fetch('https://bakondlm-production.up.railway.app/api/encuestas');
      this.encuestas = await respuesta.json();
    } catch (error) {
      console.error("Error al obtener datos:", error);
    }
  }

  // Función para ENVIAR los datos (POST) - La que ya tenías
  async enviarEncuesta(atencion: string, tiempo: string, resolucion: string) {
    const datos = {
      atencion: Number(atencion),
      tiempo: Number(tiempo),
      resolucion: Number(resolucion)
    };

    try {
      const respuesta = await fetch('https://bakondlm-production.up.railway.app/api/encuestas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datos)
      });

      if(respuesta.ok) {
        alert('¡Gracias! Tu encuesta se guardó con éxito. 🚀');
        this.obtenerEncuestas(); // <-- ¡NUEVO! Actualizamos la lista automáticamente
      } else {
        alert('Hubo un problema al guardar.');
      }
    } catch (error) {
      console.error(error);
      alert('Error de conexión. ¿Node.js está encendido?');
    }
  }
}