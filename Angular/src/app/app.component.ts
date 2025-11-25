import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DataBindingComponent } from '../Component/data-binding/data-binding.component';
import { ParentComponent } from "../Component/parent/parent.component";
import { InputOutputComponent } from '../Component/input-output/input-output.component';
import { NavBarComponent } from '../Component/nav-bar/nav-bar.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,NavBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Angular';

}
