import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Phone, Mail, MapPin, User, Edit, Eye } from "lucide-react"
import { mockPatients, type Patient } from "@/data/mockData"
import { PatientModal } from "@/components/PatientModal"
import { toast } from "@/hooks/use-toast"

export default function Pacientes() {
  const [searchTerm, setSearchTerm] = useState("")
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.dni.includes(searchTerm) ||
    patient.phone.includes(searchTerm)
  )

  const handleSavePatient = (patientData: any) => {
    if (patientData.id && patients.find(p => p.id === patientData.id)) {
      // Update existing patient
      setPatients(patients.map(p => 
        p.id === patientData.id ? { 
          ...patientData, 
          birthDate: patientData.birthDate.toISOString().split('T')[0],
          lastVisit: new Date().toISOString().split('T')[0]
        } : p
      ))
    } else {
      // Add new patient
      const newPatient: Patient = {
        ...patientData,
        id: Date.now().toString(),
        birthDate: patientData.birthDate.toISOString().split('T')[0],
        lastVisit: new Date().toISOString().split('T')[0],
        treatments: []
      }
      setPatients([newPatient, ...patients])
    }
  }

  const getStatusBadge = (status: Patient['status']) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success text-success-foreground animate-bounce-subtle">Activo</Badge>
      case 'inactive':
        return <Badge variant="secondary">Inactivo</Badge>
      case 'pending':
        return <Badge variant="outline">Pendiente</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Pacientes</h1>
          <p className="text-muted-foreground">Gestiona la información de tus pacientes</p>
        </div>
        <PatientModal
          trigger={
            <Button className="bg-gradient-primary hover:bg-primary-hover animate-bounce-subtle">
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Paciente
            </Button>
          }
          onSave={handleSavePatient}
        />
      </div>

      {/* Search and Filters */}
      <Card className="bg-card shadow-card border-border">
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre, DNI o teléfono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9"
              />
            </div>
            <Button variant="outline">Filtros</Button>
          </div>
        </CardContent>
      </Card>

      {/* Patients Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPatients.map((patient) => (
          <Card key={patient.id} className="bg-card shadow-card border-border hover:shadow-medical transition-all duration-200 cursor-pointer">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{patient.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">DNI: {patient.dni}</p>
                  </div>
                </div>
                {getStatusBadge(patient.status)}
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                {patient.phone}
              </div>
              
              {patient.email && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  {patient.email}
                </div>
              )}
              
              <div className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span className="line-clamp-2">{patient.address}</span>
              </div>

              <div className="pt-2 border-t border-border">
                <div className="flex justify-between text-xs text-muted-foreground mb-2">
                  <span>Última visita:</span>
                  <span>{new Date(patient.lastVisit).toLocaleDateString('es-PE')}</span>
                </div>
                
                {patient.nextAppointment && (
                  <div className="flex justify-between text-xs text-success">
                    <span>Próxima cita:</span>
                    <span>{new Date(patient.nextAppointment).toLocaleDateString('es-PE')}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 hover:scale-105 transition-transform"
                  onClick={() => {
                    toast({
                      title: "Historial médico",
                      description: `Abriendo historial de ${patient.name}`,
                    })
                  }}
                >
                  <Eye className="h-3 w-3 mr-1" />
                  Ver Historial
                </Button>
                <PatientModal
                  patient={patient}
                  trigger={
                    <Button size="sm" variant="outline" className="hover:scale-105 transition-transform">
                      <Edit className="h-3 w-3 mr-1" />
                      Editar
                    </Button>
                  }
                  onSave={handleSavePatient}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPatients.length === 0 && (
        <Card className="bg-card shadow-card border-border">
          <CardContent className="text-center py-12">
            <User className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No se encontraron pacientes</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm ? "Intenta con otros términos de búsqueda" : "Aún no hay pacientes registrados"}
            </p>
            <PatientModal
              trigger={
                <Button className="bg-gradient-primary hover:bg-primary-hover">
                  <Plus className="h-4 w-4 mr-2" />
                  Agregar Primer Paciente
                </Button>
              }
              onSave={handleSavePatient}
            />
          </CardContent>
        </Card>
      )}
    </div>
  )
}