export type ActivityType = 'coloring' | 'story' | 'emotion';
export type AgeGroup = '3-5' | '6-8' | '9-12';

export interface Activity {
  id: string;
  title: string;
  type: ActivityType;
  ageGroup: AgeGroup;
  description: string;
  imageUrl: string;
  imageHint: string;
  audioUrl?: string;
}
