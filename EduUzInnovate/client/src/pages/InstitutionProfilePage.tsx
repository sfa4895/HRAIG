import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { ArrowLeft, MapPin, Phone, Mail, Globe, Users, TrendingUp, Award, Building } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"
import { Badge } from "../components/ui/badge"
import { Progress } from "../components/ui/progress"
import { getInstitutionById, Institution } from "../api/institutions"
import { useToast } from "../hooks/useToast"

export function InstitutionProfilePage() {
  const { id } = useParams<{ id: string }>()
  const [institution, setInstitution] = useState<Institution | null>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()
  const { t } = useTranslation()

  useEffect(() => {
    const fetchInstitution = async () => {
      if (!id) return

      try {
        console.log('Fetching institution profile for ID:', id)
        const response = await getInstitutionById(id) as { institution: Institution }
        setInstitution(response.institution)
      } catch (error) {
        console.error('Error fetching institution:', error)
        toast({
          title: t('common.error'),
          description: t('common.tryAgain'),
          variant: "destructive"
        })
      } finally {
        setLoading(false)
      }
    }

    fetchInstitution()
  }, [id, toast, t])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="h-64 bg-gray-200 rounded"></div>
          <div className="space-y-4">
            <div className="h-6 bg-gray-200 rounded w-1/2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!institution) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">{t('institutions.noInstitutions')}</h1>
        <Link to="/institutions">
          <Button>{t('common.backToHome')}</Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Back Button */}
      <Link to="/institutions">
        <Button variant="ghost" className="mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {t('nav.institutions')}
        </Button>
      </Link>

      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl mb-2">{institution.name}</CardTitle>
                  <Badge variant="secondary" className="mb-4">{institution.type}</Badge>
                  <div className="space-y-2 text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {institution.location.address}
                    </div>
                    <div className="flex items-center">
                      <Phone className="h-4 w-4 mr-2" />
                      {institution.contact.phone}
                    </div>
                    <div className="flex items-center">
                      <Mail className="h-4 w-4 mr-2" />
                      {institution.contact.email}
                    </div>
                    {institution.contact.website && (
                      <div className="flex items-center">
                        <Globe className="h-4 w-4 mr-2" />
                        <a href={institution.contact.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                          {institution.contact.website}
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardHeader>
            {institution.image && (
              <CardContent>
                <img
                  src={institution.image}
                  alt={institution.name}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </CardContent>
            )}
          </Card>
        </div>

        {/* Stats */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-0">
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <h3 className="text-2xl font-bold text-blue-900">{institution.capacity.toLocaleString()}</h3>
              <p className="text-blue-700">{t('common.totalCapacity')}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-0">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <h3 className="text-2xl font-bold text-green-900">{institution.statistics.employmentRate}%</h3>
              <p className="text-green-700">{t('common.employmentRate')}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-0">
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <h3 className="text-2xl font-bold text-purple-900">{institution.statistics.graduateCount.toLocaleString()}</h3>
              <p className="text-purple-700">{t('common.graduates')}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Detailed Information */}
      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8">
          <TabsTrigger value="general">{t('common.generalInformation')}</TabsTrigger>
          <TabsTrigger value="programs">{t('common.availablePrograms')}</TabsTrigger>
          <TabsTrigger value="staff">{t('common.staffInformation')}</TabsTrigger>
          <TabsTrigger value="facilities">{t('common.facilitiesInfrastructure')}</TabsTrigger>
          <TabsTrigger value="admissions">{t('common.admissionInformation')}</TabsTrigger>
          <TabsTrigger value="employment">{t('common.employmentStatistics')}</TabsTrigger>
          <TabsTrigger value="partners">{t('common.industryPartners')}</TabsTrigger>
          <TabsTrigger value="achievements">{t('common.achievementsRecognition')}</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.generalInformation')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2">{t('common.institutionType')}</h4>
                  <p className="text-muted-foreground">{institution.type}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('common.ownership')}</h4>
                  <p className="text-muted-foreground capitalize">{institution.ownership}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('common.location')}</h4>
                  <p className="text-muted-foreground">
                    {institution.location.district}, {institution.location.region}
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t('common.studentCapacity')}</h4>
                  <p className="text-muted-foreground">{institution.capacity.toLocaleString()} {t('institutions.students')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="programs" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.availablePrograms')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {institution.programs.map((program, index) => (
                  <Card key={index} className="border">
                    <CardContent className="p-4">
                      <h4 className="font-semibold mb-2">{program}</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <p>{t('programs.duration')}: 4 {t('programs.years')}</p>
                        <p>{t('jobs.nqfLevel')}: 6</p>
                        <p>{t('institutions.capacity')}: 50</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staff" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.staffInformation')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-4">{t('common.facultyStatistics')}</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{t('common.phdHolders')}</span>
                        <span>25%</span>
                      </div>
                      <Progress value={25} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{t('common.mastersDegree')}</span>
                        <span>60%</span>
                      </div>
                      <Progress value={60} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{t('common.bachelorsDegree')}</span>
                        <span>15%</span>
                      </div>
                      <Progress value={15} className="h-2" />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">{t('common.leadership')}</h4>
                  <div className="space-y-3">
                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium">Dr. Aziz Karimov</h5>
                      <p className="text-sm text-muted-foreground">{t('common.rector')}</p>
                      <p className="text-sm text-muted-foreground">PhD in Engineering, 20+ {t('common.yearsExperience')}</p>
                    </div>
                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium">Prof. Malika Tashkentova</h5>
                      <p className="text-sm text-muted-foreground">{t('common.viceRector')} {t('common.academicAffairs')}</p>
                      <p className="text-sm text-muted-foreground">PhD in Education, 15+ {t('common.yearsExperience')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="facilities" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.facilitiesInfrastructure')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {institution.facilities.map((facility, index) => (
                  <div key={index} className="flex items-center p-3 border rounded-lg">
                    <Building className="h-5 w-5 mr-3 text-blue-600" />
                    <span>{facility}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="admissions" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.admissionInformation')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">{t('common.admissionRequirements')}</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>O'rta maktab diplomi yoki unga teng hujjat</li>
                  <li>Kirish imtihoni natijalari</li>
                  <li>Tibbiy ma'lumotnoma</li>
                  <li>Shaxsni tasdiqlovchi hujjatlar</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">{t('common.applicationDeadlines')}</h4>
                <p className="text-muted-foreground">Arizalar 1-iyundan 15-avgustgacha qabul qilinadi</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="employment" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.employmentStatistics')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-4">{t('common.employmentRateByYear')}</h4>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>2023</span>
                        <span>85%</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>2022</span>
                        <span>82%</span>
                      </div>
                      <Progress value={82} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>2021</span>
                        <span>78%</span>
                      </div>
                      <Progress value={78} className="h-2" />
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">{t('common.topEmployers')}</h4>
                  <div className="space-y-2">
                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium">UzAuto Motors</h5>
                      <p className="text-sm text-muted-foreground">150+ {t('common.graduatesHired')}</p>
                    </div>
                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium">Uzbekistan Airways</h5>
                      <p className="text-sm text-muted-foreground">80+ {t('common.graduatesHired')}</p>
                    </div>
                    <div className="border rounded-lg p-3">
                      <h5 className="font-medium">EPAM Uzbekistan</h5>
                      <p className="text-sm text-muted-foreground">60+ {t('common.graduatesHired')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="partners" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.industryPartners')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Samsung Electronics</h4>
                  <p className="text-sm text-muted-foreground mb-2">{t('common.technologyPartnership')}</p>
                  <p className="text-sm">{t('common.providesInternship')}</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">General Motors Uzbekistan</h4>
                  <p className="text-sm text-muted-foreground mb-2">{t('common.industrialPartnership')}</p>
                  <p className="text-sm">{t('common.offersTraining')}</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Huawei Technologies</h4>
                  <p className="text-sm text-muted-foreground mb-2">{t('common.ictPartnership')}</p>
                  <p className="text-sm">{t('common.supportsEducation')}</p>
                </div>
                <div className="border rounded-lg p-4">
                  <h4 className="font-semibold mb-2">Artel Electronics</h4>
                  <p className="text-sm text-muted-foreground mb-2">{t('common.manufacturingPartnership')}</p>
                  <p className="text-sm">{t('common.handsOnExperience')}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <Card className="bg-white/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>{t('common.achievementsRecognition')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Award className="h-6 w-6 text-yellow-600 mt-1" />
                    <div>
                      <h4 className="font-semibold">{t('common.bestTechnicalUniversity')} 2023</h4>
                      <p className="text-sm text-muted-foreground">{t('common.awardedByMinistry')}</p>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Award className="h-6 w-6 text-blue-600 mt-1" />
                    <div>
                      <h4 className="font-semibold">{t('common.innovationExcellence')}</h4>
                      <p className="text-sm text-muted-foreground">{t('common.researchContributions')}</p>
                    </div>
                  </div>
                </div>
                <div className="border rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <Award className="h-6 w-6 text-green-600 mt-1" />
                    <div>
                      <h4 className="font-semibold">{t('common.internationalAccreditation')}</h4>
                      <p className="text-sm text-muted-foreground">{t('common.europeanEngineering')}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}