"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Line, LineChart, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from "@/components/ui/chart"
import { Badge } from "../ui/badge"

const waterUsageData = [
  { month: "Ene", "Lote 1": 25, "Lote 2": 30, "Lote 3": 20 },
  { month: "Feb", "Lote 1": 35, "Lote 2": 40, "Lote 3": 30 },
  { month: "Mar", "Lote 1": 45, "Lote 2": 50, "Lote 3": 40 },
  { month: "Abr", "Lote 1": 55, "Lote 2": 60, "Lote 3": 50 },
  { month: "May", "Lote 1": 65, "Lote 2": 70, "Lote 3": 60 },
  { month: "Jun", "Lote 1": 75, "Lote 2": 80, "Lote 3": 70 },
]

const waterUsageChartConfig = {
  "Lote 1": { label: "Lote 1", color: "hsl(var(--chart-1))" },
  "Lote 2": { label: "Lote 2", color: "hsl(var(--chart-2))" },
  "Lote 3": { label: "Lote 3", color: "hsl(var(--chart-3))" },
} satisfies ChartConfig

const activityDistributionData = [
  { activity: "Siembra", count: 8, fill: "var(--color-siembra)" },
  { activity: "Riego", count: 45, fill: "var(--color-riego)" },
  { activity: "Fertilización", count: 20, fill: "var(--color-fertilizacion)" },
  { activity: "Control Plagas", count: 15, fill: "var(--color-plagas)" },
  { activity: "Cosecha", count: 6, fill: "var(--color-cosecha)" },
]

const activityChartConfig = {
  count: { label: "Número de Actividades" },
  siembra: { label: "Siembra", color: "hsl(var(--chart-1))" },
  riego: { label: "Riego", color: "hsl(var(--chart-2))" },
  fertilizacion: { label: "Fertilización", color: "hsl(var(--chart-3))" },
  plagas: { label: "Control Plagas", color: "hsl(var(--chart-4))" },
  cosecha: { label: "Cosecha", color: "hsl(var(--chart-5))" },
} satisfies ChartConfig

export function ReportsDashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Uso de Agua por Lote</CardTitle>
          <CardDescription>Consumo de agua (en mm) en los últimos 6 meses.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={waterUsageChartConfig} className="h-[300px] w-full">
            <LineChart data={waterUsageData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line dataKey="Lote 1" type="monotone" stroke="var(--color-Lote 1)" strokeWidth={2} />
              <Line dataKey="Lote 2" type="monotone" stroke="var(--color-Lote 2)" strokeWidth={2} />
              <Line dataKey="Lote 3" type="monotone" stroke="var(--color-Lote 3)" strokeWidth={2} />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Distribución de Actividades</CardTitle>
          <CardDescription>Total de actividades registradas por tipo.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={activityChartConfig} className="h-[300px] w-full">
            <BarChart data={activityDistributionData} layout="vertical" margin={{ left: 20 }}>
              <CartesianGrid horizontal={false} />
              <YAxis dataKey="activity" type="category" tickLine={false} axisLine={false} />
              <XAxis type="number" hide />
              <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="count" radius={5}>
              </Bar>
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card className="lg:col-span-2">
        <CardHeader>
            <CardTitle>Resumen General</CardTitle>
            <CardDescription>Indicadores clave de la campaña actual.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Rendimiento Promedio</p>
                <p className="text-2xl font-bold text-primary">9.8 <span className="text-lg font-medium text-muted-foreground">ton/ha</span></p>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Actividades Totales</p>
                <p className="text-2xl font-bold text-primary">94</p>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Coste/ha</p>
                <p className="text-2xl font-bold text-primary">$1,250</p>
            </div>
            <div className="bg-muted/50 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">Próxima Actividad</p>
                <div className="text-lg font-bold text-primary mt-1">
                    <Badge>Cosecha - Lote 4</Badge>
                </div>
            </div>
        </CardContent>
    </Card>
    </div>
  )
}
