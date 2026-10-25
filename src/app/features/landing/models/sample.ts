export type SampleKey = 'bottle' | 'jar' | 'can' | 'box';

export interface Sample {
  readonly key: SampleKey;
  readonly label: string;
  readonly image: string;
  readonly alt: string;
  readonly material: string;
  readonly guidance: string;
}
