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

  inputCraftId: string = '';
  inputEngData: string = '';
  inputTaskDesc: string = '';
  primary = 'primary';

  registerSchedule = {
    id: '',
    taskDecprition: '',
    scheduleDate: '',
    status: 'planned',
  };

  toggelState() {
    this.engineerData.toggleState();
  }
  ngOnInit() {
    this.engData = this.engineerData.engineerData();
    this.craftId = this.engineerData.aircraftIds();
    this.taskDesc = this.engineerData.taskDesc();
  }

  pushRegisterSchedule() {
    this.registerSchedule.id = this.inputCraftId;
    this.registerSchedule.taskDecprition = this.inputTaskDesc;
    this.registerSchedule.scheduleDate = this.date;
  }

  submit() {
    // alert('successfully added!');
    this.pushRegisterSchedule();
    this.engineerData.pushCraftDetail(this.registerSchedule);
    this.inputEngData = '';
    this.inputTaskDesc = '';
    this.inputCraftId = '';
    this.date = '';
    // console.log(this.engineerData.craftdetail);
  }
}
