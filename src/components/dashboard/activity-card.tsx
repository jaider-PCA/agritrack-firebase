import Image from "next/image";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type Activity } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  const { title, type, zone, notes, imageUrl, icon: Icon } = activity;

  return (
    <Card className="w-full max-w-2xl transform transition-transform duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <div className="flex items-center gap-4">
          <div className="bg-primary/10 text-primary p-3 rounded-lg">
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <CardTitle className="font-headline">{title}</CardTitle>
              <Badge variant="secondary">{type}</Badge>
            </div>
            <CardDescription className="flex items-center gap-1 mt-1">
              <MapPin className="h-3 w-3" />
              {zone}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {notes && <p className="text-foreground/90 mb-4">{notes}</p>}
        {imageUrl && (
          <div className="mt-4">
            <Image
              src={imageUrl}
              alt={title}
              width={600}
              height={400}
              className="rounded-lg object-cover w-full aspect-video"
              data-ai-hint="agriculture activity"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
