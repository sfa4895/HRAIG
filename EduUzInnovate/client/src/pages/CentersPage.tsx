import { useState } from "react"
import { Building, MapPin, Phone, Mail, Award, Users, Calendar } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Badge } from "../components/ui/badge"
import { Button } from "../components/ui/button"
import { useTranslation } from "react-i18next"

export function CentersPage() {
  const { t } = useTranslation()

  const assessmentCenters = [
    {
      id: 1,
      name: "Toshkent IT malakalarini baholash markazi",
      location: {
        region: "Toshkent",
        address: "IT Park, Amir Temur shoh ko'chasi 108"
      },
      qualifications: ["Dasturiy ta'minot ishlab chiqish", "Tarmoq boshqaruvi", "Ma'lumotlar bazasi boshqaruvi", "Kiberxavfsizlik"],
      contact: {
        phone: "+998 71 300 0101",
        email: "tashkent.it@assessment.uz"
      },
      procedures: [
        "Onlayn ariza berish",
        "Hujjatlarni tekshirish",
        "Amaliy ko'nikmalarni baholash",
        "Og'zaki imtihon",
        "Sertifikat berish"
      ],
      capacity: 200,
      operatingHours: "Dushanba-Juma: 9:00-18:00",
      bookingInfo: "Onlayn bron qilish 24/7 mavjud"
    },
    {
      id: 2,
      name: "Samarqand turizm baholash markazi",
      location: {
        region: "Samarqand",
        address: "Registon maydoni, Turizm majmuasi"
      },
      qualifications: ["Gid-tarjimon", "Mehmonxona boshqaruvi", "Restoran xizmati", "Sayohat agentligi faoliyati"],
      contact: {
        phone: "+998 66 301 0202",
        email: "samarkand.tourism@assessment.uz"
      },
      procedures: [
        "Ariza va to'lov",
        "Til bilish darajasini tekshirish",
        "Madaniy bilimlarni baholash",
        "Amaliy namoyish",
        "Sertifikatlashtirish marosimi"
      ],
      capacity: 150,
      operatingHours: "Dushanba-Shanba: 8:00-17:00",
      bookingInfo: "Oldindan bron qilish talab qilinadi (2 hafta)"
    },
    {
      id: 3,
      name: "Buxoro hunarmandchilik ko'nikmalarini baholash markazi",
      location: {
        region: "Buxoro",
        address: "Tarixiy markaz, Hunarmandlar mahallasi"
      },
      qualifications: ["An'anaviy hunarmandchilik", "To'qimachilik ishlab chiqarish", "Metallga ishlov berish", "Yog'ochga ishlov berish"],
      contact: {
        phone: "+998 65 302 0303",
        email: "bukhara.crafts@assessment.uz"
      },
      procedures: [
        "Portfolio taqdim etish",
        "Ko'nikmalarni namoyish qilish",
        "Sifatni baholash",
        "Usta hunarmandlar tomonidan baholash",
        "Sertifikat berish"
      ],
      capacity: 100,
      operatingHours: "Dushanba-Juma: 9:00-16:00",
      bookingInfo: "Mavsumiy rejalashtirish mavjud"
    },
    {
      id: 4,
      name: "Andijon muhandislik baholash markazi",
      location: {
        region: "Andijon",
        address: "Sanoat zonasi, Texnika kolleji kampusi"
      },
      qualifications: ["Mexanika muhandisligi", "Elektr muhandisligi", "Qurilish muhandisligi", "Avtomobil texnologiyasi"],
      contact: {
        phone: "+998 74 303 0404",
        email: "andijan.engineering@assessment.uz"
      },
      procedures: [
        "Texnik hujjatlarni ko'rib chiqish",
        "Nazariy imtihon",
        "Amaliy loyiha baholash",
        "Xavfsizlik talablariga muvofiqlikni tekshirish",
        "Professional sertifikatlashtirish"
      ],
      capacity: 180,
      operatingHours: "Dushanba-Juma: 8:30-17:30",
      bookingInfo: "Oylik baholash davrlari"
    },
    {
      id: 5,
      name: "Farg'ona qishloq xo'jaligi baholash markazi",
      location: {
        region: "Farg'ona",
        address: "Qishloq xo'jaligi instituti, Tadqiqot kampusi"
      },
      qualifications: ["Qishloq xo'jaligi texnologiyasi", "Oziq-ovqat ishlab chiqarish", "Veterinariya xizmatlari", "Qishloq xo'jaligi boshqaruvi"],
      contact: {
        phone: "+998 73 304 0505",
        email: "fergana.agriculture@assessment.uz"
      },
      procedures: [
        "Dala tajribasini tekshirish",
        "Texnik bilimlar testi",
        "Amaliy ko'nikmalarni baholash",
        "Uskunalar bilan ishlashni baholash",
        "Sertifikat berish"
      ],
      capacity: 120,
      operatingHours: "Dushanba-Juma: 8:00-17:00",
      bookingInfo: "Mavsumiy baholash (Bahor/Kuz)"
    }
  ]

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold flex items-center justify-center">
          <Building className="mr-3 h-8 w-8 text-blue-600" />
          {t('centers.title')}
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          {t('centers.description')}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center bg-gradient-to-br from-blue-50 to-blue-100 border-0 shadow-lg">
          <CardContent className="pt-6">
            <Building className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <h3 className="text-3xl font-bold text-blue-900 mb-2">{assessmentCenters.length}</h3>
            <p className="text-blue-700">{t('centers.assessmentCenters')}</p>
          </CardContent>
        </Card>
        <Card className="text-center bg-gradient-to-br from-green-50 to-green-100 border-0 shadow-lg">
          <CardContent className="pt-6">
            <Award className="h-12 w-12 mx-auto mb-4 text-green-600" />
            <h3 className="text-3xl font-bold text-green-900 mb-2">25+</h3>
            <p className="text-green-700">{t('centers.qualificationTypes')}</p>
          </CardContent>
        </Card>
        <Card className="text-center bg-gradient-to-br from-purple-50 to-purple-100 border-0 shadow-lg">
          <CardContent className="pt-6">
            <Users className="h-12 w-12 mx-auto mb-4 text-purple-600" />
            <h3 className="text-3xl font-bold text-purple-900 mb-2">750</h3>
            <p className="text-purple-700">{t('centers.monthlyCapacity')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Centers List */}
      <div className="grid grid-cols-1 gap-8">
        {assessmentCenters.map((center) => (
          <Card key={center.id} className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl text-blue-600 mb-2">{center.name}</CardTitle>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    {center.location.address}, {center.location.region}
                  </div>
                </div>
                <Badge variant="secondary">
                  <Users className="h-4 w-4 mr-1" />
                  {center.capacity} {t('schools.capacity')}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Award className="h-4 w-4 mr-2 text-yellow-600" />
                      {t('centers.availableQualifications')}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {center.qualifications.map((qualification, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {qualification}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">{t('centers.contactInformation')}</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <Phone className="h-4 w-4 mr-2 text-green-600" />
                        <span className="text-muted-foreground">{center.contact.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-4 w-4 mr-2 text-purple-600" />
                        <span className="text-muted-foreground">{center.contact.email}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                      {t('centers.operatingHours')}
                    </h4>
                    <p className="text-sm text-muted-foreground">{center.operatingHours}</p>
                    <p className="text-sm text-muted-foreground mt-1">{center.bookingInfo}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">{t('centers.assessmentProcedures')}</h4>
                  <ol className="space-y-2">
                    {center.procedures.map((procedure, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-start">
                        <span className="bg-blue-600 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0">
                          {index + 1}
                        </span>
                        {procedure}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="border-t pt-4 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium">{t('councils.region')}:</span> {center.location.region}
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    {t('common.getDirections')}
                  </Button>
                  <Button size="sm">
                    {t('common.bookAssessment')}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}