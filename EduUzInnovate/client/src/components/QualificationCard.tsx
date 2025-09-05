import { Badge } from "./ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"

interface QualificationCardProps {
  qualification: {
    _id: string
    number: number
    positionName: string
    code: string
    employeeCategory: string
    qualificationLevel: string
    nqfLevel: number
    requirements: string
    educationRequirements: string[]
    level: number
  }
}

export function QualificationCard({ qualification }: QualificationCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200 bg-white border border-gray-200">
      <CardHeader className="pb-3 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold text-gray-900">
            Malaka kartasi
          </CardTitle>
          <Badge variant="secondary" className="text-xs">
            №{qualification.number}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 p-4">
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">Lavozim:</h4>
          <p className="text-sm text-gray-900 font-medium">{qualification.positionName}</p>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div>
            <span className="text-gray-600">Kod:</span>
            <p className="font-mono text-gray-900">{qualification.code}</p>
          </div>
          <div>
            <span className="text-gray-600">NQF:</span>
            <Badge variant="outline" className="ml-1 text-xs">
              {qualification.nqfLevel}
            </Badge>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-1">Xodim toifasi:</h4>
          <p className="text-sm text-gray-900">{qualification.employeeCategory}</p>
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Talablar:</h4>
          <div className="bg-gray-50 p-3 rounded text-xs text-gray-700 max-h-24 overflow-y-auto">
            {qualification.requirements}
          </div>
        </div>

        {qualification.educationRequirements.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-1">Ta'lim talablari:</h4>
            <ul className="text-xs text-gray-600 space-y-1">
              {qualification.educationRequirements.slice(0, 2).map((req, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-blue-500 mr-1">•</span>
                  <span>{req}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t pt-2 flex justify-between items-center">
          <span className="text-xs text-gray-600">Daraja:</span>
          <Badge className="bg-blue-600 text-white text-xs">
            {qualification.level}-daraja
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}