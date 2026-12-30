import * as React from "react"
import { BellIcon, LaptopIcon, ShieldCheckIcon, SmartphoneIcon, UserRoundIcon } from "lucide-react"
import {
  AvatarUpload, Button, ContentCard, EmailField, PageHeader, PasswordField, StackedList, SwitchField, Tabs, TabsContent, TabsList, TabsTrigger, TextField, TextareaField,
} from "@caeher/ui"

const sessions = [
  { id: "1", icon: <LaptopIcon />, title: "Edge en Windows", description: "San Salvador · esta sesión", meta: "Ahora" },
  { id: "2", icon: <SmartphoneIcon />, title: "Safari en iPhone", description: "San Salvador", meta: "Hace 2 días", actions: <Button size="sm" variant="outline">Cerrar<span className="sr-only"> la sesión de Safari en iPhone</span></Button> },
]

export default function SettingsBlock() {
  const [saved, setSaved] = React.useState(false)
  const save = (event: React.FormEvent) => {
    event.preventDefault()
    setSaved(true)
  }
  const footer = (
    <>
      <span role="status" className="mr-auto text-[13px] text-success">{saved && "Cambios guardados"}</span>
      <Button type="submit" size="sm">Guardar cambios</Button>
    </>
  )

  return (
    <div className="@container rounded-xl border border-border-card bg-background">
      <div className="grid gap-6 p-4 @2xl:p-6">
        <PageHeader title="Ajustes" description="Tu cuenta, el acceso y los avisos que recibes." />
        <Tabs defaultValue="perfil" onValueChange={() => setSaved(false)} className="gap-5">
          <TabsList>
            <TabsTrigger value="perfil"><UserRoundIcon /> Perfil</TabsTrigger>
            <TabsTrigger value="seguridad"><ShieldCheckIcon /> Seguridad</TabsTrigger>
            <TabsTrigger value="avisos"><BellIcon /> Avisos</TabsTrigger>
          </TabsList>
          <TabsContent value="perfil">
            <form onSubmit={save} onChange={() => setSaved(false)}>
              <ContentCard title="Perfil" description="Información visible para tu equipo." footer={footer}>
                <div className="grid gap-5">
                  <AvatarUpload />
                  <div className="grid gap-4 @2xl:grid-cols-2">
                    <TextField name="name" label="Nombre" defaultValue="María Reyes" autoComplete="name" required />
                    <TextField name="username" label="Usuario" startAddon="@" defaultValue="mariareyes" autoComplete="username" required />
                  </div>
                  <EmailField name="email" label="Correo electrónico" defaultValue="maria@example.com" hint="Si lo cambias, te pediremos confirmarlo." required />
                  <TextareaField name="bio" label="Biografía" rows={3} maxLength={160} showCount defaultValue="Diseño producto y construyo herramientas." />
                </div>
              </ContentCard>
            </form>
          </TabsContent>
          <TabsContent value="seguridad" className="grid gap-4">
            <form onSubmit={save} onChange={() => setSaved(false)}>
              <ContentCard title="Contraseña" footer={footer}>
                <div className="grid gap-4 @2xl:grid-cols-2">
                  <PasswordField name="current" label="Contraseña actual" required />
                  <PasswordField name="next" label="Contraseña nueva" autoComplete="new-password" minLength={8} hint="Al menos 8 caracteres." required />
                </div>
              </ContentCard>
            </form>
            <ContentCard title="Sesiones abiertas"><StackedList items={sessions} className="-my-2" /></ContentCard>
          </TabsContent>
          <TabsContent value="avisos">
            <form onSubmit={save} onChange={() => setSaved(false)}>
              <ContentCard title="Avisos por correo" footer={footer}>
                <div className="grid gap-5">
                  <SwitchField orientation="row" name="mentions" label="Menciones" hint="Cuando alguien te nombra en un comentario." defaultChecked />
                  <SwitchField orientation="row" name="weekly" label="Resumen semanal" hint="La actividad de tu espacio, cada lunes." defaultChecked />
                  <SwitchField orientation="row" name="product" label="Novedades del producto" hint="Funciones nuevas y cambios importantes." />
                </div>
              </ContentCard>
            </form>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
