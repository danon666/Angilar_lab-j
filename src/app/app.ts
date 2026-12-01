import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import {Random} from './random/random';
import {List} from './list/list';
import {max} from 'rxjs';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule,RouterOutlet, RouterLink,Random, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('LAB J Damian Sobczuk');
  protected readonly max = max;
}
