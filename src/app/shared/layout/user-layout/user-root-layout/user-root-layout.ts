import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';

import { AuthService } from '../../../../core/auth/auth.service';
import { RealtimeBroadcastService } from '../../../../core/realtime/realtime-broadcast.service';
import { NotificationContainerComponent } from '../../../components/notification-container/notification-container.component';
import { UserSidebar } from '../../../../features/user/sidebar/user-sidebar';
import { ConfirmationModalComponent } from '../../../components/confirmation-modal/confirmation-modal.component';

@Component({
  selector: 'app-user-root-layout',
  imports: [RouterOutlet, UserSidebar, NotificationContainerComponent, ConfirmationModalComponent],
  templateUrl: './user-root-layout.html',
  styleUrl: './user-root-layout.css',
})
export class UserRootLayout implements OnInit, OnDestroy {
  private readonly auth = inject(AuthService);
  private readonly realtime = inject(RealtimeBroadcastService);
  private currentUserRequest?: Subscription;

  ngOnInit(): void {
    this.currentUserRequest = this.auth.getCurrentUser().subscribe({
      next: (user) => this.realtime.connectToUser(user.id),
      error: () => this.realtime.disconnect(),
    });
  }

  ngOnDestroy(): void {
    this.currentUserRequest?.unsubscribe();
    this.realtime.disconnect();
  }
}
