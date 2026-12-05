import { Component , OnInit } from '@angular/core';
import { FormsModule ,  NgForm } from '@angular/forms';
import { Client } from '../services/client';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-modifier',
  imports: [CommonModule, FormsModule],
  templateUrl: './modifier.html',
  styleUrl: './modifier.css',
})
export class Modifier implements OnInit {
  msg:string;
  constructor(public client:Client){
    this.msg="";
  }
  ngOnInit(): void {
  }
  modifier(f:NgForm):void{
    const n = f.value['name'];
    const a =parseInt (f.value['age']);
    const e = f.value['email'];
    const p = f.value['password'];
    if(a>20 && a<90 && n!=""&& e!="" && p!=""){
      this.client.nom = n;
      this.client.email = e;
      this.client.password = p;
      this.client.age = a;
      alert("Modification avec succès");
      this.msg = "";
    }else{
      this.msg = "Tous les champs sont obligatoires";
    }
}
}