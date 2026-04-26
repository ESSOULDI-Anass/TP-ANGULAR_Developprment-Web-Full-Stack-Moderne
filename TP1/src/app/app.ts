import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SalutationComponent } from './salutation/salutation';
import { Profil } from './profil/profil';

@Component({
  selector: 'app-root',
standalone: true,
imports: [SalutationComponent,Profil], // ← OBLIGATOIRE
templateUrl: './app.html',
styleUrls: ['./app.css']
})
export class App {
  titre = 'Mon Application Angular 20';
  description = 'Ma première application Angular !';
  annee = 2025;
  version = 'Angular v20';

  prenom="ESSOULDI";
  noteMax=20;
  estEtudiant=true;


  protected readonly title = signal('mon-projet');
}
