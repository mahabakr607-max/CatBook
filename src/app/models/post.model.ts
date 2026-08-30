import { User } from './user.model';

export interface Comment {
  id: number;
  text: string;
  user: User;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  image: string;
  user: User;
  comments: Comment[];

  likes: number;
  likedByCurrentUser: boolean;
}