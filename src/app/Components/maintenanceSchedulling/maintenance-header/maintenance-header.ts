import { CommonModule } from '@angular/common';
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { MaintenanceService } from '../../../apis/maintenance/maintenance-service';
@Component({
  selector: 'app-maintenance-header',
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './maintenance-header.html',
  styleUrl: './maintenance-header.scss',
})
export class MaintenanceHeader {
  constructor(private data: MaintenanceService) {}

  filterForm = new FormGroup({
    filterById: new FormControl('', Validators.required),
  });

  toggleState() {
    this.data.toggleState();
  }

  @Output() message = new EventEmitter();

  id: string = '';

  onSubmit() {
    this.message.emit(this.id);
    this.filterForm.reset();
  }

  // ngOnInit() {
  //   this.idData = this.data.aircraftIds();
  //   this.statusData = this.data.statusName();
  // }

  // idValue: number = 0;
  // statusValue = '';
}
