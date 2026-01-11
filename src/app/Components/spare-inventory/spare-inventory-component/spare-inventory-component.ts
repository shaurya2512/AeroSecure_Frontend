import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AutomatedProcurement } from '../automated-procurement/automated-procurement';
import { SupplierDirectory } from '../supplier-directory/supplier-directory';

@Component({
  selector: 'app-spare-inventory-component',
  imports: [CommonModule, AutomatedProcurement, SupplierDirectory],
  templateUrl: './spare-inventory-component.html',
  styleUrl: './spare-inventory-component.scss',
})
export class SpareInventoryComponent {
  spareParts = [
    { id: 'SP-001', name: 'Bearing', qty: 50, status: 'In Stock', supplier: 'SKF' },
    { id: 'SP-002', name: 'Bolt', qty: 10, status: 'Low Stock', supplier: 'Tata' },
    { id: 'SP-003', name: 'Nut', qty: 0, status: 'Out Stock', supplier: 'Local' },
  ];

  isCard = 'manage';

  onManageInventory() {
    this.isCard = 'manage';
  }

  onAutomatedProcurement() {
    this.isCard = 'automated';
  }
  onSupplierDirector() {
    this.isCard = 'supply';
  }
}
