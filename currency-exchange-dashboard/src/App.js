import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import LoginPage from "./pages/LoginPage"
import RegisterPage from "./pages/RegisterPage"
import DashboardPage from "./pages/DashboardPage"
import ClientsPage from "./pages/ClientsPage"
import TransactionsPage from "./pages/TransactionsPage"
import NewTransactionPage from "./pages/NewTransaction"
import Layout from "./components/Layout"
import ProtectedRoute from "./components/ProtectedRoute"
import ReportsPage from "./pages/ReportsPage"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/" element=
        {
          <ProtectedRoute>
            <Layout>
              <DashboardPage />
            </Layout>
          </ProtectedRoute>

        } 
        />        
        <Route path="/clients" element={
          <ProtectedRoute>
            <Layout>
              <ClientsPage />
            </Layout>
          </ProtectedRoute>
        } 
        />
        <Route path="/transactions" element={
          <ProtectedRoute>

            <Layout>
              <TransactionsPage />
            </Layout>
          </ProtectedRoute>
        } 
        /> 

        <Route path="/transactions/new" element={
          <ProtectedRoute>
            <Layout>
              <NewTransactionPage />
            </Layout>
          </ProtectedRoute>
        }
          /> 

        <Route path="/reports" element={
        <ProtectedRoute>
        <Layout>
        <ReportsPage/>
        </Layout>
        </ProtectedRoute>
        }/>


        </Routes>
    </Router>
  )
}

export default App