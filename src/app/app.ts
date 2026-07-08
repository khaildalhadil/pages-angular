import { NgClass } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentPage: number = 0;

  changeCureentNumber(i: number) {
    this.currentPage = i;
  }

  previous() {
    if (this.currentPage <= 0) return;
    console.log(this.currentPage);
    this.currentPage -= 1;
  }

  next() {
    
    if (this.currentPage > this.images.length-2) return;
    this.currentPage += 1;
  }

  images = [
    {
      id: 1,
      title: 'At the Beach',
      url: 'https://images.unsplash.com/photo-1603477849227-705c424d1d80?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8dHJvcGljYWwlMjBiZWFjaHxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      id: 2,
      title: 'At the Tawar',
      url: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/227546298.jpg?k=8fe258e8d8ce216f110e3455a9b40a94312717c5f7e53aca2233804abaa60fe8&o='
    },
    {
      id: 3,
      title: 'At the Bed',
      url: 'https://q-xx.bstatic.com/xdata/images/hotel/max500/46535835.jpg?k=2a6799aafc2df571b36ac8fea91f8d2ab19294f68a399a615471b0aac28af6c7&o='
    },
    {
      id: 4,
      title: 'At the See',
      url: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeFGb89_onKNC8dfb01pIWd3Klq-NZf8E8EcVaczWtcPrnptdA2j8IaPWx&s=10'
    },
  ]
}
