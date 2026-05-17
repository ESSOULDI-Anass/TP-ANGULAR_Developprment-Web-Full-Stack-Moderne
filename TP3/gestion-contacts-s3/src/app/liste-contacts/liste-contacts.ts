// liste-contacts.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
import { SurvolDirective } from '../survol-directive';
import { HighlightDirective } from '../highlight-directive';
import {InitialesPipe} from '../initiales-pipe';
import {MentionPipe} from '../mention-pipe';
import {ContactService} from '../contact-service';

@Component({
selector: 'app-liste-contacts',
standalone: true,
imports: [CommonModule, SurvolDirective, HighlightDirective ,InitialesPipe,MentionPipe],
templateUrl: './liste-contacts.html',
styleUrl: './liste-contacts.css'
})
export class ListeContactsComponent implements OnInit {
    today: Date = new Date(); // Add this property to hold the current date

contacts: Contact[] = [];

// Angular INJECTE automatiquement une instance de ContactService
constructor(private contactService: ContactService) {}
filtreActif: boolean | null = null;
// Proprieté calculée : retourne la liste filtrée
get contactsFiltres(): Contact[] {
if (this.filtreActif === null) return this.contacts;
return this.contacts.filter(c => c.actif === this.filtreActif);
}
ngOnInit(): void {
// Charger les données depuis le service
this.contacts = this.contactService.getAll();
}
supprimer(email: string): void {
    this.contactService.supprimer(email);
    // Rafraîchir la liste
    this.contacts = this.contactService.getAll();
    }
    toggleActif(email: string): void {
    this.contactService.toggleActif(email);
    this.contacts = this.contactService.getAll();
    }

}