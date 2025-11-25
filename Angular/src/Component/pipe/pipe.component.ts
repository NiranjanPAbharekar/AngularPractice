import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import {MatSelectModule} from '@angular/material/select';
import { CountryCodePipe } from '../Pipes/country-code.pipe';


@Component({
  selector: 'app-pipe',
  imports: [MatCardModule,MatSelectModule,CommonModule,FormsModule,CountryCodePipe],
  templateUrl: './pipe.component.html',
  styleUrl: './pipe.component.css'
})
export class PipeComponent {
  name: string = '';
  age: number | null = null;
  status: string = '';
  phoneNumber: number | null = null;
  Country: string = '';
  Salary: number | null = null;


  countries=[
    {id:1,name:'India'},
    {id:2,name:'USA'},
    {id:3,name:'UK'},
  ]
  records: any[] = [];

submitForm() {
  const data = {
    name: this.name,
    age: this.age,
    status: this.status,
    phoneNumber: this.phoneNumber,
    country: this.Country,
    salary: this.Salary
  };

  this.records.push(data);

  this.name = '';
  this.age = null;
  this.status = '';
  this.phoneNumber = null;
  this.Country = '';
  this.Salary = null;

}
}