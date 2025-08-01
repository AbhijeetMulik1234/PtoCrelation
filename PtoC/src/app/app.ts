import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Child } from './child/child';
import { CommonModule } from '@angular/common';
import { User } from './Model/Interface';
import { Customer } from './Model/Customer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Child, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('PtoC');
  parentmessage = 'Message From Parent';
  Employeename = 'Abhijeet';
  Age = 21;

  childmessage = '';
  studentmessagetoparent = '';
  Anothermessage = '';

  user: User = {
    id: 1,
    name: 'Abhijeet Mulik',
    email: 'abc@gmail.com',
  };
  customer: Customer = {
    id: 1,
    category: 'Electronics',
    product: 'Mobile',
    price: 5000,
  };

  recieveMessage(msg: string) {
    debugger;
    this.childmessage = msg;
  }
  Recievemessage(msg: string) {
    debugger;
    this.studentmessagetoparent = msg;
  }
  Recieveanothermessage(msg: string) {
    debugger;
    this.Anothermessage = msg;
  }
}
