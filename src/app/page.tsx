import { AppShell } from '@/components/layout/app-shell';
import { HistoricalTimeline } from '@/components/dashboard/historical-timeline';

export default function Home() {
  return (
    <AppShell>
      <div className="w-full">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground font-headline">Historial de Actividades</h1>
          <p className="text-muted-foreground mt-1">Un registro cronológico de todas las actividades en tus campos.</p>
        </header>
        <HistoricalTimeline />
      </div>
    </AppShell>
  );
}
