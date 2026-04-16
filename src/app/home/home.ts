import { Component } from '@angular/core';
import { User } from '../user';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
   products : any[] =[] 

   constructor(private user:User) {
   this.user.prdoducts().subscribe(data => {
    this.products = data
   })
    
  }
 

 
}
