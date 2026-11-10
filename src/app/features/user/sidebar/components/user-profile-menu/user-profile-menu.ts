import { Component, Input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideUserRound } from '@lucide/angular';
import { SidebarAccount } from '../../models/sidebar-account.model';

export type ProfileMenuVariant = 'sidebar' | 'header';

@Component({
  selector: 'app-user-profile-menu',
  imports: [NgTemplateOutlet, RouterLink, LucideUserRound],
  templateUrl: './user-profile-menu.html',
  styleUrl: './user-profile-menu.css',
})
export class UserProfileMenu {
  /** 'sidebar' = desktop account link; 'header' = mobile avatar link. */
  @Input({ required: true }) variant: ProfileMenuVariant = 'sidebar';
  @Input({ required: true }) account!: SidebarAccount;

  get avatarInitial(): string {
    return this.account.name.trim().charAt(0).toUpperCase();
  }
}
