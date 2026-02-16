import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {

  //Everything in this service belongs to maintenance scheduling module......

  //Aircraft registration and fleet management modules have their own respective services...not this one
 
  private isToggled: boolean = false;

  toggleState() {
    this.isToggled = !this.isToggled;
  }

  getToggleState() {
    return this.isToggled;
  }

  //craft detail part
  craftdetail = [
    {
      id: 'A320-101',
      taskDecprition: 'Airframe',
      scheduleDate: 'mar 20 2026',
      status: 'planned',
    },
    {
      id: 'A320-102',
      taskDecprition: 'Engines',
      scheduleDate: 'dec 20 2025',
      status: 'In-progress',
    },
    {
      id: 'A320-103',
      taskDecprition: 'Avionics',
      scheduleDate: 'dec 20 2025',
      status: 'In-progress',
    },
    {
      id: 'A302-104',
      taskDecprition: 'Landing Gear',
      scheduleDate: 'dec 16 2025',
      status: 'completed',
    },
    { id: 'A320-105', taskDecprition: 'Systems', scheduleDate: 'mar 22 2026', status: 'planned' },
    {
      id: 'A320-106',
      taskDecprition: 'Airframe',
      scheduleDate: 'dec 14 2025',
      status: 'completed',
    },
    {
      id: 'A320-107',
      taskDecprition: 'Avionics',
      scheduleDate: 'dec 20 2025',
      status: 'In-progress',
    },
  ];

  aircraftDetail() {
    return this.craftdetail;
  }

  pushCraftDetail(data: any) {
    this.craftdetail.unshift(data);
  }

  //craft id part
  craftId = [
    { name: 'A302-101', value: 101 },
    { name: 'A302-102', value: 102 },
    { name: 'A302-103', value: 103 },
    { name: 'A302-104', value: 104 },
    { name: 'A302-105', value: 105 },
    { name: 'A302-106', value: 106 },
    { name: 'A302-107', value: 107 },
  ];

  aircraftIds() {
    return this.craftId;
  }

  //status part
  statusState = [{ name: 'Planned' }, { name: 'In-progress' }, { name: 'Completed' }];
  statusName() {
    return this.statusState;
  }

  //engineers data part

  engineerDetail = [
    { name: 'James Collins', value: 'james collins' },
    { name: 'Brayden', value: 'brayden' },
    { name: 'Somya Shahil', value: 'somya shahil' },
    { name: 'Elio', value: 'Elio' },
    { name: 'Vishal Sekhar', value: 'Vishal Sekhar' },
  ];
  engineerData() {
    return this.engineerDetail;
  }

  //tast detail part

  taskDetail = [
    { name: 'Airframe' },
    { name: 'Avionics' },
    { name: 'Engines' },
    { name: 'Landing Gear' },
    { name: 'Systems' },
  ];

  taskDesc() {
    return this.taskDetail;
  }

  update() {
    return 'TeamAeroSecure';
  }

 
}
