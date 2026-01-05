import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../apis/data-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-assign-task',
  imports: [CommonModule, FormsModule],
  templateUrl: './assign-task.html',
  styleUrl: './assign-task.scss',
})
export class AssignTask implements OnInit {
  constructor(private engineerData: DataService) {}
  craftId: any = [];
  engData: any = [];
  taskDesc: any = [];
  date: any;

  inputCraftId: any = [];
  inputEngData: any = [];
  inputTaskDesc: any = [];
  primary = 'primary';

  toggelState() {
    this.engineerData.toggleState();
  }
  ngOnInit() {
    this.engData = this.engineerData.engineerData();
    this.craftId = this.engineerData.aircraftIds();
    this.taskDesc = this.engineerData.taskDesc();
  }

  submit() {
    alert('successfully added!');
    this.inputEngData = [];
    this.inputTaskDesc = [];
    this.inputCraftId = [];
    this.date = [];
  }
}
