import { useState, useEffect } from "react"
import { useSearchParams } from "react-router-dom"
import { Briefcase, Search, Filter } from "lucide-react"
import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Button } from "../components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select"
import { Badge } from "../components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs"
import { JobCard } from "../components/JobCard"
import { getJobRequirements, JobRequirement } from "../api/jobs"
import { useToast } from "../hooks/useToast"

export function JobRequirementsPage() {
  const [searchParams] = useSearchParams()
  const [jobs, setJobs] = useState<JobRequirement[]>([])
  const [filteredJobs, setFilteredJobs] = useState<JobRequirement[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '')
  const [nqfFilter, setNqfFilter] = useState('all-levels')
  const [sortBy, setSortBy] = useState('title')
  const { toast } = useToast()
  const { t, i18n } = useTranslation()

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching job requirements')
        const jobsResponse = await getJobRequirements() as { jobs: JobRequirement[] }
        setJobs(jobsResponse.jobs)
        setFilteredJobs(jobsResponse.jobs)
      } catch (error) {
        console.error('Error fetching data:', error)
        toast({
          title: "Error",
          description: "Failed to load data. Please try again.",
          variant: "destructive"
        })
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [toast, i18n.language])

  useEffect(() => {
    let filteredJobsList = [...jobs]

    if (searchQuery) {
      filteredJobsList = filteredJobsList.filter(job =>
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.requiredSkills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    }

    if (nqfFilter && nqfFilter !== 'all-levels') {
      filteredJobsList = filteredJobsList.filter(job => job.nqfLevel.toString() === nqfFilter)
    }

    switch (sortBy) {
      case 'title':
        filteredJobsList.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'nqfLevel':
        filteredJobsList.sort((a, b) => b.nqfLevel - a.nqfLevel)
        break
      case 'experience':
        filteredJobsList.sort((a, b) => b.experienceYears - a.experienceYears)
        break
    }

    setFilteredJobs(filteredJobsList)
  }, [jobs, searchQuery, nqfFilter, sortBy])

  return (
    <div className="container mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <h1 className="text-2xl font-bold text-gray-900">
          {t('jobs.title')}
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-sm">
          {t('jobs.description')}
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="bg-white shadow-sm border border-gray-200">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder={t('jobs.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 border-gray-300 focus:border-blue-500"
              />
            </div>
            <Select value={nqfFilter} onValueChange={setNqfFilter}>
              <SelectTrigger className="w-full md:w-40 border-gray-300">
                <SelectValue placeholder={t('jobs.nqfLevel')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-levels">{t('jobs.allLevels')}</SelectItem>
                <SelectItem value="1">1-daraja</SelectItem>
                <SelectItem value="2">2-daraja</SelectItem>
                <SelectItem value="3">3-daraja</SelectItem>
                <SelectItem value="4">4-daraja</SelectItem>
                <SelectItem value="5">5-daraja</SelectItem>
                <SelectItem value="6">6-daraja</SelectItem>
                <SelectItem value="7">7-daraja</SelectItem>
                <SelectItem value="8">8-daraja</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-40 border-gray-300">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title">{t('jobs.sortByTitle')}</SelectItem>
                <SelectItem value="nqfLevel">{t('jobs.sortByNQF')}</SelectItem>
                <SelectItem value="experience">{t('jobs.sortByExperience')}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">
            {filteredJobs.length} {t('jobs.found')}
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-5 bg-gray-200 rounded mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded"></div>
                    <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredJobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <Card className="text-center py-8">
            <CardContent>
              <p className="text-gray-500 mb-2">{t('jobs.noJobs')}</p>
              <p className="text-gray-400 text-sm">
                {t('jobs.adjustSearch')}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}