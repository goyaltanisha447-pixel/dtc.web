import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import WhatsAppFloat from './components/WhatsAppFloat';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Details from './pages/Details';
import QuoteForm from './pages/QuoteForm';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Tracking from './pages/Tracking';
import About from './pages/About';
import Admin from './pages/Admin';
import Support from './pages/Support';
import Login from './pages/Login';
import Orders from './pages/Orders';
import Services from './pages/Services';
import BulkOrders from './pages/BulkOrders';
import BecomeASeller from './pages/BecomeASeller';
import BecomeAPartner from './pages/BecomeAPartner';
import { useStore } from './store/useStore';

export default function App() {
  const [pageHistory, setPageHistory] = useState(['home']);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const { userRole } = useStore();

  const currentPage = pageHistory[pageHistory.length - 1] || 'home';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const setCurrentPage = (page) => {
    if (page === 'back') {
      setPageHistory(prev => prev.length <= 1 ? prev : prev.slice(0, -1));
      return;
    }
    setPageHistory(prev => {
      if (page === 'home') return ['home'];
      if (prev[prev.length - 2] === page) return prev.slice(0, -1);
      if (prev[prev.length - 1] === page) return prev;
      return [...prev, page];
    });
  };

  if (!userRole) {
    return <Login setCurrentPage={setCurrentPage} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
      case 'catalog':
        return <Catalog setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
      case 'details':
        return <Details productId={selectedProductId} setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
      case 'quote':
        return <QuoteForm setCurrentPage={setCurrentPage} />;
      case 'services':
        return <Services setCurrentPage={setCurrentPage} />;
      case 'bulk':
        return <BulkOrders setCurrentPage={setCurrentPage} />;
      case 'seller':
        return <BecomeASeller setCurrentPage={setCurrentPage} />;
      case 'partner':
        return <BecomeAPartner setCurrentPage={setCurrentPage} />;
      case 'cart':
        return <Cart setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
      case 'checkout':
        return <Checkout setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
      case 'tracking':
        return <Tracking setCurrentPage={setCurrentPage} />;
      case 'orders':
        return <Orders setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
      case 'about':
        return <About setCurrentPage={setCurrentPage} />;
      case 'admin':
        return userRole === 'admin'
          ? <Admin setCurrentPage={setCurrentPage} />
          : <Home setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
      case 'support':
        return <Support setCurrentPage={setCurrentPage} />;
      default:
        return <Home setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-800 antialiased select-text bg-slate-50">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />
      <main className="flex-grow">{renderPage()}</main>
      <Chatbot setCurrentPage={setCurrentPage} setSelectedProductId={setSelectedProductId} />
      <WhatsAppFloat setCurrentPage={setCurrentPage} />
      <Footer setCurrentPage={setCurrentPage} />
    </div>
  );
}
