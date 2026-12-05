import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Premier } from './premier/premier';
import { Second } from './second/second';
import { Child } from './child/child';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Premier,Second,Child],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tp1');
}
