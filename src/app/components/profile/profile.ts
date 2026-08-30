import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user';
import { PostService } from '../../services/post';

@Component({
selector: 'app-profile',
templateUrl: './profile.html',
styleUrl: './profile.css',
standalone: false
})
export class ProfileComponent implements OnInit {

user!: User;

postsCount = 0;
likesCount = 0;
commentsCount = 0;

isEditing = false;

editName = '';
editEmail = '';
editImage = '';

constructor(
private userService: UserService,
private postService: PostService
) {}

ngOnInit(): void {


this.user = this.userService.getUserById(1)!;

this.calculateStats();


}

// =========================
// CALCULATE STATS
// =========================

calculateStats(): void {


const posts = this.postService.getPosts();

const myPosts = posts.filter(
  post => post.user.id === this.user.id
);

this.postsCount = myPosts.length;

this.likesCount = myPosts.reduce(
  (total, post) => total + post.likes,
  0
);

this.commentsCount = myPosts.reduce(
  (total, post) => total + post.comments.length,
  0
);


}

// =========================
// OPEN EDIT MODE
// =========================

editProfile(): void {


this.editName = this.user.name;
this.editEmail = this.user.email;
this.editImage = this.user.profileImage;

this.isEditing = true;


}

// =========================
// SAVE PROFILE
// =========================

saveProfile(): void {


if (!this.editName.trim() || !this.editEmail.trim()) {
  return;
}

this.user.name = this.editName.trim();
this.user.email = this.editEmail.trim();

if (this.editImage.trim()) {
  this.user.profileImage = this.editImage.trim();
}

this.isEditing = false;


}

// =========================
// CANCEL
// =========================

cancelEdit(): void {


this.isEditing = false;


}

}
