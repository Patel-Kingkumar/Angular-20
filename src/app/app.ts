import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ChildComp } from './child-comp/child-comp';

@Component({
  selector: 'app-root',
  imports: [ChildComp],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  paraentTitle = "this is parent comnponent";
}
