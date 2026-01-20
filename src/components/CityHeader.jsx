import { MapPin } from "lucide-react";
import { useSelector } from "react-redux";
import { citiesData } from "../mock/server";

export default function CityHeader() {
  // Prende la city corrente dallo store Redux
  const cityKey = useSelector((state) => state.city?.current || "milan");
  const city = citiesData[cityKey];

  // Se la city non esiste, non renderizza nulla
  if (!city) return null;

  return (
    <div className="flex flex-col items-center justify-center gap-1 px-4 py-4">
      {/* Icona della città */}
      <MapPin className="w-6 h-6 text-red-500" />

      {/* Info della città */}
      <p className="text-xs text-gray-500 uppercase tracking-wide">
        Current city
      </p>
      <h2 className="text-lg font-semibold leading-tight">{city.name}</h2>
      <p className="text-xs text-gray-400">{city.country}</p>
    </div>
  );
}
