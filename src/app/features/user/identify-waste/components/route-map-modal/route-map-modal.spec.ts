import { TestBed } from '@angular/core/testing';
import { IdentifyJunkshop } from '../../models/nearby-junkshop.model';
import { RouteMapModal } from './route-map-modal';

describe('RouteMapModal', () => {
  it('emits the selected shop ID so the map destination and route can change', async () => {
    await TestBed.configureTestingModule({ imports: [RouteMapModal] }).compileComponents();
    const fixture = TestBed.createComponent(RouteMapModal);
    const component = fixture.componentInstance;
    const chosen: number[] = [];
    component.selectedShopIdChange.subscribe((id) => chosen.push(id));
    const shop = { id: 17, name: 'Verified Recycler', address: 'Main Street', city: 'Tagum City' } as IdentifyJunkshop;

    component.selectShop(shop);

    expect(chosen).toEqual([17]);
    fixture.destroy();
  });

  it('resolves the selected shop details from the current selection', async () => {
    await TestBed.configureTestingModule({ imports: [RouteMapModal] }).compileComponents();
    const fixture = TestBed.createComponent(RouteMapModal);
    const component = fixture.componentInstance;
    component.shops = [
      { id: 17, name: 'First Recycler', address: 'First Street', city: 'Tagum City' } as IdentifyJunkshop,
      { id: 18, name: 'Second Recycler', address: 'Second Street', city: 'Tagum City' } as IdentifyJunkshop,
    ];
    component.selectedShopId = 17;
    expect(component.selectedShop?.name).toBe('First Recycler');
    component.selectedShopId = 18;
    expect(component.selectedShop?.name).toBe('Second Recycler');
    fixture.destroy();
  });

  it('never reports a road duration of zero minutes', async () => {
    await TestBed.configureTestingModule({ imports: [RouteMapModal] }).compileComponents();
    const fixture = TestBed.createComponent(RouteMapModal);
    const component = fixture.componentInstance;

    expect(component.durationLabel()).toBeNull();

    component.routeDuration.set(45);
    expect(component.durationLabel()).toBe('under a minute');

    component.routeDuration.set(480);
    expect(component.durationLabel()).toBe('about 8 min');

    fixture.destroy();
  });
});
