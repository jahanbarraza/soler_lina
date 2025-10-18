import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: {
    default: 'Portafolio de Diseño',
    template: '%s | Portafolio',
  },
  description: 'Galería de diseños organizada por categorías',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased flex flex-col">
        {children}
      </body>
    </html>
  );
}