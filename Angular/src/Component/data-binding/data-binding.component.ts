import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  styleUrl: './data-binding.component.css'
})
export class DataBindingComponent {
  UserName:string="Niranjan Pabharekar";
  UserAge:number=28;
  UserStatus:boolean=false;
  UserPhoneNumber:number=9876543210;




  name:string="";
  age:string="";
  status:string="";
  phoneNumber:string="";
}
