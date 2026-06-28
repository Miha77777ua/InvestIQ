import { Routes, Route, Navigate } from "react-router-dom"
import { Header } from "./components/Header/Header"
import { useAuthStore } from "./store/useAuthStore"
import { HomePage } from "./pages/HomePage/HomePage"
import { LoginPage } from "./pages/LoginPage/LoginPage"
import { StatsPage } from "./pages/StatsPage/StatsPage"
import { ToastContainer } from "react-toastify"

const App = () => {
  const isAuthenticated = useAuthStore(s => s.isAuthenticated);

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={isAuthenticated && <HomePage /> || <Navigate to={"/login"} />} />
          <Route path="/login" element={!isAuthenticated && <LoginPage /> || <Navigate to={"/"} />} />
          <Route path="/stats" element={isAuthenticated && <StatsPage /> || <Navigate to={"/login"} />} />
        </Routes>
      </main>
      <ToastContainer />
    </>
  )
}

export default App
