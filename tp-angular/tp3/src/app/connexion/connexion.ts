import { Component, OnInit } from '@angular/core';
import { FormsModule,NgForm } from '@angular/forms';
import { Client } from '../services/client';
@Component({
  selector: 'app-connexion',
  imports: [FormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion implements OnInit{
msgErreur: string = '';
constructor (public client:Client){
  this.msgErreur="";
}
  ngOnInit(): void {
  }
  verifier(f:NgForm):void{
    const e = f.value['email'];
    const p = f.value['password'];
    if(e === this.client.email && p === this.client.password){
      alert("connexion avec success");
      this.msgErreur = '';
    }else{
      this.msgErreur = 'Email ou mot de passe incorrect';
    }
  }
}
