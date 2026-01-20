import {
  Sun,
  Cloud,
  CloudRain,
  Wind,
  Droplets,
  Thermometer,
} from "lucide-react";
import { useSelector } from "react-redux";
import { citiesData } from "../mock/server";

const iconMap = {
  sun: Sun,
  cloud: Cloud,
  rain: CloudRain,
};

export default function WeatherCard() {
  // ✅ citySlice
  const cityKey = useSelector((state) => state.city?.current || "milan");
  const cityData = citiesData[cityKey];

  if (!cityData) return null; // ✅ sicurezza

  const { forecast, stats } = cityData.weather;

  return (
    <div className=" h-[405px] rounded-2xl p-6 border border-gray-300">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <p className="text-sm text-gray-500">
            Current Conditions : {new Date().toLocaleDateString("it-IT")}
          </p>

          <h3 className="text-5xl font-bold mt-2">{forecast[0].temp}°</h3>
          <p className="text-gray-600 mt-1">Partly Cloudy</p>
        </div>

        {/* Animated Icon */}
        <div className="relative">
          <Sun
            className="w-14 h-14 text-yellow-400 animate-bounce"
            style={{ animationDuration: "3s" }}
          />
          <Cloud className="w-10 h-10 text-gray-400 absolute -bottom-2 -left-4" />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-24 mb-6">
        <div className="rounded-xl p-3 text-center border border-cyan-400">
          <Wind className="w-5 h-5 mx-auto mb-1 text-cyan-400" />
          <p className="text-xs text-gray-500">Wind</p>
          <p className="text-sm font-semibold">{stats.wind}</p>
        </div>

        <div className="rounded-xl p-3 text-center border border-orange-400">
          <Droplets className="w-5 h-5 mx-auto mb-1 text-orange-400" />
          <p className="text-xs text-gray-500">Humidity</p>
          <p className="text-sm font-semibold">{stats.humidity}</p>
        </div>

        <div className="rounded-xl p-3 text-center border border-red-500">
          <Thermometer className="w-5 h-5 mx-auto mb-1 text-red-500" />
          <p className="text-xs text-gray-500">Feels Like</p>
          <p className="text-sm font-semibold">{stats.tempNow}</p>
        </div>
      </div>

      {/* Forecast */}
      <div className="border-t border-gray-200 pt-4">
        <p className="text-xs text-gray-500 mb-3">5 DAY FORECAST</p>

        <div className="flex justify-between text-yellow-400">
          {forecast.map((item) => {
            const Icon = iconMap[item.icon];

            return (
              <div key={item.day} className="text-center">
                <p className="text-xs text-gray-500 mb-2">{item.day}</p>
                {Icon && <Icon className="w-6 h-6 mx-auto mb-2" />}
                <p className="text-sm font-semibold">{item.temp}°</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
