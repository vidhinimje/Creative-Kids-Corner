import { Paintbrush, BookOpenText, Smile, Sparkles } from 'lucide-react';
import type { ActivityType } from '@/lib/types';

export const Icons = {
  Logo: Sparkles,
  Coloring: Paintbrush,
  Story: BookOpenText,
  Emotion: Smile,
};

export function ActivityTypeIcon({ type, className }: { type: ActivityType, className?: string }) {
  const Icon = {
    coloring: Icons.Coloring,
    story: Icons.Story,
    emotion: Icons.Emotion,
  }[type];

  return Icon ? <Icon className={className} /> : null;
}
