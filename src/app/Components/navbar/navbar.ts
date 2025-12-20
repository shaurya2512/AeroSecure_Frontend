import { Component } from '@angular/core';
import { DataService } from '../../apis/data-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  name: string = '';
  constructor(private dataService: DataService) {}

  ngOnInit() {
    this.name = this.dataService.update();
  }
}
