import { Component } from '@angular/core';
import { ApiService } from '../api.service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  transactions: any[] = [];

  constructor(private api: ApiService) {}
  ngOnInit() {
    this.LoadData();
  }

  LoadData() {
    this.api.getTransactions().subscribe((data:any) => {
      this.transactions = data;
    })
  }
}
