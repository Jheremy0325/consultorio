import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  Users, 
  Calendar, 
  Activity, 
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  BarChart3
} from "lucide-react"
import { dashboardStats, mockAppointments, mockPatients } from "@/data/mockData"
import { StatsChart } from "@/components/StatsChart"

export default function Dashboard() {
  const todayAppointments = mockAppointments.filter(apt => apt.date === '2024-02-10')
  const recentPatients = mockPatients.slice(0, 3)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground">Bienvenido al sistema de gestión odontológica</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Hoy</p>
          <p className="text-lg font-semibold">{new Date().toLocaleDateString('es-PE', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card shadow-card border-border hover:shadow-medical transition-all duration-200 animate-fade-in">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pacientes
            </CardTitle>
            <Users className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{dashboardStats.totalPatients}</div>
            <div className="flex items-center gap-1 text-xs text-success">
              <TrendingUp className="h-3 w-3" />
              +12% desde el mes pasado
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border hover:shadow-success transition-all duration-200 animate-fade-in">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Citas Hoy
            </CardTitle>
            <Calendar className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{dashboardStats.appointmentsToday}</div>
            <div className="text-xs text-muted-foreground">
              {todayAppointments.filter(apt => apt.status === 'scheduled').length} programadas
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border hover:shadow-medical transition-all duration-200 animate-fade-in">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tratamientos
            </CardTitle>
            <Activity className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{dashboardStats.treatmentsCompleted}</div>
            <div className="text-xs text-success">Completados este mes</div>
          </CardContent>
        </Card>

        <Card className="bg-card shadow-card border-border hover:shadow-success transition-all duration-200 animate-fade-in">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Ingresos Mensuales
            </CardTitle>
            <DollarSign className="h-5 w-5 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">S/ {dashboardStats.monthlyRevenue.toLocaleString()}</div>
            <div className="flex items-center gap-1 text-xs text-success">
              <TrendingUp className="h-3 w-3" />
              +8% vs mes anterior
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Appointments */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Citas de Hoy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayAppointments.length > 0 ? (
                todayAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-border">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium text-foreground">{appointment.patientName}</h4>
                        <Badge variant={appointment.status === 'scheduled' ? 'default' : 'secondary'}>
                          {appointment.status === 'scheduled' ? 'Programada' : appointment.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{appointment.treatment}</p>
                      <p className="text-xs text-muted-foreground">Dr. {appointment.dentist}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-foreground">{appointment.time}</div>
                      <Button size="sm" variant="outline" className="mt-1">
                        Ver Detalles
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No hay citas programadas para hoy</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Recent Patients */}
        <Card className="bg-card shadow-card border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-success" />
              Pacientes Recientes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-primary rounded-full flex items-center justify-center">
                      <span className="text-white font-medium text-sm">
                        {patient.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{patient.name}</h4>
                      <p className="text-sm text-muted-foreground">DNI: {patient.dni}</p>
                      <div className="flex items-center gap-2">
                        <Badge variant={patient.status === 'active' ? 'default' : 'secondary'}>
                          {patient.status === 'active' ? 'Activo' : patient.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">Última visita</p>
                    <p className="text-sm font-medium">{new Date(patient.lastVisit).toLocaleDateString('es-PE')}</p>
                    {patient.status === 'active' ? (
                      <CheckCircle className="h-4 w-4 text-success mx-auto mt-1" />
                    ) : (
                      <AlertCircle className="h-4 w-4 text-muted-foreground mx-auto mt-1" />
                    )}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">
              Ver Todos los Pacientes
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Charts */}
      <Card className="bg-card shadow-card border-border animate-fade-in">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Estadísticas y Análisis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <StatsChart />
        </CardContent>
      </Card>
    </div>
  )
}