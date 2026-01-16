import ActivityBrowser from '@/components/activity-browser';
import { getActivities } from '@/lib/activities';

export default async function Home() {
  const activities = await getActivities();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary mb-2">
          Explore Creative Activities
        </h1>
        <p className="text-lg md:text-xl text-foreground/80">
          Find fun and educational activities for your little one.
        </p>
      </div>
      <ActivityBrowser activities={activities} />
    </div>
  );
}
