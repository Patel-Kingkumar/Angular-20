import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgForm, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  

 
  constructor() {}

  ngOnInit(): void {
    
  }

  onSubmit(form: NgForm): void {
    console.log(form.value);
  }

}
