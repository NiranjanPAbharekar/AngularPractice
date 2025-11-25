import { Routes } from '@angular/router';
import { DataBindingComponent } from '../Component/data-binding/data-binding.component';
import { InputOutputComponent } from '../Component/input-output/input-output.component';
import { ParentComponent } from '../Component/parent/parent.component';

export const routes: Routes = [

    {path: '', redirectTo: 'InputOutput', pathMatch: 'full'},
    {path:'InputOutput',component:ParentComponent},
    {path:'DataBinding',component:DataBindingComponent},
    {
        path:'Pipe',loadComponent:()=>import('../Component/pipe/pipe.component').then(m=>m.PipeComponent)
    },
    {path:'Directives',loadComponent:()=>import('../Component/directive/directive.component').then(m=>m.DirectiveComponent)},
    {path:'**',redirectTo:'InputOutput'}
];
