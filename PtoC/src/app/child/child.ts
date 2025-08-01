import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Subchild } from '../subchild/subchild';
import { CommonModule } from '@angular/common';
import { User } from '../Model/Interface';
import { Customer } from '../Model/Customer';

@Component({
  selector: 'app-child',
  imports: [Subchild, CommonModule],
  templateUrl: './child.html',
  styleUrl: './child.css',
})
export class Child {
  List1 = ([] = [1, 2, 3, 4, 5, 6]);
  Friendlist = ([] = ['Abhi', 'Sangram', 'Nishant', 'Vipul', 'Sumit']);
  clgfriendlist = ([] = ['Vijay', 'Rohan', 'Omkar', 'Aditya']);

  @Input() message: string = '';
  @Output() msgforparent = new EventEmitter<string>();
  @Output() parentfromstudentsmsg = new EventEmitter<string>();
  @Output() newmsgforparent = new EventEmitter<string>();

  @Input() users!: User;

  @Input() customers!: Customer;

  sendmessage() {
    debugger;
    alert('parent is working');
    this.msgforparent.emit('Message From Child');
  }
  Sendmessage() {
    debugger;
    alert('message send succesfully');
    this.parentfromstudentsmsg.emit('I am come here from child class');
  }
  SendanotherMessage() {
    debugger;
    alert('It Works Properly');
    this.newmsgforparent.emit('this is another message from child');
  }
}
