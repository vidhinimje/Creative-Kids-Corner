import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Activity } from '@/lib/types';
import { ActivityTypeIcon } from './icons';

export default function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <Link href={`/activities/${activity.id}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:border-primary group-hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            <Image
              src={activity.imageUrl}
              alt={activity.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={activity.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="mb-2 flex justify-between items-start">
            <CardTitle className="font-headline text-xl text-primary leading-tight">
              {activity.title}
            </CardTitle>
            <Badge variant="secondary" className="whitespace-nowrap">{activity.ageGroup} yrs</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
             <ActivityTypeIcon type={activity.type} className="h-4 w-4 text-accent" />
            <span className="capitalize">{activity.type}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
