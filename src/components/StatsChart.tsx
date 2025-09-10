import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts'

const monthlyData = [
  { name: 'Ene', pacientes: 45, citas: 89, ingresos: 12500 },
  { name: 'Feb', pacientes: 52, citas: 94, ingresos: 14200 },
  { name: 'Mar', pacientes: 48, citas: 87, ingresos: 13800 },
  { name: 'Abr', pacientes: 61, citas: 102, ingresos: 16400 },
  { name: 'May', pacientes: 55, citas: 97, ingresos: 15600 },
  { name: 'Jun', pacientes: 67, citas: 115, ingresos: 18900 }
]

const treatmentData = [
  { name: 'Limpieza', value: 35, color: 'hsl(var(--primary))' },
  { name: 'Ortodoncia', value: 25, color: 'hsl(var(--success))' },
  { name: 'Endodoncia', value: 20, color: 'hsl(var(--accent))' },
  { name: 'Extracción', value: 12, color: 'hsl(var(--muted))' },
  { name: 'Otros', value: 8, color: 'hsl(var(--secondary))' }
]

const weeklyAppointments = [
  { day: 'Lun', citas: 12 },
  { day: 'Mar', citas: 19 },
  { day: 'Mié', citas: 15 },
  { day: 'Jue', citas: 22 },
  { day: 'Vie', citas: 18 },
  { day: 'Sáb', citas: 8 }
]

export function StatsChart() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Monthly Revenue Chart */}
      <Card className="bg-card shadow-card border-border animate-fade-in">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            📈 Ingresos Mensuales (S/)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="name" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
                formatter={(value) => [`S/ ${value.toLocaleString()}`, 'Ingresos']}
              />
              <Bar 
                dataKey="ingresos" 
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Treatment Distribution */}
      <Card className="bg-card shadow-card border-border animate-fade-in">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            🦷 Distribución de Tratamientos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={treatmentData}
                cx="50%"
                cy="50%"
                innerRadius={40}
                outerRadius={90}
                paddingAngle={2}
                dataKey="value"
              >
                {treatmentData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
                formatter={(value) => [`${value}%`, 'Porcentaje']}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-4">
            {treatmentData.map((item, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-muted-foreground">{item.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Weekly Appointments */}
      <Card className="bg-card shadow-card border-border animate-fade-in lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            📅 Citas por Día de la Semana
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={weeklyAppointments}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="day" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }}
                formatter={(value) => [`${value}`, 'Citas']}
              />
              <Line 
                type="monotone" 
                dataKey="citas" 
                stroke="hsl(var(--success))"
                strokeWidth={3}
                dot={{ fill: 'hsl(var(--success))', strokeWidth: 2, r: 6 }}
                activeDot={{ r: 8, stroke: 'hsl(var(--success))', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  )
}