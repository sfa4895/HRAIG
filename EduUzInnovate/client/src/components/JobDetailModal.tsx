import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogDescription 
} from "./ui/dialog"
import { Badge } from "./ui/badge"
import { Separator } from "./ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card"
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Clock, 
  DollarSign, 
  AlertTriangle,
  Building,
  TrendingUp,
  Users,
  MapPin
} from "lucide-react"
import { JobRequirement } from "../api/jobs"
import { ScrollArea } from "./ui/scroll-area"
import { useTranslation } from "react-i18next"

interface JobDetailModalProps {
  job: JobRequirement
  isOpen: boolean
  onClose: () => void
}

export function JobDetailModal({ job, isOpen, onClose }: JobDetailModalProps) {
  const { t } = useTranslation()

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-blue-600 flex items-center">
            <Briefcase className="h-6 w-6 mr-2" />
            {job.title}
          </DialogTitle>
          <DialogDescription className="text-base">
            {job.description}
          </DialogDescription>
          <div className="flex items-center space-x-4 mt-4">
            <Badge variant="secondary" className="text-sm">
              {t('jobs.nqfLevel')} {job.nqfLevel}
            </Badge>
            <div className="flex items-center text-green-600 font-medium">
              <Clock className="h-4 w-4 mr-1" />
              {job.experienceYears} {t('jobs.yearsExperience')}
            </div>
            {job.salaryRange && (
              <div className="flex items-center text-green-600 font-medium">
                <DollarSign className="h-4 w-4 mr-1" />
                {(job.salaryRange.min / 1000000).toFixed(1)}M - {(job.salaryRange.max / 1000000).toFixed(1)}M {job.salaryRange.currency}
              </div>
            )}
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh] pr-4">
          <Tabs defaultValue="requirements" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="requirements">{t('jobs.requirements')}</TabsTrigger>
              <TabsTrigger value="certificates">{t('jobs.certificates')}</TabsTrigger>
              <TabsTrigger value="conditions">{t('jobs.conditions')}</TabsTrigger>
              <TabsTrigger value="career">{t('jobs.careerPath')}</TabsTrigger>
              <TabsTrigger value="institutions">{t('jobs.relatedInstitutions')}</TabsTrigger>
            </TabsList>

            <TabsContent value="requirements" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-blue-50/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center text-blue-700">
                      <GraduationCap className="h-5 w-5 mr-2" />
                      {t('jobs.educationalRequirements')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {job.detailedRequirements.education.map((req, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-purple-50/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center text-purple-700">
                      <Briefcase className="h-5 w-5 mr-2" />
                      {t('jobs.technicalSkills')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {job.detailedRequirements.technical.map((req, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-green-50/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center text-green-700">
                      <Users className="h-5 w-5 mr-2" />
                      {t('jobs.softSkills')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {job.detailedRequirements.soft.map((req, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="w-2 h-2 bg-green-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card className="bg-orange-50/50">
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg flex items-center text-orange-700">
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      {t('jobs.physicalRequirements')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {job.detailedRequirements.physical.map((req, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="w-2 h-2 bg-orange-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="certificates" className="space-y-6 mt-6">
              <Card className="bg-yellow-50/50">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center text-yellow-700">
                    <Award className="h-6 w-6 mr-2" />
                    {t('jobs.professionalCertificates')}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-3 text-yellow-800">{t('jobs.professionalCertificates')}:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {job.certificates.map((cert, index) => (
                        <div key={index} className="bg-white p-3 rounded-lg border border-yellow-200">
                          <div className="flex items-center">
                            <Award className="h-4 w-4 mr-2 text-yellow-600" />
                            <span className="font-medium">{cert}</span>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {t('jobs.requiredForPractice')}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold mb-3 text-yellow-800">{t('jobs.professionalStandards')}:</h4>
                    <div className="bg-white p-4 rounded-lg border border-yellow-200">
                      <p className="font-medium">{job.professionalStandards}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {t('jobs.mustComplyWithStandards')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="conditions" className="space-y-6 mt-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-blue-50/50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center text-blue-700">
                      <Building className="h-5 w-5 mr-2" />
                      {t('jobs.workingConditions')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {job.workingConditions.map((condition, index) => (
                        <li key={index} className="text-sm flex items-start">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {condition}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                {job.healthRestrictions && job.healthRestrictions.length > 0 && (
                  <Card className="bg-red-50/50">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center text-red-700">
                        <AlertTriangle className="h-5 w-5 mr-2" />
                        {t('jobs.healthRestrictions')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {job.healthRestrictions.map((restriction, index) => (
                          <li key={index} className="text-sm flex items-start">
                            <span className="w-2 h-2 bg-red-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                            {restriction}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </div>

              {job.salaryRange && (
                <Card className="bg-green-50/50">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center text-green-700">
                      <DollarSign className="h-5 w-5 mr-2" />
                      {t('jobs.salaryInformation')}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-700 mb-2">
                        {(job.salaryRange.min / 1000000).toFixed(1)}M - {(job.salaryRange.max / 1000000).toFixed(1)}M {job.salaryRange.currency}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t('jobs.monthlyRange')} {t('jobs.basedOnExperience')}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="career" className="space-y-6 mt-6">
              <Card className="bg-gradient-to-br from-purple-50 to-blue-50">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center text-purple-700">
                    <TrendingUp className="h-6 w-6 mr-2" />
                    {t('jobs.careerProgression')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {job.careerProgression.map((step, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg border border-purple-200">
                        <div className="flex items-start">
                          <div className="bg-purple-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4 flex-shrink-0">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium text-purple-800">{step}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="institutions" className="space-y-6 mt-6">
              <Card className="bg-blue-50/50">
                <CardHeader>
                  <CardTitle className="text-xl flex items-center text-blue-700">
                    <Building className="h-6 w-6 mr-2" />
                    {t('jobs.relatedInstitutions')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    {t('jobs.institutionsOfferPrograms')}
                  </p>
                  <div className="space-y-3">
                    {job.relatedInstitutions.map((institutionId, index) => (
                      <div key={index} className="bg-white p-4 rounded-lg border border-blue-200">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-blue-800">
                              {t('common.institution')} #{institutionId}
                            </h4>
                            <p className="text-sm text-muted-foreground">
                              {t('jobs.offersRelevantPrograms')}
                            </p>
                          </div>
                          <MapPin className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}