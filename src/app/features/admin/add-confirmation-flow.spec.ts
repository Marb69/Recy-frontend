import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting, TestRequest } from '@angular/common/http/testing';

import { environment } from '../../../environments/environment';
import { ConfirmationModalComponent } from '../../shared/components/confirmation-modal/confirmation-modal.component';
import { MaterialManagement } from './material-management/pages/material-management/material-management';
import { JunkshopManagement } from './junkshop-management/pages/junkshop-management/junkshop-management';
import { PriceManagment } from './price-material-management/pages/price-managment/price-managment';

const MATERIALS_URL = `${environment.apiUrl}/admin/materials`;
const CATEGORIES_URL = `${environment.apiUrl}/admin/material-categories`;
const JUNKSHOPS_URL = `${environment.apiUrl}/admin/junkshops`;
const PRICES_URL = `${environment.apiUrl}/admin/material-prices`;

@Component({
  selector: 'test-material-host',
  template: `<app-confirmation-modal /><app-material-management />`,
  imports: [ConfirmationModalComponent, MaterialManagement],
})
class MaterialHostComponent {}

@Component({
  selector: 'test-junkshop-host',
  template: `<app-confirmation-modal /><app-junkshop-management />`,
  imports: [ConfirmationModalComponent, JunkshopManagement],
})
class JunkshopHostComponent {}

@Component({
  selector: 'test-price-host',
  template: `<app-confirmation-modal /><app-price-managment />`,
  imports: [ConfirmationModalComponent, PriceManagment],
})
class PriceHostComponent {}

function findButton(root: DebugElement, label: string): HTMLButtonElement {
  const match = root
    .queryAll(By.css('button'))
    .find((button) => (button.nativeElement.textContent ?? '').trim().includes(label));

  if (!match) {
    throw new Error(`Expected a button containing "${label}" to exist.`);
  }

  return match.nativeElement as HTMLButtonElement;
}

/** The rendered confirmation overlay (the modal is a direct child of its host). */
function confirmationOverlay(fixture: ComponentFixture<unknown>): DebugElement | null {
  return fixture.debugElement.query(By.css('app-confirmation-modal > div'));
}

function confirmationTitle(fixture: ComponentFixture<unknown>): string | null {
  const title = fixture.debugElement.query(By.css('app-confirmation-modal h2'));
  return title ? (title.nativeElement.textContent ?? '').trim() : null;
}

function postRequests(httpTesting: HttpTestingController): TestRequest[] {
  return httpTesting.match((req) => req.method === 'POST');
}

/** Flushes the list requests every page issues from ngOnInit. */
function flushInitialRequests(
  httpTesting: HttpTestingController,
  urls: string[],
  payloads: Record<string, any>,
): void {
  for (const url of urls) {
    httpTesting.expectOne((req) => req.url === url).flush(payloads[url]);
  }
}

describe('Add confirmation flow', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
  });

  describe('Material Management — Add Material', () => {
    let fixture: ComponentFixture<MaterialHostComponent>;
    let httpTesting: HttpTestingController;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [MaterialHostComponent],
        providers: [provideHttpClient(), provideHttpClientTesting()],
      }).compileComponents();

      httpTesting = TestBed.inject(HttpTestingController);
      fixture = TestBed.createComponent(MaterialHostComponent);
      fixture.detectChanges();
      await fixture.whenStable();

      flushInitialRequests(
        httpTesting,
        [CATEGORIES_URL, MATERIALS_URL],
        {
          [CATEGORIES_URL]: { data: [{ id: 1, name: 'Plastic' }] },
          [MATERIALS_URL]: {
            data: [],
            meta: { current_page: 1, last_page: 1, total: 0, per_page: 10 },
          },
        },
      );
      await fixture.whenStable();

      // Emulate the running app: change detection driven by the scheduler.
      fixture.autoDetectChanges(true);
    });

    it('opens the confirmation modal on Create Material without sending any request', async () => {
      const page = fixture.debugElement.query(By.directive(MaterialManagement))
        .componentInstance as MaterialManagement;

      page.openAddModal();
      await fixture.whenStable();
      page.formData.update((form) => ({ ...form, name: 'Plastic Bottle', category_id: 1 }));
      await fixture.whenStable();

      findButton(fixture.debugElement, 'Create Material').click();
      await fixture.whenStable();

      expect(confirmationTitle(fixture)).toBe('Confirm Add Material?');
      expect(postRequests(httpTesting).length).toBe(0);
    });

    it('closes on Cancel without submitting the form', async () => {
      const page = fixture.debugElement.query(By.directive(MaterialManagement))
        .componentInstance as MaterialManagement;

      page.openAddModal();
      await fixture.whenStable();
      page.formData.update((form) => ({ ...form, name: 'Plastic Bottle', category_id: 1 }));
      await fixture.whenStable();

      findButton(fixture.debugElement, 'Create Material').click();
      await fixture.whenStable();
      expect(confirmationTitle(fixture)).toBe('Confirm Add Material?');

      findButton(fixture.debugElement.query(By.css('app-confirmation-modal')), 'Cancel').click();
      await fixture.whenStable();

      expect(confirmationTitle(fixture)).toBeNull();
      expect(postRequests(httpTesting).length).toBe(0);
    });

    it('submits the create request only after Confirm Add', async () => {
      const page = fixture.debugElement.query(By.directive(MaterialManagement))
        .componentInstance as MaterialManagement;

      page.openAddModal();
      await fixture.whenStable();
      page.formData.update((form) => ({ ...form, name: 'Plastic Bottle', category_id: 1 }));
      await fixture.whenStable();

      findButton(fixture.debugElement, 'Create Material').click();
      await fixture.whenStable();
      expect(postRequests(httpTesting).length).toBe(0);

      findButton(fixture.debugElement.query(By.css('app-confirmation-modal')), 'Confirm Add').click();
      await fixture.whenStable();

      const posts = postRequests(httpTesting);
      expect(posts.length).toBe(1);
      expect(posts[0].request.url).toBe(MATERIALS_URL);

      posts[0].flush({
        message: 'Material created.',
        data: { id: 1, name: 'Plastic Bottle' },
      });
      await fixture.whenStable();
      expect(confirmationTitle(fixture)).toBeNull();
    });
  });

  describe('Junkshop Management — Add Junkshop', () => {
    let fixture: ComponentFixture<JunkshopHostComponent>;
    let httpTesting: HttpTestingController;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [JunkshopHostComponent],
        providers: [provideHttpClient(), provideHttpClientTesting()],
      }).compileComponents();

      httpTesting = TestBed.inject(HttpTestingController);
      fixture = TestBed.createComponent(JunkshopHostComponent);
      fixture.detectChanges();
      await fixture.whenStable();

      flushInitialRequests(httpTesting, [JUNKSHOPS_URL, MATERIALS_URL], {
        [JUNKSHOPS_URL]: {
          data: [],
          meta: { current_page: 1, last_page: 1, total: 0, per_page: 10 },
          summary: { total: 0, active: 0 },
        },
        [MATERIALS_URL]: { data: [] },
      });
      await fixture.whenStable();

      fixture.autoDetectChanges(true);
    });

    it('opens the confirmation modal on Register Junkshop without sending any request', async () => {
      const page = fixture.debugElement.query(By.directive(JunkshopManagement))
        .componentInstance as JunkshopManagement;

      page.openAddModal();
      await fixture.whenStable();
      page.formData.update((form) => ({
        ...form,
        name: 'GreenCycle Junkshop',
        address: 'National Highway, Apokon',
        latitude: 7.448,
        longitude: 125.804,
      }));
      await fixture.whenStable();

      // Scope to the form: the page header has a button with the same label.
      findButton(fixture.debugElement.query(By.css('form')), 'Register Junkshop').click();
      await fixture.whenStable();

      expect(confirmationTitle(fixture)).toBe('Confirm Add Junkshop?');
      expect(postRequests(httpTesting).length).toBe(0);
    });

    it('closes on Cancel without submitting the form', async () => {
      const page = fixture.debugElement.query(By.directive(JunkshopManagement))
        .componentInstance as JunkshopManagement;

      page.openAddModal();
      await fixture.whenStable();
      page.formData.update((form) => ({
        ...form,
        name: 'GreenCycle Junkshop',
        address: 'National Highway, Apokon',
        latitude: 7.448,
        longitude: 125.804,
      }));
      await fixture.whenStable();

      findButton(fixture.debugElement.query(By.css('form')), 'Register Junkshop').click();
      await fixture.whenStable();
      expect(confirmationTitle(fixture)).toBe('Confirm Add Junkshop?');

      findButton(fixture.debugElement.query(By.css('app-confirmation-modal')), 'Cancel').click();
      await fixture.whenStable();

      expect(confirmationTitle(fixture)).toBeNull();
      expect(postRequests(httpTesting).length).toBe(0);
    });

    it('submits the create request only after Confirm Add', async () => {
      const page = fixture.debugElement.query(By.directive(JunkshopManagement))
        .componentInstance as JunkshopManagement;

      page.openAddModal();
      await fixture.whenStable();
      page.formData.update((form) => ({
        ...form,
        name: 'GreenCycle Junkshop',
        address: 'National Highway, Apokon',
        latitude: 7.448,
        longitude: 125.804,
      }));
      await fixture.whenStable();

      findButton(fixture.debugElement.query(By.css('form')), 'Register Junkshop').click();
      await fixture.whenStable();
      expect(postRequests(httpTesting).length).toBe(0);

      findButton(fixture.debugElement.query(By.css('app-confirmation-modal')), 'Confirm Add').click();
      await fixture.whenStable();

      const posts = postRequests(httpTesting);
      expect(posts.length).toBe(1);
      expect(posts[0].request.url).toBe(JUNKSHOPS_URL);

      posts[0].flush({
        message: 'Junkshop created.',
        data: { id: 1, name: 'GreenCycle Junkshop' },
      });
      await fixture.whenStable();
      expect(confirmationTitle(fixture)).toBeNull();
    });
  });

  describe('Buying Price Management — Add Price Record', () => {
    let fixture: ComponentFixture<PriceHostComponent>;
    let httpTesting: HttpTestingController;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [PriceHostComponent],
        providers: [provideHttpClient(), provideHttpClientTesting()],
      }).compileComponents();

      httpTesting = TestBed.inject(HttpTestingController);
      fixture = TestBed.createComponent(PriceHostComponent);
      fixture.detectChanges();
      await fixture.whenStable();

      flushInitialRequests(httpTesting, [PRICES_URL, JUNKSHOPS_URL, MATERIALS_URL], {
        [PRICES_URL]: {
          data: [],
          meta: { current_page: 1, last_page: 1, total: 0, per_page: 10 },
        },
        [JUNKSHOPS_URL]: { data: [] },
        [MATERIALS_URL]: { data: [] },
      });
      await fixture.whenStable();

      fixture.autoDetectChanges(true);
    });

    it('opens the confirmation modal on Create Record without sending any request', async () => {
      const page = fixture.debugElement.query(By.directive(PriceManagment))
        .componentInstance as PriceManagment;

      page.openAddModal();
      await fixture.whenStable();

      findButton(fixture.debugElement, 'Create Record').click();
      await fixture.whenStable();

      expect(confirmationTitle(fixture)).toBe('Confirm Add Price Record?');
      expect(postRequests(httpTesting).length).toBe(0);
    });

    it('closes on Cancel without submitting the form', async () => {
      const page = fixture.debugElement.query(By.directive(PriceManagment))
        .componentInstance as PriceManagment;

      page.openAddModal();
      await fixture.whenStable();

      findButton(fixture.debugElement, 'Create Record').click();
      await fixture.whenStable();
      expect(confirmationTitle(fixture)).toBe('Confirm Add Price Record?');

      findButton(fixture.debugElement.query(By.css('app-confirmation-modal')), 'Cancel').click();
      await fixture.whenStable();

      expect(confirmationTitle(fixture)).toBeNull();
      expect(postRequests(httpTesting).length).toBe(0);
    });

    it('submits the create request only after Confirm Add', async () => {
      const page = fixture.debugElement.query(By.directive(PriceManagment))
        .componentInstance as PriceManagment;

      page.openAddModal();
      await fixture.whenStable();

      findButton(fixture.debugElement, 'Create Record').click();
      await fixture.whenStable();
      expect(postRequests(httpTesting).length).toBe(0);

      findButton(fixture.debugElement.query(By.css('app-confirmation-modal')), 'Confirm Add').click();
      await fixture.whenStable();

      const posts = postRequests(httpTesting);
      expect(posts.length).toBe(1);
      expect(posts[0].request.url).toBe(PRICES_URL);

      posts[0].flush({
        message: 'Price record created.',
        data: { id: 1 },
      });
      await fixture.whenStable();
      expect(confirmationTitle(fixture)).toBeNull();
    });
  });
});
