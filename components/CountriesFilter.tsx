'use client';

import { Flag, MapPin } from 'lucide-react';

interface CountriesFilterProps {
    countries: string[];
    countryByCountries: Record<string, string[]>;
    selectedCountries: string;
    selectedCountry: string;
    onCountriesChange: (countries: string) => void;
    onCountryChange: (country: string) => void;
}

export default function CountriesFilter({
    countries,
    countryByCountries,
    selectedCountries,
    selectedCountry,
    onCountriesChange,
    onCountryChange,
}: CountriesFilterProps) {
    // Get country options based on selected "Countries" (Ireland/UK)
    const countryOptions = selectedCountries && selectedCountries !== 'All'
        ? countryByCountries[selectedCountries] || []
        : [];

    return (
        <div className="flex items-center gap-2 sm:gap-3">
            {/* Countries Dropdown (Ireland / United Kingdom) */}
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2 min-w-[140px]">
                <label className="text-xs text-orange-50 block mb-1 flex items-center gap-1">
                    <Flag className="w-3 h-3" />
                    Countries
                </label>
                <select
                    value={selectedCountries}
                    onChange={(e) => {
                        onCountriesChange(e.target.value);
                        onCountryChange('All'); // Reset country when countries changes
                    }}
                    className="bg-white text-gray-900 rounded px-2 sm:px-3 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-300 w-full min-h-[36px]"
                >
                    <option value="All">All Countries</option>
                    {countries.map((c) => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>

            {/* Country Dropdown (county/region) - only shown when a specific Countries is selected */}
            {countryOptions.length > 0 && (
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2 min-w-[160px]">
                    <label className="text-xs text-orange-50 block mb-1 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        Country
                    </label>
                    <select
                        value={selectedCountry}
                        onChange={(e) => onCountryChange(e.target.value)}
                        className="bg-white text-gray-900 rounded px-2 sm:px-3 py-1 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-orange-300 w-full min-h-[36px]"
                    >
                        <option value="All">All Regions</option>
                        {countryOptions.map((c) => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>
            )}
        </div>
    );
}
