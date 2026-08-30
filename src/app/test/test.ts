import { Component } from '@angular/core';

@Component({
  selector: 'app-test',
  standalone: false,
  templateUrl: './test.html',
  styleUrl: './test.css'
})
export class Test {
  users = [
    { name: 'Ahmed', image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150' },
    { name: 'Mohamed', image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150' },
    { name: 'Sara', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150' }
  ];
}