import { RouterProvider, useRouter } from './router';
import { CartProvider } from './cart';
import { ToastProvider } from './toast';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { RestaurantsPage } from './pages/RestaurantsPage';
import { RestaurantDetailPage } from './pages/RestaurantDetailPage';
import { SearchPage } from './pages/SearchPage';
import { OffersPage } from './pages/OffersPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderTrackingPage } from './pages/OrderTrackingPage';
import { ProfilePage } from './pages/ProfilePage';
import { HelpPage } from './pages/HelpPage';
import { AboutPage } from './pages/AboutPage';
import { LoginPage, RegisterPage, ForgotPasswordPage, OtpPage } from './pages/AuthPages';
import { AuthProvider, useAuth } from './auth';
function Routes() {
    const { path } = useRouter();
    const { isAuthenticated } = useAuth();
    const isAuthPage = ['/login', '/register', '/forgot', '/otp'].includes(path);
    let page;
    switch (path) {
        case '/':
            page = <HomePage />;
            break;
        case '/restaurants':
            page = <RestaurantsPage />;
            break;
        case '/restaurant':
            page = <RestaurantDetailPage />;
            break;
        case '/search':
            page = <SearchPage />;
            break;
        case '/offers':
            page = <OffersPage />;
            break;
        case '/cart':
            page = <CartPage />;
            break;
        case '/checkout':
            page = <CheckoutPage />;
            break;
        case '/track':
            page = <OrderTrackingPage />;
            break;
        case '/profile':
            page = isAuthenticated ? <ProfilePage /> : <LoginPage />;
            break;
        case '/help':
            page = <HelpPage />;
            break;
        case '/about':
            page = <AboutPage />;
            break;
        case '/login':
            page = <LoginPage />;
            break;
        case '/register':
            page = <RegisterPage />;
            break;
        case '/forgot':
            page = <ForgotPasswordPage />;
            break;
        case '/otp':
            page = <OtpPage />;
            break;
        default: page = <HomePage />;
    }
    if (isAuthPage) {
        return (<div className="min-h-screen bg-cream-100">
        <Navbar />
        {page}
      </div>);
    }
    return (<div className="min-h-screen bg-cream-100 flex flex-col">
      <Navbar />
      <main className="flex-1">{page}</main>
      <Footer />
    </div>);
}
function App() {
    return (<RouterProvider>
      <AuthProvider>
        <ToastProvider>
          <CartProvider>
            <Routes />
          </CartProvider>
        </ToastProvider>
      </AuthProvider>
    </RouterProvider>);
}
export default App;
