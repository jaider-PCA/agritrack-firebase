import { AppShell } from '@/components/layout/app-shell';
import { ActivityForm } from '@/components/activity/activity-form';

export default function NewActivityPage() {
  return (
    <AppShell>
      <div className="w-full max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground font-headline">Registrar Nueva Actividad</h1>
          <p className="text-muted-foreground mt-1">Selecciona el tipo de actividad y completa los detalles.</p>
        </header>
        <ActivityForm />
      </div>
    </AppShell>
  );
}
