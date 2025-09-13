import React from 'react';
import { useAppContext } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Search, ShoppingCart, User, LogOut } from 'lucide-react';

export function Header() {
  const { user, setUser, cart, currentView, setCurrentView } = useAppContext();

  const handleLogout = () => {
    setUser(null);
    setCurrentView('catalog');
  };

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="cursor-pointer"
            onClick={() => setCurrentView('catalog')}
          >
            <h1 className="text-2xl font-bold text-primary">Nike</h1>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                type="text" 
                placeholder="Search for shoes..." 
                className="pl-10"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center space-x-4">
            {user ? (
              <>
                <span className="hidden md:inline text-sm text-muted-foreground">
                  Welcome, {user.name}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setCurrentView('profile')}
                  title="My Account"
                >
                  <User className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => setCurrentView('login')}
                  className="hidden md:flex"
                >
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
                <Button
                  onClick={() => setCurrentView('register')}
                  className="hidden md:flex"
                >
                  Sign Up
                </Button>
              </>
            )}

            {/* Cart */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentView('cart')}
              className="relative"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartItemCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </nav>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input 
              type="text" 
              placeholder="Search for shoes..." 
              className="pl-10"
            />
          </div>
        </div>

        {/* Mobile Auth Buttons */}
        {!user && (
          <div className="md:hidden mt-4 flex space-x-2">
            <Button
              variant="ghost"
              onClick={() => setCurrentView('login')}
              className="flex-1"
            >
              <User className="h-4 w-4 mr-2" />
              Login
            </Button>
            <Button
              onClick={() => setCurrentView('register')}
              className="flex-1"
            >
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}