import { Component, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { decrement, increment, reset } from './store/counter.action';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  constructor(private store: Store) {}

  incr() { 
    this.store.dispatch(increment());
  }

  decr() {  
    this.store.dispatch(decrement());
  }

  reset() {
    this.store.dispatch(reset());
  }
}
