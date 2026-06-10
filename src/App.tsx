import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Layout from './components/layout/Layout'
import AuthLayout from './components/layout/AuthLayout'
import CartDrawer from './components/layout/CartDrawer'
import AdminLayout from './components/layout/AdminLayout'

import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrdersPage from './pages/OrdersPage'
import JournalPage from './pages/JournalPage'
import ArticleDetailPage from './pages/ArticleDetailPage'
import QuizPage from './pages/QuizPage'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import NotFoundPage from './pages/NotFoundPage'

import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminProductsPage from './pages/admin/AdminProductsPage'
import AdminUsersPage from './pages/admin/AdminUsersPage'
import AdminCategoriesPage from './pages/admin/AdminCategoriesPage'
import AdminTransactionsPage from './pages/admin/AdminTransactionsPage'
import AdminArticlesPage from './pages/admin/AdminArticlesPage'
import AdminReportsPage from './pages/admin/AdminReportsPage'

export default function App() {
  return (
    <BrowserRouter>
      <CartDrawer />

      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />

        <Route
          path="/collection"
          element={
            <Layout>
              <CollectionPage />
            </Layout>
          }
        />

        <Route
          path="/collection/:id"
          element={
            <Layout>
              <ProductDetailPage />
            </Layout>
          }
        />

        <Route
          path="/cart"
          element={
            <Layout>
              <CartPage />
            </Layout>
          }
        />

        {/* No Navbar / Footer */}
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders" element={<OrdersPage />} />

        <Route
          path="/journal"
          element={
            <Layout>
              <JournalPage />
            </Layout>
          }
        />

        <Route
          path="/journal/:slug"
          element={
            <Layout>
              <ArticleDetailPage />
            </Layout>
          }
        />

        <Route
          path="/quiz"
          element={
            <Layout>
              <QuizPage />
            </Layout>
          }
        />

        <Route
          path="/about"
          element={
            <Layout>
              <AboutPage />
            </Layout>
          }
        />

        <Route
          path="/profile"
          element={
            <Layout>
              <ProfilePage />
            </Layout>
          }
        />

        {/* Auth */}
        <Route
          path="/login"
          element={
            <AuthLayout>
              <LoginPage />
            </AuthLayout>
          }
        />

        <Route
          path="/register"
          element={
            <AuthLayout>
              <RegisterPage />
            </AuthLayout>
          }
        />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="products" element={<AdminProductsPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="transactions" element={<AdminTransactionsPage />} />
          <Route path="articles" element={<AdminArticlesPage />} />
          <Route path="reports" element={<AdminReportsPage />} />
        </Route>

        {/* 404 */}
        <Route
          path="*"
          element={
            <Layout>
              <NotFoundPage />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}