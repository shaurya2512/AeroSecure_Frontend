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
      name: 'Bolt',
      brand: 'Tata',
      photo:
        'https://wilsongarner.com/wp-content/uploads/2023/05/ultimate-guide-to-bolt-types-grades-manufacturing-jpg.webp',
    },
    {
      id: '2',
      name: 'Seats',
      brand: 'AeroInteriors',
      photo: 'https://blog-content.ixigo.com/wp-content/uploads/2023/12/seats.jpeg',
    },
    {
      id: '3',
      name: 'Engine Filter',
      brand: 'GlobalParts',
      photo: 'https://m.media-amazon.com/images/I/81poP5wl+ML.jpg',
    },
    {
      id: '4',
      name: 'Hydraulic Pump',
      brand: 'Tata',
      photo:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfXtfmaGnmNb6dYgn8zsYvRev3cYKbOMSYNg&s',
    },
    {
      id: '5',
      name: 'Fans',
      brand: 'Orient',
      photo:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxLUTOkEszXjTJepuq07unUj4N5VlCQsxFew&s',
    },
    {
      id: '6',
      name: 'Tyre Set',
      brand: 'SkyTires',
      photo:
        'https://media.licdn.com/dms/image/v2/D4D12AQGiteGNOa3AIg/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1723652907235?e=2147483647&v=beta&t=MywgEfRpV6jPVfmJyHlh5M8nRSY0zf1fepVzy0Z-ZA0',
    },
    {
      id: '7',
      name: 'Navigation Module',
      brand: 'AeroTech',
      photo:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzW9-5UEngzzFJcXNcsMPidTK9Bc54Su5-Bw&s',
    },
    {
      id: '8',
      name: 'Brake Pads',
      brand: 'StopSafe',
      photo:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuk8VMLx1HdfhYT3KIS8WbrGQ19myCLXVULg&s',
    },
    {
      id: '9',
      name: 'Window Seals',
      brand: 'ClearView',
      photo:
        'https://nypost.com/wp-content/uploads/sites/2/2023/11/NYPICHPDPICT000072043722.jpg?quality=75&strip=all&w=1024',
    },
    {
      id: '10',
      name: 'Oxygen Masks',
      brand: 'LifeAir',
      photo: 'https://mministry.org//wp-content/uploads/2017/03/Airplane-oxygen-mask.jpg',
    },
  ];
}
