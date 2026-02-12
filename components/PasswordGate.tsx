'use client';

import { useState } from 'react';
import Image from 'next/image';

interface PasswordGateProps {
  onAuthenticated: () => void;
  expectedPassword: string;
  clientName: string;
  clientSlug: string;
  clientLogo?: string;
}

export default function PasswordGate({
  onAuthenticated,
  expectedPassword,
  clientName,
  clientSlug,
  clientLogo,
}: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password === expectedPassword) {
      onAuthenticated();
    } else {
      setError('Incorrect password');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        {/* Logos */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <div className="relative w-32 h-16">
            <Image
              src={clientLogo || '/keystone-logo.png'}
              alt={clientName}
              fill
              className="object-contain"
            />
          </div>
          <div className="relative w-32 h-16">
            <Image
              src="/bark-social-logo.png"
              alt="Bark Social"
              fill
              className="object-contain"
            />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">{clientName}</h1>
        <p className="text-gray-600 text-center mb-8">
          Enter the password to access the dashboard
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            placeholder="Enter password"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 mb-4 text-black"
            autoFocus
            suppressHydrationWarning
          />

          {error && (
            <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
          )}

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition-colors"
          >
            Access Dashboard
          </button>
        </form>
      </div>
    </div>
  );
}
