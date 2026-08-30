import { Component, OnInit } from '@angular/core';
import { Post } from '../../models/post.model';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.html',
  styleUrl: './posts.css',
  standalone: false
})
export class PostsComponent implements OnInit {

  posts: Post[] = [];
  filteredPosts: Post[] = [];

  searchText: string = '';

  likedPosts: { [key: number]: boolean } = {};
  likeCount: { [key: number]: number } = {};
  commentText: { [key: number]: string } = {};

  // =========================
  // SHARE
  // =========================

  showShareModal: boolean = false;
  selectedPost: Post | null = null;
  shareLink: string = '';
  copied: boolean = false;

  constructor(
    private postService: PostService
  ) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  // =========================
  // LOAD POSTS
  // =========================

  loadPosts(): void {

    this.posts = this.postService.getPosts();

    this.filteredPosts = this.posts;

    this.posts.forEach(post => {

      this.likedPosts[post.id] =
        post.likedByCurrentUser;

      this.likeCount[post.id] =
        post.likes;

    });
  }

  // =========================
  // SEARCH
  // =========================

  searchPosts(): void {

    const search =
      this.searchText.trim().toLowerCase();

    if (!search) {
      this.filteredPosts = this.posts;
      return;
    }

    this.filteredPosts = this.posts.filter(post =>
      post.title.toLowerCase().includes(search) ||
      post.content.toLowerCase().includes(search) ||
      post.user.name.toLowerCase().includes(search)
    );
  }

  // =========================
  // DELETE
  // =========================

  deletePost(id: number): void {

    this.postService.deletePost(id);

    this.loadPosts();

    this.searchPosts();
  }

  // =========================
  // LIKE
  // =========================

  toggleLike(postId: number): void {

    this.postService.toggleLike(postId);

    this.loadPosts();

    this.searchPosts();
  }

  // =========================
  // COMMENT
  // =========================

  addComment(postId: number): void {

    const text =
      this.commentText[postId] || '';

    if (!text.trim()) {
      return;
    }

    this.postService.addComment(
      postId,
      text
    );

    this.commentText[postId] = '';

    this.loadPosts();

    this.searchPosts();
  }

  // =========================
  // SHARE POST
  // =========================

  sharePost(post: Post): void {

    this.selectedPost = post;

    this.shareLink =
      window.location.origin +
      '/posts/' +
      post.id;

    this.copied = false;

    this.showShareModal = true;
  }

  // =========================
  // COPY SHARE LINK
  // =========================

  copyShareLink(): void {

    if (!this.shareLink) {
      return;
    }

    if (navigator.clipboard) {

      navigator.clipboard
        .writeText(this.shareLink)
        .then(() => {

          this.copied = true;

        })
        .catch(() => {

          this.copyUsingTextarea();

        });

    } else {

      this.copyUsingTextarea();

    }
  }

  // =========================
  // COPY FALLBACK
  // =========================

  private copyUsingTextarea(): void {

    const textarea =
      document.createElement('textarea');

    textarea.value = this.shareLink;

    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';

    document.body.appendChild(textarea);

    textarea.select();

    try {

      document.execCommand('copy');

      this.copied = true;

    } catch {

      this.copied = false;

    }

    document.body.removeChild(textarea);
  }

  // =========================
  // CLOSE SHARE MODAL
  // =========================

  closeShareModal(): void {

    this.showShareModal = false;

    this.selectedPost = null;

    this.shareLink = '';

    this.copied = false;
  }

}




