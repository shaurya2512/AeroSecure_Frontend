import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboard {
  adminName = 'TeamSecure';
  aircrafts = [
    {
      aircraftId: 'AC1001',
      model: 'Boeing 737',
      name: 'Sky Eagle',
      location: 'Delhi',
      status: 'active',
    },
    {
      aircraftId: 'AC1002',
      model: 'Airbus A320',
      name: 'Cloud Runner',
      location: 'Mumbai',
      status: 'under_maintenance',
    },
    {
      aircraftId: 'AC1003',
      model: 'ATR 72',
      name: 'Turboprop King',
      location: 'Chennai',
      status: 'active',
    },
    {
      aircraftId: 'AC1004',
      model: 'Boeing 777',
      name: 'Long Haul',
      location: 'Bangalore',
      status: 'retired',
    },
    {
      aircraftId: 'AC1005',
      model: 'Embraer 190',
      name: 'Jet Stream',
      location: 'Hyderabad',
      status: 'active',
    },
    {
      aircraftId: 'AC1006',
      model: 'Bombardier Q400',
      name: 'Dash Pro',
      location: 'Kolkata',
      status: 'under_maintenance',
    },
    {
      aircraftId: 'AC1007',
      model: 'Boeing 787',
      name: 'Dreamliner',
      location: 'Delhi',
      status: 'active',
    },
    {
      aircraftId: 'AC1008',
      model: 'Airbus A350',
      name: 'Neo Flyer',
      location: 'Pune',
      status: 'active',
    },
    {
      aircraftId: 'AC1009',
      model: 'Cessna 208',
      name: 'Sky Hopper',
      location: 'Goa',
      status: 'retired',
    },
    {
      aircraftId: 'AC1010',
      model: 'Boeing 747',
      name: 'Queen of Skies',
      location: 'Ahmedabad',
      status: 'active',
    },
  ];
}
