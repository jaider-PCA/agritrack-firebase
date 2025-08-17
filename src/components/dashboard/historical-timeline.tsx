
"use client";

import { Activity } from "@/lib/types";
import { ActivityCard } from "./activity-card";
import { Bug, Droplets, FlaskConical, Wheat, Sprout } from "lucide-react";
import { useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";

const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'Cosecha',
    title: 'Cosecha de Maíz',
    date: new Date(2024, 6, 20),
    zone: 'Lote 3',
    notes: 'Rendimiento de 10 ton/ha. Humedad del 15%.',
    imageUrl: 'https://placehold.co/600x400.png',
    icon: Wheat,
  },
  {
    id: '2',
    type: 'Control de Plagas',
    title: 'Aplicación de Insecticida',
    date: new Date(2024, 6, 5),
    zone: 'Lote 3',
    notes: 'Control de gusano cogollero con producto biológico.',
    icon: Bug,
  },
  {
    id: '3',
    type: 'Riego',
    title: 'Riego por Goteo',
    date: new Date(2024, 5, 25),
    zone: 'Lote 3',
    notes: 'Se aplicaron 20mm de agua.',
    icon: Droplets,
  },
  {
    id: '4',
    type: 'Fertilización',
    title: 'Fertilización Nitrogenada',
    date: new Date(2024, 5, 10),
    zone: 'Lote 3',
    notes: 'Aplicación de 150kg/ha de Urea.',
    imageUrl: 'https://placehold.co/600x400.png',
    icon: FlaskConical,
  },
  {
    id: '5',
    type: 'Siembra',
    title: 'Siembra de Maíz',
    date: new Date(2024, 4, 15),
    zone: 'Lote 3',
    notes: 'Siembra de híbrido DK-7500 a 85,000 semillas/ha.',
    imageUrl: 'https://placehold.co/600x400.png',
    icon: Sprout,
  },
];


function TimelineItem({ activity }: { activity: Activity }) {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
       <div className="relative grid md:grid-cols-[auto_1fr] md:gap-x-12 mb-12">
        <div className="md:text-right md:pr-12">
          <Skeleton className="h-5 w-32" />
        </div>
        <div className="relative">
          <div className="absolute top-1 -left-[34px] h-4 w-4 rounded-full bg-primary border-4 border-card"></div>
          <Skeleton className="h-48 w-full max-w-2xl" />
        </div>
      </div>
    )
  }

  return (
    <div className="relative grid md:grid-cols-[auto_1fr] md:gap-x-12 mb-12">
      <div className="md:text-right md:pr-12">
        <p className="text-sm text-muted-foreground h-5">
          {activity.date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
      <div className="relative">
        <div className="absolute top-1 -left-[34px] h-4 w-4 rounded-full bg-primary border-4 border-card"></div>
        <ActivityCard activity={activity} />
      </div>
    </div>
  );
}

export function HistoricalTimeline() {
  return (
    <div className="relative pl-6 after:absolute after:inset-y-0 after:w-px after:bg-border after:left-0">
      {mockActivities.map((activity) => (
        <TimelineItem key={activity.id} activity={activity} />
      ))}
    </div>
  );
}
