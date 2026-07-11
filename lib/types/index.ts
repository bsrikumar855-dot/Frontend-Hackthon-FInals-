export type Crisis = {
  id: string;
  title: string;
  location: string;
  urgencyTier: 'critical' | 'urgent' | 'ongoing';
  summary: string;
  peopleAffected: number;
  fundGoal: number;
  fundRaised: number;
  verifiedOrg: {
    name: string;
    verifiedDate: string;
    fundAllocation: { label: string; percent: number }[];
  };
  updates: {
    date: string;
    title: string;
    body: string;
    imageUrl?: string;
  }[];
};
