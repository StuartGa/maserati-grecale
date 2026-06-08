import { useState } from 'react';
import type { Navigation } from '../types/content';

interface Props {
  navigation: Navigation;
}

export default function MobileMenu({ navigation }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="text-on-primary p-2"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
      >
        <span className="material-symbols-outlined">{open ? 'close' : 'menu'}</span>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="absolute left-0 right-0 top-full bg-primary border-t border-white/10 px-margin-mobile py-6 shadow-whisper"
        >
          <ul className="space-y-4">
            {navigation.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`block text-label-sm tracking-[0.15em] uppercase ${
                    link.active ? 'text-secondary font-bold' : 'text-on-primary'
                  }`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={navigation.cta.href}
            className="mt-6 block w-full text-center bg-on-primary text-primary py-3 rounded-full text-label-sm tracking-[0.15em] uppercase"
            onClick={() => setOpen(false)}
          >
            {navigation.cta.label}
          </a>
        </div>
      )}
    </div>
  );
}
