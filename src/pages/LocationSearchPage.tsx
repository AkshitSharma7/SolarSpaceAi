import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import Button from '../components/common/Button';
import MapPicker from '../components/location/MapPicker';
import { useDebounce } from '../hooks/useDebounce';
import { useGeocodeSearch, useReverseGeocode } from '../hooks/useGeocode';
import { useLocationState } from '../hooks/useLocation';

const INITIAL_CENTER: [number, number] = [37.7749, -122.4194]; // Default to SF or a global view

const LocationSearchPage: React.FC = () => {
  const navigate = useNavigate();
  const { location, setLocation } = useLocationState();
  
  const [searchInput, setSearchInput] = useState('');
  const debouncedSearch = useDebounce(searchInput, 500);
  
  const [mapCenter, setMapCenter] = useState<[number, number]>(
    location ? [location.lat, location.lon] : INITIAL_CENTER
  );
  
  const [clickedPos, setClickedPos] = useState<[number, number] | null>(null);

  // Search by text
  const { data: searchResults, isLoading: isSearching } = useGeocodeSearch(debouncedSearch);
  
  // Reverse geocode when map is clicked
  const { data: reverseResult, isLoading: isReversing } = useReverseGeocode(
    clickedPos ? clickedPos[0] : null,
    clickedPos ? clickedPos[1] : null
  );

  useEffect(() => {
    if (reverseResult) {
      setLocation({
        lat: parseFloat(reverseResult.lat),
        lon: parseFloat(reverseResult.lon),
        displayName: reverseResult.display_name
      });
      setMapCenter([parseFloat(reverseResult.lat), parseFloat(reverseResult.lon)]);
    }
  }, [reverseResult, setLocation]);

  const handleSelectSearchResult = (result: any) => {
    const lat = parseFloat(result.lat);
    const lon = parseFloat(result.lon);
    
    setLocation({
      lat,
      lon,
      displayName: result.display_name,
      boundingBox: result.boundingbox
    });
    setMapCenter([lat, lon]);
    setClickedPos([lat, lon]);
    setSearchInput(''); // clear search after selection
  };

  const handleMapClick = (lat: number, lon: number) => {
    setClickedPos([lat, lon]);
    // The useReverseGeocode hook will automatically fetch the name and update the location
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-4 sm:p-8 flex flex-col items-center">
      <div className="w-full max-w-5xl space-y-8">
        
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-bold">Select Your Location</h2>
          <p className="text-gray-400">Search for an address or drop a pin on the map</p>
        </div>

        <div className="bg-[#242424] border border-gray-800 p-6 rounded-2xl shadow-xl space-y-6">
          
          {/* Search Box */}
          <div className="relative z-10">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for a city, address, or coordinate..." 
                className="w-full bg-[#1a1a1a] text-white pl-12 pr-4 py-4 rounded-xl border border-gray-700 focus:border-solar-500 focus:ring-1 focus:ring-solar-500 transition-colors outline-none"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              {isSearching && (
                <div className="absolute right-4 w-5 h-5 border-2 border-solar-500 border-t-transparent rounded-full animate-spin" />
              )}
            </div>
            
            {/* Search Results Dropdown */}
            {debouncedSearch && searchResults && searchResults.length > 0 && searchInput && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-gray-700 rounded-xl overflow-hidden shadow-2xl">
                {searchResults.map((result) => (
                  <button
                    key={result.place_id}
                    className="w-full text-left px-4 py-3 hover:bg-gray-800 transition-colors border-b border-gray-800 last:border-0 flex items-start space-x-3"
                    onClick={() => handleSelectSearchResult(result)}
                  >
                    <MapPin className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">{result.display_name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Current Selection Display */}
          <div className="min-h-16 flex items-center justify-between p-4 bg-[#1a1a1a] rounded-xl border border-gray-700">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-solar-500/10 rounded-lg">
                <MapPin className="w-6 h-6 text-solar-500" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Selected Location</p>
                {isReversing ? (
                  <p className="text-white animate-pulse">Resolving location name...</p>
                ) : location ? (
                  <p className="text-white font-semibold break-words max-w-[200px] sm:max-w-md text-sm sm:text-base" title={location.displayName}>
                    {location.displayName}
                  </p>
                ) : (
                  <p className="text-gray-500 italic">No location selected</p>
                )}
              </div>
            </div>
            
            <div className="hidden sm:block text-right text-xs text-gray-500">
              {location && (
                <>
                  <p>Lat: {location.lat.toFixed(4)}</p>
                  <p>Lon: {location.lon.toFixed(4)}</p>
                </>
              )}
            </div>
          </div>

          {/* Map */}
          <MapPicker 
            center={mapCenter} 
            zoom={location ? 13 : 3} 
            selectedPos={location ? [location.lat, location.lon] : null}
            onMapClick={handleMapClick} 
          />

        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center px-2 space-y-4 sm:space-y-0">
          <Button variant="secondary" onClick={() => navigate('/')} className="w-full sm:w-auto">
            Back
          </Button>
          <Button 
            onClick={() => navigate('/dashboard')} 
            disabled={!location}
            className={`w-full sm:w-auto ${!location ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            Next: Dashboard
          </Button>
        </div>

      </div>
    </div>
  );
};

export default LocationSearchPage;
