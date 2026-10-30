import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UserSidebar } from '../../../../features/user/sidebar/user-sidebar';

@Component({
  selector: 'app-user-root-layout',
  imports: [RouterOutlet, UserSidebar],
  templateUrl: './user-root-layout.html',
  styleUrl: './user-root-layout.css',
})
export class UserRootLayout {}
