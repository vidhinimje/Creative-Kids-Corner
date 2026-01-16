'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Activity, ActivityType, AgeGroup } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from './ui/button';
import ActivityCard from './activity-card';
import { Skeleton } from './ui/skeleton';

const activityTypes: ActivityType[] = ['coloring', 'story', 'emotion'];
const ageGroups: AgeGroup[] = ['3-5', '6-8', '9-12'];

export default function ActivityBrowser({ activities }: { activities: Activity[] }) {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [ageGroupFilter, setAgeGroupFilter] = useState<string>('all');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      const typeMatch = typeFilter === 'all' || activity.type === typeFilter;
      const ageGroupMatch = ageGroupFilter === 'all' || activity.ageGroup === ageGroupFilter;
      return typeMatch && ageGroupMatch;
    });
  }, [activities, typeFilter, ageGroupFilter]);

  const handleReset = () => {
    setTypeFilter('all');
    setAgeGroupFilter('all');
  };

  return (
    <div>
      <div className="mb-8 flex flex-col sm:flex-row gap-4 justify-center items-center p-4 bg-card rounded-lg shadow-sm border">
        <div className="flex gap-4 items-center">
            <span className="font-semibold">Filter by:</span>
            {isMounted ? (
              <>
                <Select value={typeFilter} onValueChange={setTypeFilter}>
                    <SelectTrigger className="w-[180px] bg-background">
                        <SelectValue placeholder="Activity Type" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Types</SelectItem>
                        {activityTypes.map(type => (
                            <SelectItem key={type} value={type} className="capitalize">{type}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Select value={ageGroupFilter} onValueChange={setAgeGroupFilter}>
                    <SelectTrigger className="w-[180px] bg-background">
                        <SelectValue placeholder="Age Group" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Ages</SelectItem>
                        {ageGroups.map(age => (
                            <SelectItem key={age} value={age}>{age} years</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
              </>
            ) : (
              <>
                <Skeleton className="h-10 w-[180px]" />
                <Skeleton className="h-10 w-[180px]" />
              </>
            )}
        </div>
        {isMounted ? 
            <Button onClick={handleReset} variant="ghost">Reset Filters</Button> :
            <Skeleton className="h-10 w-28" />
        }
      </div>

      {filteredActivities.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredActivities.map(activity => (
            <ActivityCard key={activity.id} activity={activity} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-xl text-foreground/70">No activities found matching your filters.</p>
        </div>
      )}
    </div>
  );
}
