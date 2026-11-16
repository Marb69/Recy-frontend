import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../../environments/environment';
import { ProfileService } from './profile.service';

describe('ProfileService password update', () => {
  let service: ProfileService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ProfileService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends the current password and confirmed new password to the existing PUT endpoint', () => {
    service.changePassword({
      current_password: 'ExistingPass1!',
      password: 'NewPassw0rd!',
      password_confirmation: 'NewPassw0rd!',
    }).subscribe();

    const request = http.expectOne(`${environment.apiUrl}/auth/password`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      current_password: 'ExistingPass1!',
      password: 'NewPassw0rd!',
      password_confirmation: 'NewPassw0rd!',
    });
    request.flush({ message: 'Password changed successfully.' });
  });
});
