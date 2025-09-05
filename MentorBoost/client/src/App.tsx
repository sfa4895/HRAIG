import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { ThemeProvider } from "./components/ui/theme-provider"
import { Toaster } from "./components/ui/toaster"
import { Toaster as SonnerToaster } from "sonner"
import { AuthProvider } from "./contexts/AuthContext"
import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { ProtectedRoute } from "./components/ProtectedRoute"
import { Layout } from "./components/Layout"
import { Dashboard } from "./pages/Dashboard"
import { Plan } from "./pages/Plan"
import { Recommendations } from "./pages/Recommendations"
import { Skills } from "./pages/Skills"
import { Mentor } from "./pages/Mentor"
import { Events } from "./pages/Events"
import { Reports } from "./pages/Reports"
import { Settings } from "./pages/Settings"
import { BlankPage } from "./pages/BlankPage"
import './lib/i18n'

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
              <Route path="plan" element={<Plan />} />
              <Route path="recommendations" element={<Recommendations />} />
              <Route path="skills" element={<Skills />} />
              <Route path="mentor" element={<Mentor />} />
              <Route path="events" element={<Events />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="*" element={<BlankPage />} />
          </Routes>
        </Router>
        <Toaster />
        <SonnerToaster position="top-right" />
      </ThemeProvider>
    </AuthProvider>
  )
}

export default App