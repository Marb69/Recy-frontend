import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  LucideBookOpen,
  LucideCamera,
  LucideCircleDollarSign,
  LucideHouse,
  LucideMapPin,
  LucideScanLine,
  LucideStore,
  LucideWallet,
} from '@lucide/angular';
import { UserProfileMenu } from '../../../components/user-profile-menu/user-profile-menu';

type NavIcon =
  | 'home'
  | 'identify'
  | 'guide'
  | 'junkshops'
  | 'estimator'
  | 'scan';

export interface UserNavItem {
  path: string;
  label: string;
  icon: NavIcon;
  exact?: boolean;
  center?: boolean;
}

@Component({
  selector: 'app-user-sidebar',
  imports: [
    NgTemplateOutlet,
    RouterLink,
    RouterLinkActive,
    LucideBookOpen,
    LucideCamera,
    LucideCircleDollarSign,
    LucideHouse,
    LucideMapPin,
    LucideScanLine,
    LucideStore,
    LucideWallet,
    UserProfileMenu,
  ],
  templateUrl: './user-sidebar.html',
  styleUrl: './user-sidebar.css',
})
export class UserSidebar {
  readonly navItems: UserNavItem[] = [
    { path: '/user/home', label: 'Home', icon: 'home', exact: true },
    { path: '/user/identify', label: 'Identify Waste', icon: 'identify' },
    { path: '/user/directory', label: 'Material Guide', icon: 'guide' },
    { path: '/user/junkshops', label: 'Find Junkshops', icon: 'junkshops' },
    { path: '/user/estimator', label: 'Value Estimator', icon: 'estimator' },
  ];

  /**
   * Mobile order is fixed: two destinations either side of the raised scanner.
   * Paths mirror the desktop nav so no route is duplicated or invented.
   */
  readonly mobileNavItems: UserNavItem[] = [
    { path: '/user/home', label: 'Home', icon: 'home', exact: true },
    { path: '/user/directory', label: 'Guide', icon: 'guide' },
    { path: '/user/identify', label: 'Scan', icon: 'scan', center: true },
    { path: '/user/junkshops', label: 'Junkshops', icon: 'junkshops' },
    { path: '/user/estimator', label: 'Estimator', icon: 'estimator' },
  ];
}
