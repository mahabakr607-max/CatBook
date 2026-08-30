
import { Injectable } from '@angular/core';
import { Post, Comment } from '../models/post.model';
import { UserService } from './user';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  private posts: Post[] = [];

  constructor(
    private userService: UserService
  ) {

    const users = this.userService.getUsers();

    this.posts = [

      {
        id: 1,
        title: 'My Cute Cat',
        content: 'Look at my cute cat! 🐱',
        image: 'https://cataas.com/cat?width=700&height=400',
        user: users[0],
        likes: 12,
        likedByCurrentUser: false,
        comments: [
          {
            id: 1,
            text: 'So cute! 😍',
            user: users[1]
          },
          {
            id: 2,
            text: 'I love cats!',
            user: users[2]
          }
        ]
      },

      {
        id: 2,
        title: 'Lazy Day',
        content: 'My cat is sleeping all day 😴',
        image: 'https://cataas.com/cat/says/lazy?width=700&height=400',
        user: users[1],
        likes: 8,
        likedByCurrentUser: false,
        comments: [
          {
            id: 3,
            text: 'Same 😴',
            user: users[0]
          }
        ]
      },

      {
        id: 3,
        title: 'Cat Adventure',
        content: 'Today my cat went on a little adventure 🐾',
        image: 'https://cataas.com/cat?width=701&height=400',
        user: users[2],
        likes: 5,
        likedByCurrentUser: false,
        comments: []
      }

    ];
  }

  // =========================
  // GET POSTS
  // =========================

  getPosts(): Post[] {
    return this.posts;
  }


  // =========================
  // ADD POST
  // =========================

  addPost(
    title: string,
    content: string,
    image?: string
  ): void {

    const user = this.userService.getUserById(1);

    if (!user) {
      return;
    }

    const newPost: Post = {
      id: Date.now(),
      title: title,
      content: content,

      // Use selected image
      // If no image was selected, use default cat image
      image: image || 'https://cataas.com/cat?width=700&height=400',

      user: user,
      likes: 0,
      likedByCurrentUser: false,
      comments: []
    };

    this.posts.unshift(newPost);
  }


  // =========================
  // DELETE POST
  // =========================

  deletePost(id: number): void {

    this.posts = this.posts.filter(
      post => post.id !== id
    );
  }


  // =========================
  // LIKE
  // =========================

  toggleLike(postId: number): void {

    const post = this.posts.find(
      post => post.id === postId
    );

    if (!post) {
      return;
    }

    if (post.likedByCurrentUser) {

      post.likes--;
      post.likedByCurrentUser = false;

    } else {

      post.likes++;
      post.likedByCurrentUser = true;

    }
  }


  // =========================
  // COMMENT
  // =========================

  addComment(
    postId: number,
    text: string
  ): void {

    const post = this.posts.find(
      post => post.id === postId
    );

    const user = this.userService.getUserById(1);

    if (
      post &&
      user &&
      text.trim()
    ) {

      const comment: Comment = {
        id: Date.now(),
        text: text.trim(),
        user: user
      };

      post.comments.push(comment);
    }
  }

}

