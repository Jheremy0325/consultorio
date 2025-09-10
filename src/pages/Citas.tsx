import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar as CalendarIcon, Plus, Clock, User, Stethoscope, CheckCircle, Edit } from "lucide-react"
import { mockAppointments, type Appointment, mockPatients } from "@/data/mockData"
import { AppointmentModal } from "@/components/AppointmentModal"
import { toast } from "@/hooks/use-toast"

export default function Citas() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments)
  
  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'scheduled':
        return 'bg-primary text-primary-foreground'
      case 'completed':
        return 'bg-success text-success-foreground'
      case 'cancelled':
        return 'bg-destructive text-destructive-foreground'
      case 'no-show':
        return 'bg-muted text-muted-foreground'
      default:
        return 'bg-secondary text-secondary-foreground'
    }
  }

  const getStatusText = (status: Appointment['status']) => {
    switch (status) {
      case 'scheduled':
        return 'Programada'
      case 'completed':
        return 'Completada'
      case 'cancelled':
        return 'Cancelada'
      case 'no-show':
        return 'No Asistió'
    }
  }

  const handleSaveAppointment = (appointmentData: any) => {
    const patientName = mockPatients.find(p => p.id === appointmentData.patientId)?.name || 'Paciente'
    
    if (appointmentData.id && appointments.find(a => a.id === appointmentData.id)) {
      // Update existing appointment
      setAppointments(appointments.map(a => 
        a.id === appointmentData.id ? { 
          ...appointmentData,
          patientName,
          date: appointmentData.date.toISOString().split('T')[0],
          status: 'scheduled' as const
        } : a
      ))
    } else {
      // Add new appointment
      const newAppointment: Appointment = {
        ...appointmentData,
        id: Date.now().toString(),
        patientName,
        date: appointmentData.date.toISOString().split('T')[0],
        status: 'scheduled'
      }
      setAppointments([...appointments, newAppointment])
    }
  }

  const handleConfirmAppointment = (appointmentId: string) => {
    setAppointments(appointments.map(apt => 
      apt.id === appointmentId 
        ? { ...apt, status: 'completed' as const }
        : apt
    ))
    toast({
      title: "Cita confirmada",
      description: "El tratamiento ha sido marcado como completado",
    })
  }

  const todayAppointments = appointments.filter(apt => apt.date === '2024-02-10')
  const futureAppointments = appointments.filter(apt => new Date(apt.date) > new Date('2024-02-10'))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Citas</h1>
          <p className="text-muted-foreground">Gestiona las citas y agenda del consultorio</p>
        </div>
        <AppointmentModal
          trigger={
            <Button className="bg-gradient-primary hover:bg-primary-hover animate-bounce-subtle">
              <Plus className="h-4 w-4 mr-2" />
              Nueva Cita
            </Button>
          }
          onSave={handleSaveAppointment}
        />
      </div>

      {/* Today's Schedule */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-primary" />
            Agenda de Hoy - {new Date().toLocaleDateString('es-PE', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {todayAppointments.length > 0 ? (
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg border border-border hover:shadow-medical transition-all duration-200">
                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-primary">{appointment.time}</div>
                      <Clock className="h-4 w-4 mx-auto text-muted-foreground" />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-semibold text-foreground">{appointment.patientName}</h4>
                        <Badge className={getStatusColor(appointment.status)}>
                          {getStatusText(appointment.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Stethoscope className="h-3 w-3" />
                        {appointment.treatment}
                      </p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {appointment.dentist}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <AppointmentModal
                      appointment={appointment}
                      trigger={
                        <Button variant="outline" size="sm" className="hover:scale-105 transition-transform">
                          <Edit className="h-3 w-3 mr-1" />
                          Editar
                        </Button>
                      }
                      onSave={handleSaveAppointment}
                    />
                    <Button 
                      size="sm" 
                      className="bg-success hover:bg-success/90 hover:scale-105 transition-transform"
                      onClick={() => handleConfirmAppointment(appointment.id)}
                      disabled={appointment.status === 'completed'}
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      {appointment.status === 'completed' ? 'Completada' : 'Confirmar'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <CalendarIcon className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No hay citas programadas para hoy</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Upcoming Appointments */}
      <Card className="bg-card shadow-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="h-5 w-5 text-accent" />
            Próximas Citas
          </CardTitle>
        </CardHeader>
        <CardContent>
          {futureAppointments.length > 0 ? (
            <div className="space-y-3">
              {futureAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 bg-accent-light/20 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="text-center min-w-[80px]">
                      <div className="text-sm font-medium text-foreground">
                        {new Date(appointment.date).toLocaleDateString('es-PE', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                      <div className="text-xs text-muted-foreground">{appointment.time}</div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground">{appointment.patientName}</h4>
                        <Badge variant="outline">{appointment.treatment}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{appointment.dentist}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      Editar
                    </Button>
                    <Button variant="outline" size="sm">
                      Contactar
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="h-10 w-10 mx-auto mb-4 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No hay citas futuras programadas</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <AppointmentModal
          trigger={
            <Card className="bg-gradient-primary text-white shadow-medical border-0 hover:scale-[1.02] transition-all duration-200 cursor-pointer">
              <CardContent className="p-6 text-center">
                <Plus className="h-8 w-8 mx-auto mb-2" />
                <h3 className="font-semibold">Agendar Cita</h3>
                <p className="text-xs opacity-90">Nueva cita rápida</p>
              </CardContent>
            </Card>
          }
          onSave={handleSaveAppointment}
        />

        <Card className="bg-gradient-success text-white shadow-success border-0 hover:scale-[1.02] transition-all duration-200 cursor-pointer">
          <CardContent className="p-6 text-center">
            <CalendarIcon className="h-8 w-8 mx-auto mb-2" />
            <h3 className="font-semibold">Ver Calendario</h3>
            <p className="text-xs opacity-90">Vista completa</p>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border hover:shadow-medical transition-all duration-200 cursor-pointer">
          <CardContent className="p-6 text-center">
            <User className="h-8 w-8 mx-auto mb-2 text-accent" />
            <h3 className="font-semibold text-foreground">Lista de Espera</h3>
            <p className="text-xs text-muted-foreground">Gestionar esperas</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}