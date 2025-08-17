import { AppShell } from '@/components/layout/app-shell';
import { ReportsDashboard } from '@/components/reports/reports-dashboard';

export default function ReportsPage() {
  return (
    <AppShell>
      <div className="w-full">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-foreground font-headline">Informes y Análisis</h1>
          <p className="text-muted-foreground mt-1">Visualiza datos clave para optimizar tu producción.</p>
        </header>
        <ReportsDashboard />
      </div>
    </AppShell>
  );
}
