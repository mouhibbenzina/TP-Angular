import { Component } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-premier',
  imports: [Child],
  templateUrl: './premier.html',
  styleUrl: './premier.css',
})
export class Premier {}
