import ActivityBrowser from '@/components/activity-browser';
import { getActivities } from '@/lib/activities';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function ParentDashboardPage() {
  const activities = await getActivities();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12 bg-card p-6 rounded-lg shadow-sm border">
        <h1 className="font-headline text-5xl md:text-6xl font-bold text-primary mb-2">
          Welcome, Parent!
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 mb-4">
          Here you can browse all the activities available for your child.
        </p>
        <Button asChild variant="link">
            <Link href="/">Back to Child View</Link>
        </Button>
      </div>
      <ActivityBrowser activities={activities} />
    </div>
  );
}
