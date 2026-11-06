import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { MaterialService } from '../../services/material.service';
import { JunkshopService } from '../../services/junkshop.service';
import { MaterialPriceService } from '../../services/material-price.service';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  let component: Dashboard;
  let fixture: ComponentFixture<Dashboard>;
  const materialService = { getAll: vi.fn(() => of([])) };
  const junkshopService = {
    getDashboardData: vi.fn(() => of({ data: [], summary: { total: 0, active: 0 } })),
  };
  const priceService = { getRecent: vi.fn(() => of({ data: [], meta: { total: 0 } })) };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Dashboard],
      providers: [
        provideRouter([]),
        { provide: MaterialService, useValue: materialService },
        { provide: JunkshopService, useValue: junkshopService },
        { provide: MaterialPriceService, useValue: priceService },
      ],
    }).compileComponents();

    vi.clearAllMocks();
    fixture = TestBed.createComponent(Dashboard);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    fixture.detectChanges();

    expect(component).toBeTruthy();
  });

  it('loads dashboard data once when the page initializes', () => {
    fixture.detectChanges();

    expect(materialService.getAll).toHaveBeenCalledTimes(1);
    expect(junkshopService.getDashboardData).toHaveBeenCalledTimes(1);
    expect(priceService.getRecent).toHaveBeenCalledTimes(1);
    expect(component.materialsLoading).toBe(false);
    expect(component.junkshopsLoading).toBe(false);
    expect(component.pricesLoading).toBe(false);
  });
});
