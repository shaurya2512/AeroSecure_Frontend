import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InventoryService } from '../../apis/inventory/inventory-service';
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

  showAcceptModal = false;
  selectedPart: any = null;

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

    const upperStatus = status.toUpperCase();

    if (upperStatus.includes('WAITING')) {
      return 'Waiting for Parts';
    } else if (
      upperStatus.includes('APPROVED') ||
      upperStatus.includes('IN-PROGRESS') ||
      upperStatus.includes('COMPLETED')
    ) {
      return 'Parts Assigned';
    }

    return 'Accept Request';
  }

  isButtonDisabled(status: string): boolean {
    if (!status) return false;

    return (
      status.toUpperCase().includes('APPROVED') ||
      status.toUpperCase().includes('IN-PROGRESS') ||
      status.toUpperCase().includes('COMPLETED')
    );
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

  parts = [
    {
      id: '1',
      name: 'Hydraulic Pump',
      brand: 'Parker Aerospace',
      photo:
        'data:image/webp;base64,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',
    },
    {
      id: '2',
      name: 'Fuel Filter',
      brand: 'Honeywell',
      photo:
        'data:image/webp;base64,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',
    },
    {
      id: '3',
      name: 'Brake Disk',
      brand: 'Safran Landing',
      photo:
        'data:image/webp;base64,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',
    },
    {
      id: '4',
      name: 'Landing Gear Actuator',
      brand: 'Moog',
      photo:
        'https://tse3.mm.bing.net/th/id/OIP.EJqhblZOrjYKAxRiV8Jb6gHaD-?w=301&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3%27',
    },
    {
      id: '5',
      name: 'Pitot Tube',
      brand: 'Collins Aerospace',
      photo:
        'https://tse1.mm.bing.net/th/id/OIP.oxCWnXeNCiNFYj0W6K6ufgHaFr?w=229&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3%27',
    },

    {
      id: '6',
      name: 'Bearing',
      brand: 'SKF',
      photo:
        'https://tse3.mm.bing.net/th/id/OIP.MX1PIU6WY5ymL5B0xGKLnAHaHZ?w=175&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3%27',
    },
    {
      id: '7',
      name: 'Bolt',
      brand: 'TATA',
      photo:
        'https://tse1.mm.bing.net/th/id/OIP.hgP9GL56lEUYl-t4BgM1-AHaFj?w=264&h=198&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3%27',
    },
    {
      id: '8',
      name: 'Nut',
      brand: 'Digsun',
      photo:
        'data:image/webp;base64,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',
    },
  ];
}
