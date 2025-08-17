"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Bug, Droplets, FlaskConical, ImagePlus, Wheat, Sprout } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DatePicker } from "@/components/ui/date-picker"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

const formSchema = z.object({
  activityType: z.string(),
  date: z.date({ required_error: "La fecha es obligatoria." }),
  zone: z.string().min(1, "La zona es obligatoria."),
  notes: z.string().optional(),
  image: z.any().optional(),

  // Specific fields
  cropType: z.string().optional(),
  seedQuantity: z.number().optional(),
  waterAmount: z.number().optional(),
  irrigationDuration: z.number().optional(),
  fertilizerType: z.string().optional(),
  fertilizerAmount: z.number().optional(),
  pestType: z.string().optional(),
  pesticideType: z.string().optional(),
  pesticideAmount: z.number().optional(),
  yieldAmount: z.number().optional(),
  yieldQuality: z.string().optional(),
})

export function ActivityForm() {
  const { toast } = useToast()
  const [activeTab, setActiveTab] = useState("Siembra")

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      activityType: "Siembra",
      zone: "",
      notes: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "Actividad Registrada",
      description: `La actividad de ${values.activityType} ha sido guardada exitosamente.`,
    })
    form.reset()
  }

  const activityTabs = [
    { value: "Siembra", label: "Siembra", icon: Sprout },
    { value: "Riego", label: "Riego", icon: Droplets },
    { value: "Fertilización", label: "Fertilización", icon: FlaskConical },
    { value: "Control de Plagas", label: "Control de Plagas", icon: Bug },
    { value: "Cosecha", label: "Cosecha", icon: Wheat },
  ];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Tabs value={activeTab} onValueChange={(value) => {
          setActiveTab(value);
          form.setValue("activityType", value);
        }} className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
            {activityTabs.map(tab => (
              <TabsTrigger key={tab.value} value={tab.value} className="gap-2">
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <Card className="mt-4">
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="date"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fecha de la actividad</FormLabel>
                      <DatePicker date={field.value} setDate={field.onChange} />
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="zone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Campo / Zona</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Seleccionar una zona" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Lote 1 (Norte)">Lote 1 (Norte)</SelectItem>
                          <SelectItem value="Lote 2 (Este)">Lote 2 (Este)</SelectItem>
                          <SelectItem value="Lote 3 (Sur)">Lote 3 (Sur)</SelectItem>
                          <SelectItem value="Invernadero A">Invernadero A</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="mt-6">
                <TabsContent value="Siembra" forceMount className={activeTab === 'Siembra' ? 'block' : 'hidden'}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="cropType" render={({ field }) => ( <FormItem><FormLabel>Tipo de Cultivo</FormLabel><FormControl><Input placeholder="Ej: Maíz, Trigo, Soja" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="seedQuantity" render={({ field }) => ( <FormItem><FormLabel>Cantidad de Semilla (kg/ha)</FormLabel><FormControl><Input type="number" placeholder="Ej: 85" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem> )} />
                  </div>
                </TabsContent>
                <TabsContent value="Riego" forceMount className={activeTab === 'Riego' ? 'block' : 'hidden'}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="waterAmount" render={({ field }) => ( <FormItem><FormLabel>Cantidad de Agua (mm)</FormLabel><FormControl><Input type="number" placeholder="Ej: 20" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="irrigationDuration" render={({ field }) => ( <FormItem><FormLabel>Duración (horas)</FormLabel><FormControl><Input type="number" placeholder="Ej: 4" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem> )} />
                  </div>
                </TabsContent>
                <TabsContent value="Fertilización" forceMount className={activeTab === 'Fertilización' ? 'block' : 'hidden'}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="fertilizerType" render={({ field }) => ( <FormItem><FormLabel>Tipo de Fertilizante</FormLabel><FormControl><Input placeholder="Ej: Urea, Fosfato Diamónico" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="fertilizerAmount" render={({ field }) => ( <FormItem><FormLabel>Cantidad (kg/ha)</FormLabel><FormControl><Input type="number" placeholder="Ej: 150" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem> )} />
                  </div>
                </TabsContent>
                <TabsContent value="Control de Plagas" forceMount className={activeTab === 'Control de Plagas' ? 'block' : 'hidden'}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="pestType" render={({ field }) => ( <FormItem><FormLabel>Plaga Objetivo</FormLabel><FormControl><Input placeholder="Ej: Gusano cogollero" {...field} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="pesticideAmount" render={({ field }) => ( <FormItem><FormLabel>Cantidad de Producto (L/ha)</FormLabel><FormControl><Input type="number" placeholder="Ej: 1.5" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem> )} />
                  </div>
                </TabsContent>
                <TabsContent value="Cosecha" forceMount className={activeTab === 'Cosecha' ? 'block' : 'hidden'}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField control={form.control} name="yieldAmount" render={({ field }) => ( <FormItem><FormLabel>Rendimiento (ton/ha)</FormLabel><FormControl><Input type="number" placeholder="Ej: 10" {...field} onChange={e => field.onChange(e.target.valueAsNumber)} /></FormControl><FormMessage /></FormItem> )} />
                    <FormField control={form.control} name="yieldQuality" render={({ field }) => ( <FormItem><FormLabel>Calidad</FormLabel><FormControl><Input placeholder="Ej: Buena, Regular, Mala" {...field} /></FormControl><FormMessage /></FormItem> )} />
                  </div>
                </TabsContent>
              </div>

              <div className="grid gap-6 mt-6">
                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Notas Adicionales</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Añade cualquier observación relevante..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                    control={form.control}
                    name="image"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Adjuntar Imagen</FormLabel>
                        <FormControl>
                           <div className="flex items-center justify-center w-full">
                              <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted/50">
                                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                      <ImagePlus className="w-8 h-8 mb-4 text-muted-foreground" />
                                      <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold text-primary">Haz clic para subir</span> o arrastra y suelta</p>
                                      <p className="text-xs text-muted-foreground">PNG, JPG or GIF (MAX. 800x400px)</p>
                                  </div>
                                  <Input id="dropzone-file" type="file" className="hidden" onChange={(e) => field.onChange(e.target.files ? e.target.files[0] : null)} />
                              </label>
                          </div> 
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              </div>
            </CardContent>
          </Card>

          <Button type="submit" className="w-full mt-8">Guardar Actividad</Button>
        </Tabs>
      </form>
    </Form>
  )
}
