import { Link, useLocation } from "wouter";
import { ShoppingCart, Search, Menu, X, User, Package, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCart } from "@/context/CartContext";
import { useState, useEffect } from "react";
import AccountMenu from "./AccountMenu";

export function Header() {
  const [location, setLocation] = useLocation();
  const { itemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const email = localStorage.getItem("customerEmail");
    setIsLoggedIn(!!email);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("customerToken");
    localStorage.removeItem("customerId");
    localStorage.removeItem("customerEmail");
    localStorage.removeItem("customerName");
    setIsLoggedIn(false);
    setLocation("/");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const searchTerm = encodeURIComponent(searchQuery.trim());
      setSearchQuery("");
      setLocation(`/?search=${searchTerm}`);
    }
  };

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/featured", label: "المنتجات المميزة" },
    { href: "/categories", label: "جميع الفئات" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-orange-600 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="text-white hover:bg-orange-700" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-lg font-medium hover-elevate p-3 rounded-md"
                      data-testid={`link-mobile-${link.label}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            <Link href="/" className="flex items-center gap-2" data-testid="link-logo">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">D</span>
              </div>
              <span className="font-bold text-xl text-white hidden sm:inline">Dhamar Mega Store</span>
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = link.href === "/" 
                ? location === "/" 
                : location.startsWith(link.href);
              return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-bold transition-all px-3 py-2 rounded-md ${
                  isActive 
                    ? "text-white bg-orange-700 shadow-lg" 
                    : "text-gray-100 hover:text-white hover:bg-orange-700/50"
                }`}
                data-testid={`link-nav-${link.label}`}
              >
                {link.label}
              </Link>
            );
            })}
          </nav>

          <form onSubmit={handleSearch} className="flex-1 max-w-md hidden md:flex">
            <div className="relative w-full">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600" />
              <Input
                type="search"
                placeholder="ابحث عن المنتجات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10 w-full rounded-sm"
                data-testid="input-search"
              />
            </div>
          </form>

          <div className="flex items-center gap-2">
            {isLoggedIn && (
              <Link href="/my-orders" data-testid="link-orders">
                <Button variant="ghost" size="icon" className="text-white hover:bg-orange-700" title="طلباتي">
                  <Package className="h-5 w-5" />
                </Button>
              </Link>
            )}
            <Link href="/cart" data-testid="link-cart">
              <Button variant="ghost" size="icon" className="text-white hover:bg-orange-700 relative">
                <ShoppingCart className="h-5 w-5" />
                {itemCount > 0 && (
                  <span
                    className="absolute -top-1 -left-1 h-5 w-5 flex items-center justify-center rounded-full bg-white text-black text-xs font-bold"
                    data-testid="badge-cart-count"
                  >
                    {itemCount}
                  </span>
                )}
              </Button>
            </Link>
            <AccountMenu isLoggedIn={isLoggedIn} onLogout={handleLogout} />
          </div>
        </div>

        <form onSubmit={handleSearch} className="md:hidden pb-3">
          <div className="relative w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600" />
            <Input
              type="search"
              placeholder="ابحث عن المنتجات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10 w-full rounded-sm"
              data-testid="input-search-mobile"
            />
          </div>
        </form>
      </div>
    </header>
  );
}
