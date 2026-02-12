import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

@Injectable({
    providedIn: 'root'
})

export class ApiService {
    baseUrl = 'https://localhost:7273/api/';

    constructor (private http: HttpClient){}

    //Register
    register(data:any): Observable<any> {
        return this.http.post(this.baseUrl + 'auth',data);
    }

    getTransactions(): Observable<any> {
        return this.http.get(this.baseUrl + 'transactions');
    }
}