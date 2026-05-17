// app.component.ts
import { Component, OnInit } from '@angular/core';
import { ContactService } from './contact-service';
import { Contact } from './contact.interface';
import { ListeContactsComponent }
from './liste-contacts/liste-contacts';
import { StatsContactsComponent }
from './stats-contacts/stats-contacts';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListeContactsComponent,StatsContactsComponent],
  templateUrl: './app.html',
})
export class App implements OnInit{
  constructor(private contactService: ContactService) {}
ngOnInit(): void {
console.log('App initialisée. Contacts :', this.contactService.getAll().length);
}
onContactAjoute(contact: Contact): void {
this.contactService.ajouter(contact);
}
  
}
