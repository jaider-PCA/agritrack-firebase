export type ActivityType = 'Siembra' | 'Riego' | 'Fertilización' | 'Control de Plagas' | 'Cosecha';

export type Activity = {
  id: string;
  type: ActivityType;
  title: string;
  date: Date;
  zone: string;
  notes?: string;
  imageUrl?: string;
  icon: React.ComponentType<{ className?: string }>;
};
