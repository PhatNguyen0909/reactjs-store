import React, { useState, createContext, useContext } from 'react';
import { Header } from './components/Header';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetail } from './components/ProductDetail';
import { LoginForm } from './components/LoginForm';
import { RegisterForm } from './components/RegisterForm';
import { Cart } from './components/Cart';
import { Checkout } from './components/Checkout';
import { UserProfile } from './components/UserProfile';
import { OrderConfirmation } from './components/OrderConfirmation';
import { Footer } from './components/Footer';

// Types
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  brand: string;
  sizes: number[];
  colors: string[];
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: number;
  selectedColor: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  date: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  shippingAddress: {
    firstName: string;
    lastName: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

// Context
interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  cart: CartItem[];
  setCart: (cart: CartItem[]) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
  previousView: string | null;
  setPreviousView: (view: string | null) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;
  wishlist: string[];
  setWishlist: (wishlist: string[]) => void;
  orders: Order[];
  setOrders: (orders: Order[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentView, setCurrentView] = useState('catalog');
  const [previousView, setPreviousView] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  const contextValue: AppContextType = {
    user,
    setUser,
    cart,
    setCart,
    currentView,
    setCurrentView,
    previousView,
    setPreviousView,
    selectedProduct,
    setSelectedProduct,
    wishlist,
    setWishlist,
    orders,
    setOrders,
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'login':
        return <LoginForm />;
      case 'register':
        return <RegisterForm />;
      case 'cart':
        return <Cart />;
      case 'checkout':
        return <Checkout />;
      case 'product-detail':
        return <ProductDetail />;
      case 'profile':
        return <UserProfile />;
      case 'order-confirmation':
        return <OrderConfirmation />;
      default:
        return <ProductCatalog />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1">
          {renderCurrentView()}
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
}