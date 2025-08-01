import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { User } from '../Model/Interface';

@Component({
  selector: 'app-subchild',
  imports: [CommonModule],
  templateUrl: './subchild.html',
  styleUrl: './subchild.css',
})
export class Subchild {
  @Input() numberlist: number[] = [];
  @Input() flist: string[] = [];
  @Input() cflist: string[] = [];
}
