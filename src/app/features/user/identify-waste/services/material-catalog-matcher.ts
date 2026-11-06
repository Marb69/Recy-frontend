import { JunkshopMaterial } from '../../find-junkshop/models/junkshop.model';
import { MaterialIdentification } from '../models/identification-result.model';

const MATERIAL_ALIASES: Record<string, string[]> = {
  'pet plastic bottle': ['pet bottle', 'plastic bottle', 'beverage bottle', 'drink bottle'],
  'cardboard': ['cardboard box', 'corrugated cardboard', 'carton box'],
  'aluminum can': ['aluminium can', 'tin can', 'beverage can', 'drink can'],
  'glass bottle': ['glass', 'glass container', 'glass jar'],
  'scrap metal': ['metal scrap', 'metal scraps'],
  'used paper': ['paper', 'waste paper', 'paper waste', 'newspaper', 'office paper'],
  'electronic waste': ['e waste', 'e-waste', 'electronics', 'electronic device'],
  'textile': ['fabric', 'cloth', 'clothing'],
};

/** Resolves model wording to an active catalog entry without inventing catalog IDs. */
export class MaterialCatalogMatcher {
  match(
    prediction: MaterialIdentification,
    catalog: JunkshopMaterial[],
    suggestedSlug: string | null = null,
  ): JunkshopMaterial | null {
    if (prediction.is_uncertain || !prediction.name?.trim()) {
      return null;
    }

    const name = this.normalize(prediction.name);
    const category = this.normalize(prediction.category ?? '');
    const availableMaterials = catalog.filter((material) =>
      Number.isInteger(material.id)
      && material.id > 0
      && material.is_active !== false
      && Boolean(material.name?.trim()),
    );

    const exactMatches = availableMaterials.filter((material) =>
      [material.name, material.slug].some((value) => this.normalize(value) === name),
    );
    if (exactMatches.length === 1) return exactMatches[0];
    if (exactMatches.length > 1) return null;

    const aliasMatches = availableMaterials.filter((material) => {
      const aliases = MATERIAL_ALIASES[this.normalize(material.name)] ?? [];
      return aliases.some((alias) => this.normalize(alias) === name);
    });
    if (aliasMatches.length === 1) return aliasMatches[0];
    if (aliasMatches.length > 1) return null;

    const suggestedMatch = suggestedSlug
      ? availableMaterials.find((material) => this.normalize(material.slug) === this.normalize(suggestedSlug))
      : undefined;
    if (suggestedMatch) return suggestedMatch;

    // A broad model label can use category only when the prediction itself is
    // that category and the catalog has one unambiguous material in it.
    if (category && name === category) {
      const categoryMatches = availableMaterials.filter(
        (material) => this.normalize(material.category ?? '') === category,
      );
      if (categoryMatches.length === 1) return categoryMatches[0];
    }

    return null;
  }

  private normalize(value: string): string {
    return value
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLocaleLowerCase()
      .replace(/&/g, ' and ')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim()
      .replace(/\s+/g, ' ');
  }
}
