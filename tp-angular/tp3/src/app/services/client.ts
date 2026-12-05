import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Client {
  nom : string;
  age : number;
  email: string;
  password: string;
  constructor(){
    this.nom= 'mouhib';
    this.age=21;
    this.email='mouhibbenzina47@gmail.com';
    this.password='123456Mouhib?';
  }
}
