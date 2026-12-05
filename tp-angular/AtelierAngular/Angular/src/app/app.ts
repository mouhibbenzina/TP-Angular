import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Premier } from "./premier/premier";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Premier],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Angular');
}
