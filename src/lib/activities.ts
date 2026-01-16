import type { Activity } from './types';
import { PlaceHolderImages } from './placeholder-images';

const activitiesData: Omit<Activity, 'imageUrl' | 'imageHint'>[] = [
  {
    id: '1',
    title: 'Underwater Wonders',
    type: 'coloring',
    ageGroup: '3-5',
    description: 'Dive into a vibrant underwater world! Color in the friendly fish, beautiful coral, and maybe even a hidden treasure chest. Let your imagination swim free.',
  },
  {
    id: '2',
    title: 'Enchanted Forest Adventure',
    type: 'story',
    ageGroup: '6-8',
    description: 'Listen to the tale of Leo and Lila as they discover a magical, glowing forest. What secrets will they uncover among the whispering trees and sparkling streams?',
    audioUrl: '/audio/enchanted-forest.mp3',
  },
  {
    id: '3',
    title: 'Meet the Happy Monsters',
    type: 'emotion',
    ageGroup: '3-5',
    description: 'These monsters aren\'t scary, they\'re happy! Explore what makes each monster joyful and talk about what makes you happy too.',
  },
  {
    id: '4',
    title: 'The Knight and the Dragon',
    type: 'story',
    ageGroup: '6-8',
    description: 'A brave knight sets off on a quest. But is the dragon as fierce as everyone says? A story about courage and unexpected friendship.',
    audioUrl: '/audio/knight-dragon.mp3',
  },
  {
    id: '5',
    title: 'Galaxy Explorer',
    type: 'coloring',
    ageGroup: '6-8',
    description: 'Blast off into outer space! Color your own planets, stars, and a futuristic spaceship. What amazing things will you discover in your own colorful galaxy?',
  },
  {
    id: '6',
    title: 'The Secret Garden',
    type: 'coloring',
    ageGroup: '3-5',
    description: 'Unlock the gate to a secret garden filled with the most beautiful flowers you can imagine. Use your favorite colors to bring it to life.',
  },
  {
    id: '7',
    title: 'Leo the Friendly Lion',
    type: 'story',
    ageGroup: '3-5',
    description: 'Leo the lion loves to help his friends in the jungle. Listen to how he uses kindness to solve problems and make everyone feel included.',
    audioUrl: '/audio/leo-lion.mp3',
  },
  {
    id: '8',
    title: 'A Day of Joy',
    type: 'emotion',
    ageGroup: '3-5',
    description: 'What does joy feel like? Explore different happy moments, from playing in the sun to getting a warm hug. This activity helps identify and celebrate feelings of happiness.',
  },
  {
    id: '9',
    title: 'Finding Calm',
    type: 'emotion',
    ageGroup: '6-8',
    description: 'Sometimes we feel overwhelmed. This activity explores the feeling of calmness. Learn simple ways to find your quiet place, even when things are busy.',
  },
  {
    id: '10',
    title: 'Fun on the Farm',
    type: 'coloring',
    ageGroup: '3-5',
    description: 'It\'s a busy day on the farm! Color the cheerful farmer, the playful pigs, and the clucking chickens. What colors will you choose for your farm animals?',
  },
];

const fullActivitiesData: Activity[] = activitiesData.map(activity => {
  const placeholder = PlaceHolderImages.find(p => p.id === activity.id);
  if (!placeholder) {
    throw new Error(`Could not find placeholder image for activity id: ${activity.id}`);
  }
  return {
    ...activity,
    imageUrl: placeholder.imageUrl,
    imageHint: placeholder.imageHint,
  };
});


// Simulate fetching data from Firestore
export async function getActivities(): Promise<Activity[]> {
  // In a real app, this would be:
  // const snapshot = await getDocs(collection(db, 'activities'));
  // return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Activity));
  return new Promise(resolve => setTimeout(() => resolve(fullActivitiesData), 500));
}

export async function getActivityById(id: string): Promise<Activity | undefined> {
  // In a real app, this would be:
  // const docRef = doc(db, 'activities', id);
  // const docSnap = await getDoc(docRef);
  // return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } as Activity : undefined;
  return new Promise(resolve =>
    setTimeout(() => resolve(fullActivitiesData.find(activity => activity.id === id)), 300)
  );
}
