import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-input-output',
  imports: [],
  templateUrl: './input-output.component.html',
  styleUrl: './input-output.component.css'
})
export class InputOutputComponent {

@Input() name:string="";


  @Output() myEvent = new EventEmitter<string>();
  sendData(){
    
    this.myEvent.emit("Niranjan Pabharekar");
  }


}
