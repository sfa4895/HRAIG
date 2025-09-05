import { Clock, DollarSign } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { JobRequirement } from "../api/jobs"
import { useState } from "react"
import { JobDetailModal } from "./JobDetailModal"
import { useTranslation } from "react-i18next"

interface JobCardProps {
  job: JobRequirement
}

export function JobCard({ job }: JobCardProps) {
  const [showDetails, setShowDetails] = useState(false)
  const { t } = useTranslation()

  return (
    <>
      <Card className="hover:shadow-md transition-shadow duration-200 bg-white border border-gray-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-gray-900">
            {job.title}
          </CardTitle>
          <div className="flex items-center justify-between">
            <Badge variant="secondary" className="text-xs">
              NQF {job.nqfLevel}
            </Badge>
            {job.salaryRange && (
              <div className="flex items-center text-green-600 text-xs font-medium">
                <DollarSign className="h-3 w-3 mr-1" />
                {(job.salaryRange.min / 1000000).toFixed(1)}M - {(job.salaryRange.max / 1000000).toFixed(1)}M
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="space-y-3 p-4">
          <p className="text-sm text-gray-600 line-clamp-2">
            {job.description}
          </p>

          <div className="flex items-center text-xs text-gray-500">
            <Clock className="h-3 w-3 mr-1" />
            {job.experienceYears} yil tajriba
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Ko'nikmalar:</h4>
            <div className="flex flex-wrap gap-1">
              {job.requiredSkills.slice(0, 3).map((skill, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {job.requiredSkills.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{job.requiredSkills.length - 3}
                </Badge>
              )}
            </div>
          </div>

          {job.certificates.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-1">Sertifikatlar:</h4>
              <div className="flex flex-wrap gap-1">
                {job.certificates.slice(0, 2).map((cert, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {cert}
                  </Badge>
                ))}
                {job.certificates.length > 2 && (
                  <Badge variant="secondary" className="text-xs">
                    +{job.certificates.length - 2}
                  </Badge>
                )}
              </div>
            </div>
          )}

          <div className="border-t pt-3">
            <Button
              onClick={() => setShowDetails(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm"
              size="sm"
            >
              Batafsil ko'rish
            </Button>
          </div>
        </CardContent>
      </Card>

      <JobDetailModal
        job={job}
        isOpen={showDetails}
        onClose={() => setShowDetails(false)}
      />
    </>
  )
}