import { Routes, Route, Navigate, Link, NavLink, useNavigate, useLocation } from 'react-router'
import ProjectDetailPage from './pages/ProjectDetailPage'
import LoginPage from './pages/LoginPage'
import ProjectsPage from './pages/ProjectsPage'
import RegisterPage from './pages/RegisterPage'
import IssueDetailPage from './pages/IssueDetailPage'
import MyIssuesPage from './pages/MyIssuesPage'
import AdminPage from './pages/AdminPage'
import { getCurrentUserRole, getCurrentUserName, isLoggedIn } from './api'   // CHANGED: + getCurrentUserName

function App() {
  const navigate = useNavigate()
  useLocation()
  const loggedIn = isLoggedIn()
  const isAdmin = loggedIn && getCurrentUserRole() === "Admin"
  const userName = loggedIn ? getCurrentUserName() : null   // NEW

  function handleLogout() {
    localStorage.removeItem("token")
    navigate("/login")
  }

  function navClass({ isActive }: { isActive: boolean }) {
    return isActive
      ? "font-semibold text-blue-600"
      : "text-gray-600 hover:text-blue-600"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header bar */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-bold text-gray-900">
            🐞 IssuePortal
          </Link>

          <nav className="flex flex-wrap items-center gap-4 text-sm">
            {loggedIn ? (
              <>
                <NavLink to="/projects" className={navClass}>Projects</NavLink>
                <NavLink to="/my-issues" className={navClass}>My issues</NavLink>
                {isAdmin && <NavLink to="/admin" className={navClass}>Admin</NavLink>}

                {/* NEW: who is logged in */}
                {userName && (
                  <span className="flex items-center gap-2 text-gray-700">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-800">
                      {userName.charAt(0).toUpperCase()}
                    </span>
                    {userName}
                  </span>
                )}

                <button
                  onClick={handleLogout}
                  className="rounded border border-gray-300 px-3 py-1 text-gray-700 hover:bg-gray-100"
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-blue-600">Log in</Link>
                <Link
                  to="/register"
                  className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Page content */}
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Navigate to="/projects" />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route
            path="/projects"
            element={loggedIn ? <ProjectsPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/projects/:id"
            element={loggedIn ? <ProjectDetailPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/issues/:id"
            element={loggedIn ? <IssueDetailPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/my-issues"
            element={loggedIn ? <MyIssuesPage /> : <Navigate to="/login" />}
          />
          <Route
            path="/admin"
            element={isAdmin ? <AdminPage /> : <Navigate to="/projects" />}
          />
        </Routes>
      </main>
    </div>
  )
}

export default App