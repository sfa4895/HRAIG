import { useState } from "react"
import { Award, Search, Filter, Calendar, Building } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { useTranslation } from "react-i18next"

export function CertificatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [industryFilter, setIndustryFilter] = useState('')
  const [levelFilter, setLevelFilter] = useState('')
  const { t } = useTranslation()

  const certificates = [
    {
      id: 1,
      name: "Microsoft Certified: Azure Developer Associate",
      organization: "Microsoft Corporation",
      category: "Axborot texnologiyalari",
      level: "Professional",
      validityPeriod: "3 yil",
      applicableOccupations: ["Dasturiy ta'minot ishlab chiqaruvchisi", "Bulut ishlab chiqaruvchisi", "DevOps muhandisi"],
      description: "Microsoft Azure platformasida bulut ilovalar va xizmatlarni ishlab chiqish ko'nikmalarini tasdiqlaydi."
    },
    {
      id: 2,
      name: "Cisco Certified Network Associate (CCNA)",
      organization: "Cisco Systems",
      category: "Axborot texnologiyalari",
      level: "Associate",
      validityPeriod: "3 yil",
      applicableOccupations: ["Tarmoq administratori", "Tarmoq muhandisi", "IT qo'llab-quvvatlash mutaxassisi"],
      description: "Tarmoq asoslari, IP ulanish va tarmoq xavfsizligi bo'yicha bilimlarni namoyish etadi."
    },
    {
      id: 3,
      name: "AutoCAD Certified Professional",
      organization: "Autodesk",
      category: "Muhandislik",
      level: "Professional",
      validityPeriod: "2 yil",
      applicableOccupations: ["CAD dizayner", "Mexanika muhandisi", "Arxitektor"],
      description: "Dizayn va chizmachilik uchun AutoCAD dasturida ilg'or ko'nikmalarni tasdiqlaydi."
    },
    {
      id: 4,
      name: "IATA Travel and Tourism Certificate",
      organization: "Xalqaro havo transporti assotsiatsiyasi",
      category: "Turizm",
      level: "Foundation",
      validityPeriod: "Umrbod",
      applicableOccupations: ["Sayohat agenti", "Turizm menejeri", "Gid"],
      description: "Sayohat sanoati operatsiyalari va qoidalari bo'yicha keng qamrovli bilim beradi."
    },
    {
      id: 5,
      name: "Oracle Database Administrator Certified Professional",
      organization: "Oracle Corporation",
      category: "Axborot texnologiyalari",
      level: "Professional",
      validityPeriod: "Umrbod",
      applicableOccupations: ["Ma'lumotlar bazasi administratori", "Ma'lumotlar tahlilchisi", "Tizim administratori"],
      description: "Oracle ma'lumotlar bazasi boshqaruvi va boshqaruvida ekspertlikni tasdiqlaydi."
    },
    {
      id: 6,
      name: "Project Management Professional (PMP)",
      organization: "Loyiha boshqaruvi instituti",
      category: "Boshqaruv",
      level: "Professional",
      validityPeriod: "3 yil",
      applicableOccupations: ["Loyiha menejeri", "Dastur menejeri", "Jamoa rahbari"],
      description: "Turli sohalarda loyihalarni boshqarish va yo'naltirish qobiliyatini namoyish etadi."
    }
  ]

  const filteredCertificates = certificates.filter(cert => {
    const matchesSearch = !searchQuery ||
      cert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.organization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.applicableOccupations.some(occ => occ.toLowerCase().includes(searchQuery.toLowerCase()))

    const matchesIndustry = !industryFilter || cert.category === industryFilter
    const matchesLevel = !levelFilter || cert.level === levelFilter

    return matchesSearch && matchesIndustry && matchesLevel
  })

  const industries = [...new Set(certificates.map(c => c.category))]
  const levels = [...new Set(certificates.map(c => c.level))]

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Foundation': return 'bg-green-100 text-green-800'
      case 'Associate': return 'bg-blue-100 text-blue-800'
      case 'Professional': return 'bg-purple-100 text-purple-800'
      case 'Expert': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold flex items-center justify-center">
          <Award className="mr-3 h-8 w-8 text-yellow-600" />
          {t('certificates.title')}
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {t('certificates.description')}
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder={t('certificates.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={industryFilter} onValueChange={setIndustryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder={t('certificates.industry')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-industries">{t('certificates.allIndustries')}</SelectItem>
                {industries.map(industry => (
                  <SelectItem key={industry} value={industry}>{industry}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder={t('certificates.level')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-levels">{t('certificates.allLevels')}</SelectItem>
                {levels.map(level => (
                  <SelectItem key={level} value={level}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {filteredCertificates.length} {t('certificates.available')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredCertificates.map((certificate) => (
            <Card key={certificate.id} className="hover:shadow-lg transition-all duration-300 bg-white/80 backdrop-blur-sm hover:-translate-y-1">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <CardTitle className="text-lg text-blue-600">{certificate.name}</CardTitle>
                    <div className="flex items-center text-muted-foreground">
                      <Building className="h-4 w-4 mr-2" />
                      {certificate.organization}
                    </div>
                  </div>
                  <Badge className={getLevelColor(certificate.level)}>
                    {certificate.level}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{certificate.description}</p>

                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-2 text-orange-500" />
                  {t('certificates.validFor')} {certificate.validityPeriod}
                </div>

                <div>
                  <h4 className="font-medium mb-2 text-sm">{t('certificates.category')}:</h4>
                  <Badge variant="outline">{certificate.category}</Badge>
                </div>

                <div>
                  <h4 className="font-medium mb-2 text-sm">{t('certificates.applicableOccupations')}:</h4>
                  <div className="flex flex-wrap gap-1">
                    {certificate.applicableOccupations.map((occupation, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {occupation}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button className="w-full" variant="outline">
                  {t('certificates.learnMore')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCertificates.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Award className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold mb-2">{t('certificates.noCertificates')}</h3>
              <p className="text-muted-foreground">
                {t('certificates.adjustSearch')}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}