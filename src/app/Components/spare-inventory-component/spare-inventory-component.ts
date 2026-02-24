import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InventoryService } from '../../apis/inventory-service';
import { InventoryData } from './inventoryData.model';
import { InventoryRequiredPart } from './InventoryRequiredParts.model';

@Component({
  selector: 'app-spare-inventory-component',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './spare-inventory-component.html',
  styleUrl: './spare-inventory-component.scss',
})
export class SpareInventoryComponent implements OnInit {
  constructor(private invertoryService: InventoryService) {}

  taskData: any;
  showInventoryTable = false;
  showProcurementTable = false;
  showDirectoryTable = false;

  showInventoryColorChange = 'white';
  showProcurementColorChange = 'white';
  showDirectoryColorChange = 'white';

  // Modal Control Variables
  showAcceptModal = false;
  selectedPart: any = null;

  // Forms
  inventoryForm = new FormGroup({
    partName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    partQuantity: new FormControl(null, [Validators.required, Validators.min(0)]),
    stockStatus: new FormControl('', [Validators.required]),
    supplierName: new FormControl('', [Validators.required]),
  });

  procurementActionForm = new FormGroup({
    isPartsAvailable: new FormControl(false),
  });

  inventoryData = signal<InventoryData[]>([]);
  requiredPartsData = signal<InventoryRequiredPart[]>([]);
  parts: any[] = [];

  pageNumber: number = 0;
  pageSize: number = 4;

  ngOnInit() {
    this.fetchInventoryData();
    this.fetchRequiredParts();
  }

  toggleView(view: string) {
    const isCurrentlyOpen =
      view === 'inventory'
        ? this.showInventoryTable
        : view === 'procurement'
          ? this.showProcurementTable
          : this.showDirectoryTable;

    this.showInventoryTable = false;
    this.showProcurementTable = false;
    this.showDirectoryTable = false;

    this.showInventoryColorChange = 'white';
    this.showProcurementColorChange = 'white';
    this.showDirectoryColorChange = 'white';

    if (!isCurrentlyOpen) {
      if (view === 'inventory') {
        this.showInventoryTable = true;
        this.showInventoryColorChange = 'black';
      } else if (view === 'procurement') {
        this.showProcurementTable = true;
        this.showProcurementColorChange = 'black';
      } else if (view === 'directory') {
        this.showDirectoryTable = true;
        this.showDirectoryColorChange = 'black';
      }
    }
  }

  fetchInventoryData() {
    this.invertoryService.getInventoryData(this.pageNumber, this.pageSize).subscribe({
      next: (data: any) => {
        this.inventoryData.set(data.content);
      },
    });
  }

  submitData() {
    this.taskData = this.inventoryForm.value;
    this.invertoryService.assignNewInventory(this.taskData).subscribe({
      next: (response: any) => console.log('Successfully saved!', response),
      error: (err: any) => console.log('Oops!', err),
    });
    this.inventoryForm.reset();
    setTimeout(() => {
      this.fetchInventoryData();
    }, 300);
  }

  nextPage() {
    this.pageNumber++;
    setTimeout(() => this.fetchInventoryData(), 300);
  }

  previousPage() {
    this.pageNumber--;
    setTimeout(() => this.fetchInventoryData(), 300);
  }

  fetchRequiredParts() {
    this.invertoryService.getInventoryRequiredParts().subscribe({
      next: (data: any) => {
        console.log('Data received from DB:', data);
        this.requiredPartsData.set(data);
      },
      error: (err: any) => console.error('Fetch error:', err),
    });
  }

  openAcceptPopup(item: any) {
    this.selectedPart = item;
    this.showAcceptModal = true;
    this.procurementActionForm.reset({ isPartsAvailable: false });
  }

  closeModal() {
    this.showAcceptModal = false;
    this.selectedPart = null;
  }

  isAccepted = false;
  buttonName = signal<string>('');

  getButtonText(status: string): string {
    if (!status) return 'Accept Request';

    if (status.toUpperCase().includes('WAITING')) {
      return 'Waiting for Parts';
    } else if (status.toUpperCase().includes('APPROVED')) {
      return 'Parts Assigned';
    }

    return 'Accept Request';
  }

  isButtonDisabled(status: string): boolean {
    if (!status) return false;

    return status.toUpperCase().includes('WAITING') || status.toUpperCase().includes('APPROVED');
  }

  confirmProcurement() {
    if (this.procurementActionForm.valid) {
      const requestPayload = {
        maintenanceId: this.selectedPart.maintenanceId,
        aircraftId: this.selectedPart.aircraftId,
        partsString: this.selectedPart.requiredPart,
        partsAreAvailable: this.procurementActionForm.value.isPartsAvailable,
      };

      console.log('Sending this ticket to the backend:', requestPayload);

      this.invertoryService.processRequiredParts(requestPayload).subscribe({
        next: (response: any) => {
          console.log('Backend processed the request successfully!', response);
          this.fetchRequiredParts();
          this.fetchInventoryData();
          this.closeModal();
        },
        error: (err: any) => {
          console.error('The backend encountered an error:', err);
        },
      });
    } else {
      console.log('Form is invalid.');
    }

    this.isAccepted = true;
  }
}
