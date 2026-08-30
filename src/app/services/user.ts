import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users: User[] = [
    {
      id: 1,
      name: 'Maha',
      email: 'maha@example.com',
      profileImage: 'https://cataas.com/cat?width=200&height=200'
    },
    {
      id: 2,
      name: 'Ahmed',
      email: 'ahmed@example.com',
      profileImage: 'https://cataas.com/cat?width=201&height=200'
    },
    {
      id: 3,
      name: 'Sara',
      email: 'sara@example.com',
      profileImage: 'https://cataas.com/cat?width=202&height=200'
    }
  ];

  getUsers(): User[] {
    return this.users;
  }

  getUserById(id: number): User | undefined {
    return this.users.find(user => user.id === id);
  }

  updateUser(
    id: number,
    name: string,
    email: string,
    profileImage: string
  ): void {

    const user = this.getUserById(id);

    if (!user) {
      return;
    }

    user.name = name;
    user.email = email;
    user.profileImage = profileImage;
  }
}