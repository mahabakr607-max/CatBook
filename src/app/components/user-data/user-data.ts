import { Component, OnInit } from '@angular/core';

import { User } from '../../models/user.model';

import { UserService } from '../../services/user';

@Component({
  selector: 'app-user-data',
  templateUrl: './user-data.html',
  styleUrl: './user-data.css',
  standalone: false
})
export class UserDataComponent implements OnInit {

  user!: User;

  constructor(
    private userService: UserService
  ) {}

  ngOnInit(): void {

    const users =
      this.userService.getUsers();

    this.user = users[0];
  }
}
