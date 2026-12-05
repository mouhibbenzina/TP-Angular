import { Component, OnInit } from '@angular/core';
import { Client } from '../services/client';
@Component({
  selector: 'app-affiche',
  imports: [],
  templateUrl: './affiche.html',
  styleUrl: './affiche.css',
})
export class Affiche implements OnInit{
  constructor(public client:Client){}

  ngOnInit():void{}
}
