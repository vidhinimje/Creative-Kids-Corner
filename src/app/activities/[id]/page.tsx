import { getActivityById } from '@/lib/activities';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ActivityTypeIcon } from '@/components/icons';

type Props = {
  params: { id: string };
};

export default async function ActivityDetailPage({ params }: Props) {
  const activity = await getActivityById(params.id);

  if (!activity) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="overflow-hidden shadow-lg">
        <CardHeader className="p-0">
          <div className="relative h-64 md:h-96 w-full">
            <Image
              src={activity.imageUrl}
              alt={activity.title}
              fill
              className="object-cover"
              data-ai-hint={activity.imageHint}
              priority
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-4">
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-2 sm:mb-0">
              {activity.title}
            </h1>
            <div className="flex gap-2 items-center">
              <Badge variant="secondary" className="text-base px-3 py-1">
                Age: {activity.ageGroup} yrs
              </Badge>
              <Badge variant="outline" className="text-base capitalize px-3 py-1 flex items-center gap-2 border-accent text-accent">
                <ActivityTypeIcon type={activity.type} className="h-4 w-4" />
                {activity.type}
              </Badge>
            </div>
          </div>
          <p className="text-lg text-foreground/80 mb-6 max-w-3xl">
            {activity.description}
          </p>

          {activity.audioUrl && (
            <div className="mt-8">
              <h2 className="font-headline text-2xl font-semibold mb-3 text-primary">Listen to the Story</h2>
              <audio controls className="w-full rounded-md shadow-sm bg-secondary p-2">
                <source src={activity.audioUrl} type="audio/mpeg" />
                Your browser does not support the audio element.
              </audio>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
