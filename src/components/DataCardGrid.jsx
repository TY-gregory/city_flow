import { Activity, Cloud, Bell, Truck } from "lucide-react";

/* ======================
   STATIC CARD CONFIG
====================== */
const cardsData = [
  { icon: <Activity className="w-6 h-6 text-cyan-500" /> },
  { icon: <Cloud className="w-6 h-6 text-blue-500" /> },
  { icon: <Bell className="w-6 h-6 text-purple-500" /> },
  { icon: <Truck className="w-6 h-6 text-green-500" /> },
];

/* ======================
   COMPONENT
====================== */
export default function DataCardGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
      {cardsData.map((card, index) => (
        <div
          key={index}
          className="
            rounded-2xl p-6
            
            flex items-center justify-center
            border border-gray-300 
            backdrop-blur-md
            shadow-lg
            transition-transform duration-200
        h-40
          "
        >
          {/* Icona al centro */}
          {card.icon}
        </div>
      ))}
    </div>
  );
}
