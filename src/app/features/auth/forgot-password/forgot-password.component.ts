import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="mb-8 text-center">
      <div
        class="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-100 text-2xl text-emerald-800"
      >
        ✳
      </div>
      <p class="rl-eyebrow mb-2 text-emerald-600">
        ACCOUNT RECOVERY
      </p>
      <h1 class="font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-emerald-950 sm:text-[34px]">
        Forgot your password?
      </h1>
      <p class="mt-2 text-sm leading-6 text-slate-500">
        Enter the email address linked to your RecycLens account.
      </p>
    </div>
    <form class="grid gap-3" (ngSubmit)="submit()">
      <label for="recovery-email" class="text-sm font-semibold text-slate-700">Email address</label
      ><input
        id="recovery-email"
        class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10"
        type="email"
        name="email"
        [(ngModel)]="email"
        placeholder="name@example.com"
        required
      /><button
        class="mt-2 min-h-12 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
        type="submit"
      >
        Send reset instructions →
      </button>
      @if (message) {
        <p class="rl-helper text-emerald-700" role="status">{{ message }}</p>
      }
    </form>
    <p class="mt-6 text-center">
      <a class="text-xs font-semibold text-emerald-700 hover:underline" routerLink="/login"
        >← Back to sign in</a
      >
    </p>
  `,
})
export class ForgotPasswordComponent {
  email = '';
  message = '';
  submit(): void {
    this.message = 'Connect your email service to send password reset instructions.';
  }
}
