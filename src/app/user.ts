import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class User {
  
   private link : string ="https://restaurant.stepprojects.ge/api/Products/GetAll";
   constructor(private http : HttpClient){}
   
   prdoducts(){
    return this.http.get <any[]>(this.link)
   }

    
}
