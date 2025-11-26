'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { authService } from '@/lib/auth';
import { User } from '@/types/product';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setUser(authService.getUser());
  }, [pathname]);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    router.push('/login');
  };

  if (!mounted) return null;

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="text-xl font-bold text-white">
            🛒 ProductStore
          </Link>
          <div className="flex gap-6 items-center">
            <Link href="/" className="text-indigo-100 hover:text-white transition-colors font-medium">
              Productos
            </Link>
            {user?.role === 'ADMIN' && (
              <Link href="/admin" className="text-indigo-100 hover:text-white transition-colors font-medium">
                Admin
              </Link>
            )}
            {user ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-indigo-100">
                  {user.email} ({user.role})
                </span>
                <button
                  onClick={handleLogout}
                  className="text-indigo-100 hover:text-white transition-colors font-medium"
                >
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <div className="flex gap-4">
                <Link
                  href="/login"
                  className="text-indigo-100 hover:text-white transition-colors font-medium"
                >
                  Iniciar Sesión
                </Link>
                <Link
                  href="/register"
                  className="bg-white text-indigo-600 px-4 py-2 rounded-md hover:bg-indigo-50 transition-colors font-semibold"
                >
                  Registrarse
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
