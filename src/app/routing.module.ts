import { NgModule } from '@angular/core';

import {
  RouterModule,
  Routes
} from '@angular/router';
import { LoginComponent } from './components/login/login';
import { PostsComponent } from './components/posts/posts';
import { AddPostComponent } from './components/add-post/add-post';
import { ProfileComponent } from './components/profile/profile';

import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'posts',
    component: PostsComponent,
    canActivate: [AuthGuard]
  },

  {
    path: 'add-post',
    component: AddPostComponent,
    canActivate: [AuthGuard]
  },
  {
  path: 'profile',
  component: ProfileComponent,
  canActivate: [AuthGuard]
},

  {
    path: '**',
    redirectTo: 'login'
  }

];

@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],

  exports: [
    RouterModule
  ]
})
export class AppRoutingModule {

}