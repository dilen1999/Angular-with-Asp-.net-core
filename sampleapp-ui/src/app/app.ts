import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: '<router-outlet></router-outlet>',
  styleUrl: './app.css'
})
export class App {
  baseUrl = 'https://localhost:7273/api';

    constructor (private http: HttpClient){}

    //Register
    register(data:any): Observable<any> {
        return this.http.post(this.baseUrl + 'auth/login',data);
    }
}

// import { HttpClient } from "@angular/common/http";
// import { inject, Injectable } from "@angular/core";
// import { Observable } from "rxjs";

// @Injectable({
//     providedIn: 'root'
// })

// export class ApiService {
//     baseUrl = 'https://localhost:7273/api';

//     constructor (private http: HttpClient){}

//     //Register
//     register(data:any): Observable<any> {
//         return this.http.post(this.baseUrl + 'auth/login',data);
//     }
// }