import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Layout } from "./components/Layout"
import { BlankPage } from "./pages/BlankPage"
import { Dashboard } from "./pages/Dashboard"
import { Profile } from "./pages/Profile"
import { Jobs } from "./pages/Jobs"
import { Applications } from "./pages/Applications"
import { Skills } from "./pages/Skills"
import { Interview } from "./pages/Interview"
import { Development } from "./pages/Development"
import { Settings } from "./pages/Settings"
import { CompanyProfile } from "./pages/CompanyProfile"
import { JobPostings } from "./pages/JobPostings"
import { CandidateSearch } from "./pages/CandidateSearch"
import { HiringProcess } from "./pages/HiringProcess"
import { Messages } from "./pages/Messages"
import { Reports } from "./pages/Reports"

function App() {
  return (
  <AuthProvider>
    <ThemeProvider defaultTheme="light" storageKey="ui-theme">
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
            <Route index element={<Dashboard />} />
            <Route path="profil" element={<Profile />} />
            <Route path="vakansiyalar" element={<Jobs />} />
            <Route path="arizalarim" element={<Applications />} />
            <Route path="konikmalar" element={<Skills />} />
            <Route path="suhbat" element={<Interview />} />
            <Route path="rivojlanish" element={<Development />} />
            <Route path="sozlamalar" element={<Settings />} />
            <Route path="kompaniya" element={<CompanyProfile />} />
            <Route path="vakansiya-yaratish" element={<JobPostings />} />
            <Route path="nomzod-qidiruvi" element={<CandidateSearch />} />
            <Route path="hiring" element={<HiringProcess />} />
            <Route path="xabarlar" element={<Messages />} />
            <Route path="hisobotlar" element={<Reports />} />
          </Route>
          <Route path="*" element={<BlankPage />} />
        </Routes>
      </Router>
      <Toaster />
    </ThemeProvider>
  </AuthProvider>
  )
}

export default App