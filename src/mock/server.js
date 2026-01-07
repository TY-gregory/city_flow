/*transport data*/
export const specificTransportData = [
  {
    id: 1,
    vehicle: "Bus 101",
    line: "Line 10",
    status: "On Time",
    location: "Station A",
    nextStop: "Station B",
    occupancy: "70%",
    lastUpdated: "08:15",
    icon: "bus",
  },
  {
    id: 2,
    vehicle: "Bus 202",
    line: "Line 5",
    status: "Delayed",
    location: "Station B",
    nextStop: "Station C",
    occupancy: "90%",
    lastUpdated: "08:12",
    icon: "bus",
  },
  {
    id: 3,
    vehicle: "Tram 3",
    line: "Line T3",
    status: "On Time",
    location: "Station C",
    nextStop: "Station D",
    occupancy: "50%",
    lastUpdated: "08:20",
    icon: "tram",
  },
  {
    id: 4,
    vehicle: "Train A1",
    line: "Regional A",
    status: "On Time",
    location: "Central Station",
    nextStop: "Station E",
    occupancy: "65%",
    lastUpdated: "08:10",
    icon: "train",
  },
  {
    id: 5,
    vehicle: "Bike 12",
    line: "Bike Sharing",
    status: "Available",
    location: "Station F",
    nextStop: "-",
    occupancy: "-",
    lastUpdated: "08:18",
    icon: "bike",
  },
  {
    id: 6,
    vehicle: "Bus 404",
    line: "Line 12",
    status: "Maintenance",
    location: "Depot",
    nextStop: "Station O",
    occupancy: "0%",
    lastUpdated: "08:00",
    icon: "bus",
  },
];

/*weather data*/

export const forecast = [
  { day: "Mon", icon: "sun", temp: 24 },
  { day: "Tue", icon: "cloud", temp: 22 },
  { day: "Wed", icon: "rain", temp: 18 },
  { day: "Thu", icon: "sun", temp: 25 },
  { day: "Fri", icon: "cloud", temp: 21 },
];

/*trafficChartData */

export const Trafficdata = [
  { time: "00:00", traffic: 1200, weather: 18, transport: 85 },
  { time: "04:00", traffic: 400, weather: 15, transport: 45 },
  { time: "08:00", traffic: 9200, weather: 20, transport: 120 },
  { time: "12:00", traffic: 2800, weather: 26, transport: 95 },
  { time: "16:00", traffic: 3800, weather: 24, transport: 140 },
  { time: "20:00", traffic: 9400, weather: 21, transport: 110 },
  { time: "23:59", traffic: 1600, weather: 19, transport: 70 },
];

/*  eventstData */
export const events = [
  {
    id: 1,
    image:
      "https://www.jambase.com/wp-content/uploads/2023/01/feid-1480x832.png",
    title: "Arena Concert",
    location: "Main Square",
    time: [
      { start: "18:00", end: "20:00" }, // pre-evento
      { start: "20:00", end: "23:00" }, // durante
      { start: "23:00", end: "02:00" }, // post-evento
    ],
    maxAttendees: 15000,
    attendees: 0,
    impact: "low",
    currentPhase: 0, // fase attuale
  },
  {
    id: 2,
    image:
      "https://preview.redd.it/sunset-during-ac-milan-lazio-match-in-san-siro-milan-v0-qa734qkwo4hc1.jpeg?auto=webp&s=2778b307f8b859f1ac8756b5c0f9dbf6a4a23e4b",
    title: "Serie A Match",
    location: "City Stadium",
    time: [
      { start: "16:00", end: "18:00" },
      { start: "18:00", end: "20:00" },
      { start: "20:00", end: "22:00" },
    ],

    maxAttendees: 80000,
    attendees: 0,
    impact: "low",
    currentPhase: 0,
  },
  {
    id: 3,
    image:
      "https://videocdn.cdnpk.net/videos/dc768759-f186-53e9-a93c-7838e83f8e45/horizontal/thumbnails/large.jpg?semt=ais_hybrid&item_id=6289963&w=740&q=80",
    title: "Tech Expo",
    location: "Convention Center",
    time: [
      { start: "08:00", end: "10:00" },
      { start: "10:00", end: "15:00" },
      { start: "15:00", end: "18:00" },
    ],
    maxAttendees: 5000,
    attendees: 0,
    impact: "low",
    currentPhase: 0,
  },
  {
    id: 4,
    image:
      "https://www.milanomarathon.it/wp-content/uploads/2025/04/SPA01683-scaled.jpg",
    title: "City Marathon",
    location: "Old Town",
    time: [
      { start: "06:00", end: "08:00" },
      { start: "08:00", end: "11:00" },
      { start: "11:00", end: "13:00" },
    ],
    maxAttendees: 12000,
    attendees: 0,
    impact: "low",
    currentPhase: 0,
  },
];
