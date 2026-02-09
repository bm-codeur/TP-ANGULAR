import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="home">
      <div class="hero">
        <div class="hero-content">
          
          <h1>PokéMons & Pays</h1>
          <p class="subtitle">
             Visitez les pays et pokemons 
        </p> <br> <br>

          <div class="hero-actions">
            <a class="btn primary" routerLink="/pays">Explorer les pays</a>
            <a class="btn ghost" routerLink="/pokemons">Voir les pokémons</a>
          </div>

          
        </div>

       
      </div>

   

    
    </section>
  `,
  styleUrls: ['./accueil.component.css']
})
export class AccueilComponent {}
