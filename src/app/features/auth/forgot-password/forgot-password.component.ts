import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="mb-8 text-center">
      <div class="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-emerald-100 text-2xl text-emerald-800">✳</div>
      <p class="rl-eyebrow mb-2 text-emerald-600">ACCOUNT RECOVERY</p>
      <h1 class="font-display text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] text-emerald-950 sm:text-[34px]">
        {{ isReset ? 'Choose a new password' : 'Forgot your password?' }}
      </h1>
      <p class="mt-2 text-sm leading-6 text-slate-500">
        {{ isReset ? 'Enter and confirm your new password.' : 'Enter the email address linked to your RecycLens account.' }}
      </p>
    </div>

    <form class="grid gap-3" (ngSubmit)="submit()" novalidate>
      <label for="recovery-email" class="text-sm font-semibold text-slate-700">Email address</label>
      <input id="recovery-email" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" type="email" name="email" [(ngModel)]="email" placeholder="name@example.com" required email [readonly]="isReset" />

      @if (isReset) {
        <label for="recovery-password" class="mt-2 text-sm font-semibold text-slate-700">New password</label>
        <input id="recovery-password" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" type="password" name="password" [(ngModel)]="password" required minlength="8" autocomplete="new-password" />
        <p class="rl-helper text-slate-500">Use at least 8 characters with uppercase and lowercase letters, a number, and a symbol.</p>
        <label for="recovery-confirmation" class="mt-2 text-sm font-semibold text-slate-700">Confirm new password</label>
        <input id="recovery-confirmation" class="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-500/10" type="password" name="password_confirmation" [(ngModel)]="passwordConfirmation" required autocomplete="new-password" />
      }

      @if (error) { <p class="rl-helper text-rose-700" role="alert">{{ error }}</p> }
      @if (message) { <p class="rl-helper text-emerald-700" role="status">{{ message }}</p> }

      <button class="mt-2 min-h-12 rounded-xl bg-emerald-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 disabled:cursor-wait disabled:opacity-60" type="submit" [disabled]="loading || (isReset && !token)">
        {{ loading ? 'Please wait…' : isReset ? 'Reset password' : 'Send reset instructions →' }}
      </button>
    </form>
    <p class="mt-6 text-center"><a class="text-xs font-semibold text-emerald-700 hover:underline" routerLink="/login">← Back to sign in</a></p>
  `,
})
export class ForgotPasswordComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly route = inject(ActivatedRoute);

  email = '';
  token = '';
  password = '';
  passwordConfirmation = '';
  isReset = false;
  loading = false;
  message = '';
  error = '';

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParamMap.get('token') ?? '';
    this.email = this.route.snapshot.queryParamMap.get('email') ?? '';
    this.isReset = this.token.length > 0;
  }

  submit(): void {
    if (this.loading) return;
    this.error = '';
    this.message = '';

    if (!this.email.trim()) {
      this.error = 'Enter your email address.';
      return;
    }
    if (this.isReset && !this.token) {
      this.error = 'This reset link is incomplete. Request a new one.';
      return;
    }
    if (this.isReset && this.password !== this.passwordConfirmation) {
      this.error = 'The passwords do not match.';
      return;
    }
    if (this.isReset && (this.password.length < 8 || this.password.length > 1024)) {
      this.error = 'Your password must be between 8 and 1024 characters.';
      return;
    }
    if (this.isReset && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])/.test(this.password)) {
      this.error = 'Use uppercase and lowercase letters, a number, and a symbol in your password.';
      return;
    }

    this.loading = true;
    const request = this.isReset
      ? this.auth.resetPassword({
          token: this.token,
          email: this.email.trim(),
          password: this.password,
          password_confirmation: this.passwordConfirmation,
        })
      : this.auth.sendPasswordResetLink(this.email.trim());

    request.subscribe({
      next: (response) => {
        this.loading = false;
        this.message = response.message;
        if (this.isReset) {
          this.password = '';
          this.passwordConfirmation = '';
        }
      },
      error: (failure: unknown) => {
        this.loading = false;
        const body = failure instanceof HttpErrorResponse ? failure.error : null;
        const validationMessage = body?.errors && typeof body.errors === 'object'
          ? Object.values(body.errors as Record<string, unknown>)
              .flatMap((messages) => Array.isArray(messages) ? messages : [])
              .find((item): item is string => typeof item === 'string')
          : null;
        this.error = validationMessage
          ?? (typeof body?.message === 'string' ? body.message : 'We could not process your request. Please try again.');
      },
    });
  }
}
