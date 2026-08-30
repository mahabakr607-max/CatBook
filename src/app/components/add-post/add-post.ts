import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-add-post',
  templateUrl: './add-post.html',
  styleUrl: './add-post.css',
  standalone: false
})
export class AddPostComponent {

  selectedImage: string | null = null;

  constructor(
    private postService: PostService,
    public router: Router
  ) {}

  // =========================
  // SELECT IMAGE
  // =========================

  onFileSelected(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    const file = input.files[0];

    // Make sure it's an image
    if (!file.type.startsWith('image/')) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      this.selectedImage = reader.result as string;
    };

    reader.readAsDataURL(file);
  }

  // =========================
  // REMOVE IMAGE
  // =========================

  removeImage(): void {
    this.selectedImage = null;
  }

  // =========================
  // ADD POST
  // =========================

  addPost(form: NgForm): void {

    if (form.invalid) {
      return;
    }

    this.postService.addPost(
      form.value.title,
      form.value.content,
      this.selectedImage || undefined
    );

    form.resetForm();

    this.selectedImage = null;

    this.router.navigate(['/posts']);
  }
}





