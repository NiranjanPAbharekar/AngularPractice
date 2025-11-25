import { Component, EventEmitter, Output, output } from '@angular/core';
import { InputOutputComponent } from '../input-output/input-output.component';
import { DataBindingComponent } from '../data-binding/data-binding.component';

@Component({
  selector: 'app-parent',
  imports: [InputOutputComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
    receivedValue: any = "";

  getData(e:any){
this.receivedValue=e;
  console.log(e);
}
}
