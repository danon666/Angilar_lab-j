import {Component, OnInit} from '@angular/core';
import { FormsModule } from "@angular/forms";
import {Person} from '../person';
import {PersonLs} from '../person-ls';
import {RouterLink} from '@angular/router';
@Component({
  selector: 'app-list',
  imports: [RouterLink],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit{

    people!: Person[];
    constructor(private personLsService: PersonLs) {

    }
    ngOnInit(): void {
      this.people = this.personLsService.getAll();
    }

  delete(index: number): void {
    this.personLsService.deletePerson(index);
    this.people = this.personLsService.getAll();
  }
}
