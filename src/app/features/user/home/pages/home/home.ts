import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MaterialGuideService } from '../../../material-guide/services/material-guide.service';
import { GuideMaterial } from '../../../material-guide/models/material-guide.model';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly materialGuide = inject(MaterialGuideService);
  readonly featuredMaterials = signal<GuideMaterial[]>([]);
  readonly materialsLoading = signal(true);
  readonly materialsError = signal('');

  ngOnInit(): void {
    this.materialGuide.getMaterials({ page: 1, per_page: 4 }).subscribe({
      next: (response) => {
        this.featuredMaterials.set(response.data ?? []);
        this.materialsLoading.set(false);
      },
      error: () => {
        this.materialsError.set('Could not load featured materials right now.');
        this.materialsLoading.set(false);
      },
    });
  }

}
