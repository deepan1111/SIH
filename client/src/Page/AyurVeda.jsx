// import React, { useState, useContext, createContext, useEffect } from 'react';
// import { 
//   MapPin, 
//   Factory, 
//   FlaskConical, 
//   Store, 
//   Calendar,
//   Sun,
//   Moon,
//   User,
//   Award,
//   Droplets,
//   Bug,
//   Dna,
//   Camera,
//   ChevronLeft,
//   ChevronRight,
//   Filter,
//   Search,
//   BarChart3
// } from 'lucide-react';
// import { 
//   LineChart, 
//   Line, 
//   XAxis, 
//   YAxis, 
//   CartesianGrid, 
//   Tooltip, 
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
//   Sankey,
//   Rectangle
// } from 'recharts';

// // Theme Context
// const ThemeContext = createContext();

// // Mock Data
// const mockBatches = [
//   {
//     id: 'BTH001',
//     herb: 'Ashwagandha',
//     status: 'Completed',
//     currentLocation: { lat: 28.7041, lng: 77.1025, name: 'Delhi Facility' },
//     timeline: [
//       {
//         id: 1,
//         type: 'collection',
//         location: { lat: 23.2599, lng: 77.4126, name: 'Madhya Pradesh Farm' },
//         timestamp: '2024-01-15T08:00:00Z',
//         collector: 'Raj Kumar',
//         details: { quantity: '500kg', quality: 'Premium' },
//         photos: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400']
//       },
//       {
//         id: 2,
//         type: 'processing',
//         location: { lat: 26.9124, lng: 75.7873, name: 'Jaipur Processing' },
//         timestamp: '2024-01-16T10:00:00Z',
//         processor: 'Green Tech Pvt Ltd',
//         details: { processedQuantity: '450kg', method: 'Traditional Drying' }
//       },
//       {
//         id: 3,
//         type: 'testing',
//         location: { lat: 28.4595, lng: 77.0266, name: 'Gurgaon Lab' },
//         timestamp: '2024-01-18T14:00:00Z',
//         lab: 'AyurTest Labs',
//         details: { 
//           moisture: 8.5, 
//           pesticides: 'Not Detected', 
//           dnaConfirmed: true,
//           report: 'PASS'
//         }
//       },
//       {
//         id: 4,
//         type: 'manufacturing',
//         location: { lat: 28.7041, lng: 77.1025, name: 'Delhi Facility' },
//         timestamp: '2024-01-20T09:00:00Z',
//         manufacturer: 'AyurVeda Industries',
//         details: { finalProducts: '2000 bottles', productType: 'Capsules' }
//       }
//     ],
//     qualityMetrics: {
//       moisture: { value: 8.5, target: '<10%', status: 'pass' },
//       pesticides: { value: 0, target: 'Not Detected', status: 'pass' },
//       dnaBarcode: { value: true, target: 'Confirmed', status: 'pass' },
//       overallScore: 95
//     }
//   },
//   {
//     id: 'BTH002',
//     herb: 'Turmeric',
//     status: 'In Transit',
//     currentLocation: { lat: 26.9124, lng: 75.7873, name: 'Processing Facility' },
//     timeline: [
//       {
//         id: 1,
//         type: 'collection',
//         location: { lat: 11.1271, lng: 78.6569, name: 'Tamil Nadu Farm' },
//         timestamp: '2024-01-22T06:00:00Z',
//         collector: 'Priya Sharma',
//         details: { quantity: '750kg', quality: 'Organic' },
//         photos: ['https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400']
//       },
//       {
//         id: 2,
//         type: 'processing',
//         location: { lat: 26.9124, lng: 75.7873, name: 'Jaipur Processing' },
//         timestamp: '2024-01-24T11:00:00Z',
//         processor: 'Organic Mills Co',
//         details: { processedQuantity: '700kg', method: 'Steam Processing' }
//       }
//     ],
//     qualityMetrics: {
//       moisture: { value: 9.2, target: '<10%', status: 'pass' },
//       pesticides: { value: 0, target: 'Not Detected', status: 'pass' },
//       dnaBarcode: { value: true, target: 'Confirmed', status: 'pass' },
//       overallScore: 92
//     }
//   }
// ];

// const mockCollectors = [
//   {
//     id: 'COL001',
//     name: 'Raj Kumar',
//     location: 'Madhya Pradesh',
//     experience: '15 years',
//     certification: ['Organic', 'Fair Trade'],
//     photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
//     farmDetails: {
//       size: '25 hectares',
//       sustainabilityScore: 88,
//       practices: ['Water Conservation', 'Soil Health Management', 'Biodiversity Protection']
//     }
//   },
//   {
//     id: 'COL002',
//     name: 'Priya Sharma',
//     location: 'Tamil Nadu',
//     experience: '12 years',
//     certification: ['Organic', 'Rainforest Alliance'],
//     photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b2ab?w=200',
//     farmDetails: {
//       size: '18 hectares',
//       sustainabilityScore: 92,
//       practices: ['Integrated Pest Management', 'Renewable Energy', 'Community Engagement']
//     }
//   }
// ];

// const sankeyData = {
//   nodes: [
//     { name: 'Collection', color: '#10b981' },
//     { name: 'Primary Processing', color: '#f59e0b' },
//     { name: 'Quality Testing', color: '#3b82f6' },
//     { name: 'Manufacturing', color: '#8b5cf6' },
//     { name: 'Distribution', color: '#ef4444' }
//   ],
//   links: [
//     { source: 0, target: 1, value: 1250 },
//     { source: 1, target: 2, value: 1150 },
//     { source: 2, target: 3, value: 1100 },
//     { source: 3, target: 4, value: 1050 }
//   ]
// };

// // Components
// const ThemeProvider = ({ children }) => {
//   const [theme, setTheme] = useState('light');
  
//   const toggleTheme = () => {
//     setTheme(prev => prev === 'light' ? 'dark' : 'light');
//   };
  
//   return (
//     <ThemeContext.Provider value={{ theme, toggleTheme }}>
//       <div className={theme === 'dark' ? 'dark' : ''}>
//         {children}
//       </div>
//     </ThemeContext.Provider>
//   );
// };

// const Header = () => {
//   const { theme, toggleTheme } = useContext(ThemeContext);
  
//   return (
//     <header className="bg-white dark:bg-gray-900 shadow-lg border-b dark:border-gray-700 transition-colors duration-300">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
//         <div className="flex justify-between items-center">
//           <div className="flex items-center space-x-3">
//             <div className="bg-green-500 p-2 rounded-lg">
//               <Dna className="h-6 w-6 text-white" />
//             </div>
//             <div>
//               <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
//                 AyurChain
//               </h1>
//               <p className="text-sm text-gray-600 dark:text-gray-300">
//                 Supply Chain Traceability
//               </p>
//             </div>
//           </div>
          
//           <div className="flex items-center space-x-4">
//             <div className="relative">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search batches..."
//                 className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500"
//               />
//             </div>
            
//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
//               aria-label="Toggle theme"
//             >
//               {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
//             </button>
//           </div>
//         </div>
//       </div>
//     </header>
//   );
// };

// const TimelineSlider = ({ selectedDate, onDateChange, dateRange }) => {
//   const formatDate = (dateString) => {
//     return new Date(dateString).toLocaleDateString('en-US', { 
//       month: 'short', 
//       day: 'numeric' 
//     });
//   };

//   return (
//     <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border dark:border-gray-700">
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
//           <Calendar className="h-5 w-5" />
//           Timeline Filter
//         </h3>
//         <div className="text-sm text-gray-600 dark:text-gray-300">
//           {formatDate(selectedDate)}
//         </div>
//       </div>
      
//       <div className="relative">
//         <input
//           type="range"
//           min="0"
//           max={dateRange.length - 1}
//           value={dateRange.indexOf(selectedDate)}
//           onChange={(e) => onDateChange(dateRange[parseInt(e.target.value)])}
//           className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700 slider"
//         />
//         <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
//           <span>{formatDate(dateRange[0])}</span>
//           <span>{formatDate(dateRange[dateRange.length - 1])}</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// const InteractiveMap = ({ selectedDate, selectedBatch }) => {
//   const [selectedLocation, setSelectedLocation] = useState(null);
  
//   const getMarkerIcon = (type) => {
//     switch(type) {
//       case 'collection': return <MapPin className="h-5 w-5 text-green-500" />;
//       case 'processing': return <Factory className="h-5 w-5 text-yellow-500" />;
//       case 'testing': return <FlaskConical className="h-5 w-5 text-blue-500" />;
//       case 'manufacturing': return <Store className="h-5 w-5 text-purple-500" />;
//       default: return <MapPin className="h-5 w-5 text-gray-500" />;
//     }
//   };

//   const filteredEvents = selectedBatch?.timeline?.filter(event => 
//     new Date(event.timestamp) <= new Date(selectedDate)
//   ) || [];

//   return (
//     <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border dark:border-gray-700">
//       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
//         Supply Chain Map
//       </h3>
      
//       <div className="relative bg-gradient-to-br from-green-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-lg h-96 overflow-hidden">
//         {/* Simulated Map Background */}
//         <div className="absolute inset-0 opacity-30">
//           <svg className="w-full h-full" viewBox="0 0 400 300">
//             <path d="M0,150 Q100,50 200,150 T400,150" stroke="#10b981" strokeWidth="2" fill="none" />
//             <path d="M50,100 Q150,200 250,100 T350,100" stroke="#3b82f6" strokeWidth="1" fill="none" />
//           </svg>
//         </div>
        
//         {/* Location Markers */}
//         {filteredEvents.map((event, index) => (
//           <div
//             key={event.id}
//             className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-transform"
//             style={{
//               left: `${20 + (index * 20)}%`,
//               top: `${30 + (index % 2) * 40}%`
//             }}
//             onClick={() => setSelectedLocation(event)}
//           >
//             <div className="bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg border-2 border-gray-200 dark:border-gray-600">
//               {getMarkerIcon(event.type)}
//             </div>
//           </div>
//         ))}
        
//         {/* Connection Lines */}
//         <svg className="absolute inset-0 pointer-events-none">
//           {filteredEvents.map((event, index) => {
//             if (index === 0) return null;
//             const prevX = 20 + ((index - 1) * 20);
//             const prevY = 30 + ((index - 1) % 2) * 40;
//             const currX = 20 + (index * 20);
//             const currY = 30 + (index % 2) * 40;
            
//             return (
//               <line
//                 key={`line-${index}`}
//                 x1={`${prevX}%`}
//                 y1={`${prevY}%`}
//                 x2={`${currX}%`}
//                 y2={`${currY}%`}
//                 stroke="#10b981"
//                 strokeWidth="2"
//                 strokeDasharray="5,5"
//                 className="animate-pulse"
//               />
//             );
//           })}
//         </svg>
//       </div>
      
//       {/* Location Details Popup */}
//       {selectedLocation && (
//         <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
//           <div className="flex justify-between items-start mb-2">
//             <h4 className="font-semibold text-gray-900 dark:text-white">
//               {selectedLocation.location.name}
//             </h4>
//             <button
//               onClick={() => setSelectedLocation(null)}
//               className="text-gray-500 hover:text-gray-700"
//             >
//               ×
//             </button>
//           </div>
//           <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
//             {new Date(selectedLocation.timestamp).toLocaleString()}
//           </p>
//           {selectedLocation.photos && (
//             <img 
//               src={selectedLocation.photos[0]} 
//               alt="Location" 
//               className="w-full h-32 object-cover rounded-lg mb-2"
//             />
//           )}
//           <div className="text-sm text-gray-700 dark:text-gray-300">
//             {Object.entries(selectedLocation.details).map(([key, value]) => (
//               <div key={key} className="flex justify-between">
//                 <span className="capitalize">{key}:</span>
//                 <span className="font-medium">{value.toString()}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// const QualityMetrics = ({ batch }) => {
//   const metrics = batch?.qualityMetrics || {};
  
//   const GaugeChart = ({ label, value, max, status }) => {
//     const percentage = typeof value === 'number' ? (value / max) * 100 : (value ? 100 : 0);
//     const color = status === 'pass' ? 'text-green-500' : 'text-red-500';
    
//     return (
//       <div className="text-center">
//         <div className="relative w-24 h-24 mx-auto mb-2">
//           <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
//             <path
//               d="M18 2.0845
//                 a 15.9155 15.9155 0 0 1 0 31.831
//                 a 15.9155 15.9155 0 0 1 0 -31.831"
//               fill="none"
//               stroke="#e5e7eb"
//               strokeWidth="3"
//             />
//             <path
//               d="M18 2.0845
//                 a 15.9155 15.9155 0 0 1 0 31.831
//                 a 15.9155 15.9155 0 0 1 0 -31.831"
//               fill="none"
//               stroke={status === 'pass' ? '#10b981' : '#ef4444'}
//               strokeWidth="3"
//               strokeDasharray={`${percentage}, 100`}
//             />
//           </svg>
//           <div className="absolute inset-0 flex items-center justify-center">
//             <span className={`text-sm font-bold ${color}`}>
//               {typeof value === 'number' ? value.toFixed(1) : (value ? '✓' : '✗')}
//             </span>
//           </div>
//         </div>
//         <p className="text-xs text-gray-600 dark:text-gray-300">{label}</p>
//       </div>
//     );
//   };

//   return (
//     <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border dark:border-gray-700">
//       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
//         <BarChart3 className="h-5 w-5" />
//         Quality Metrics
//       </h3>
      
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
//         <GaugeChart
//           label="Moisture %"
//           value={metrics.moisture?.value}
//           max={15}
//           status={metrics.moisture?.status}
//         />
//         <GaugeChart
//           label="Pesticides"
//           value={metrics.pesticides?.value === 0}
//           max={1}
//           status={metrics.pesticides?.status}
//         />
//         <GaugeChart
//           label="DNA Barcode"
//           value={metrics.dnaBarcode?.value}
//           max={1}
//           status={metrics.dnaBarcode?.status}
//         />
//         <GaugeChart
//           label="Overall Score"
//           value={metrics.overallScore}
//           max={100}
//           status="pass"
//         />
//       </div>
      
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div className="flex items-center space-x-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
//           <Award className="h-5 w-5 text-green-500" />
//           <span className="text-sm text-green-700 dark:text-green-300">Organic Certified</span>
//         </div>
//         <div className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
//           <Droplets className="h-5 w-5 text-blue-500" />
//           <span className="text-sm text-blue-700 dark:text-blue-300">Water Efficient</span>
//         </div>
//         <div className="flex items-center space-x-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
//           <Dna className="h-5 w-5 text-purple-500" />
//           <span className="text-sm text-purple-700 dark:text-purple-300">DNA Verified</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// const CollectorProfiles = ({ collectors }) => {
//   const [selectedCollector, setSelectedCollector] = useState(null);

//   return (
//     <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border dark:border-gray-700">
//       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
//         <User className="h-5 w-5" />
//         Collector Profiles
//       </h3>
      
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {collectors.map((collector) => (
//           <div
//             key={collector.id}
//             className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
//             onClick={() => setSelectedCollector(selectedCollector?.id === collector.id ? null : collector)}
//           >
//             <div className="flex items-start space-x-3">
//               <img
//                 src={collector.photo}
//                 alt={collector.name}
//                 className="w-12 h-12 rounded-full object-cover"
//               />
//               <div className="flex-1">
//                 <h4 className="font-semibold text-gray-900 dark:text-white">
//                   {collector.name}
//                 </h4>
//                 <p className="text-sm text-gray-600 dark:text-gray-300">
//                   {collector.location} • {collector.experience}
//                 </p>
//                 <div className="flex space-x-1 mt-2">
//                   {collector.certification.map((cert, index) => (
//                     <span
//                       key={index}
//                       className="inline-block px-2 py-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full"
//                     >
//                       {cert}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>
            
//             {selectedCollector?.id === collector.id && (
//               <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600">
//                 <div className="grid grid-cols-2 gap-4 text-sm">
//                   <div>
//                     <span className="text-gray-600 dark:text-gray-400">Farm Size:</span>
//                     <p className="font-medium text-gray-900 dark:text-white">
//                       {collector.farmDetails.size}
//                     </p>
//                   </div>
//                   <div>
//                     <span className="text-gray-600 dark:text-gray-400">Sustainability:</span>
//                     <p className="font-medium text-gray-900 dark:text-white">
//                       {collector.farmDetails.sustainabilityScore}%
//                     </p>
//                   </div>
//                 </div>
//                 <div className="mt-3">
//                   <span className="text-gray-600 dark:text-gray-400 text-sm">Practices:</span>
//                   <div className="flex flex-wrap gap-1 mt-1">
//                     {collector.farmDetails.practices.map((practice, index) => (
//                       <span
//                         key={index}
//                         className="inline-block px-2 py-1 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 rounded-full"
//                       >
//                         {practice}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// const SankeyDiagram = () => {
//   const CustomNode = ({ payload, x, y, width, height }) => {
//     return (
//       <Rectangle
//         x={x}
//         y={y}
//         width={width}
//         height={height}
//         fill={payload.color}
//         className="cursor-pointer hover:opacity-80"
//       />
//     );
//   };

//   return (
//     <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border dark:border-gray-700">
//       <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
//         Chain of Custody Flow
//       </h3>
      
//       <div className="h-64">
//         <ResponsiveContainer width="100%" height="100%">
//           <div className="relative">
//             {/* Simulated Sankey Flow */}
//             <svg viewBox="0 0 400 200" className="w-full h-full">
//               <defs>
//                 <linearGradient id="flow1" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#10b981" stopOpacity="0.8"/>
//                   <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.8"/>
//                 </linearGradient>
//                 <linearGradient id="flow2" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8"/>
//                   <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.8"/>
//                 </linearGradient>
//                 <linearGradient id="flow3" x1="0%" y1="0%" x2="100%" y2="0%">
//                   <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
//                   <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.8"/>
//                 </linearGradient>
//               </defs>
              
//               {/* Nodes */}
//               <rect x="10" y="80" width="60" height="40" fill="#10b981" rx="4"/>
//               <rect x="110" y="80" width="60" height="40" fill="#f59e0b" rx="4"/>
//               <rect x="210" y="80" width="60" height="40" fill="#3b82f6" rx="4"/>
//               <rect x="310" y="80" width="60" height="40" fill="#8b5cf6" rx="4"/>
              
//               {/* Flow paths */}
//               <path d="M 70 90 Q 90 90 110 95 L 110 105 Q 90 110 70 110 Z" fill="url(#flow1)"/>
//               <path d="M 170 90 Q 190 90 210 95 L 210 105 Q 190 110 170 110 Z" fill="url(#flow2)"/>
//               <path d="M 270 90 Q 290 90 310 95 L 310 105 Q 290 110 270 110 Z" fill="url(#flow3)"/>
              
//               {/* Labels */}
//               <text x="40" y="135" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-xs">Collection</text>
//               <text x="140" y="135" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-xs">Processing</text>
//               <text x="240" y="135" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-xs">Testing</text>
//               <text x="340" y="135" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-xs">Manufacturing</text>
              
//               {/* Quantity labels */}
//               <text x="90" y="85" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">1250kg</text>
//               <text x="190" y="85" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">1150kg</text>
//               <text x="290" y="85" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">1100kg</text>
//             </svg>
//           </div>
//         </ResponsiveContainer>
//       </div>
      
//       <div className="mt-4 text-sm text-gray-600 dark:text-gray-300">
//         <p>Flow shows quantity transfer through each stage of the supply chain</p>
//       </div>
//     </div>
//   );
// };

// const BatchSelector = ({ batches, selectedBatch, onBatchSelect }) => {
//   return (
//     <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-lg border dark:border-gray-700 mb-6">
//       <div className="flex flex-wrap gap-2">
//         {batches.map((batch) => (
//           <button
//             key={batch.id}
//             onClick={() => onBatchSelect(batch)}
//             className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
//               selectedBatch?.id === batch.id
//                 ? 'bg-green-500 text-white'
//                 : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
//             }`}
//           >
//             {batch.id} - {batch.herb}
//             <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
//               batch.status === 'Completed' 
//                 ? 'bg-green-100 text-green-800' 
//                 : 'bg-yellow-100 text-yellow-800'
//             }`}>
//               {batch.status}
//             </span>
//           </button>
//         ))}
//       </div>
//     </div>
//   );
// };

// // Main Dashboard Component
// const AyurvedicSupplyChainDashboard = () => {
//   const [selectedBatch, setSelectedBatch] = useState(mockBatches[0]);
//   const [selectedDate, setSelectedDate] = useState('2024-01-20T09:00:00Z');
  
//   const dateRange = [
//     '2024-01-15T08:00:00Z',
//     '2024-01-16T10:00:00Z',
//     '2024-01-18T14:00:00Z',
//     '2024-01-20T09:00:00Z',
//     '2024-01-22T06:00:00Z',
//     '2024-01-24T11:00:00Z'
//   ];

//   return (
//     <ThemeProvider>
//       <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
//         <Header />
        
//         <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           {/* Batch Selector */}
//           <BatchSelector
//             batches={mockBatches}
//             selectedBatch={selectedBatch}
//             onBatchSelect={setSelectedBatch}
//           />
          
//           {/* Main Grid Layout */}
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//             {/* Left Column */}
//             <div className="lg:col-span-2 space-y-8">
//               {/* Timeline Slider */}
//               <TimelineSlider
//                 selectedDate={selectedDate}
//                 onDateChange={setSelectedDate}
//                 dateRange={dateRange}
//               />
              
//               {/* Interactive Map */}
//               <InteractiveMap
//                 selectedDate={selectedDate}
//                 selectedBatch={selectedBatch}
//               />
              
//               {/* Sankey Diagram */}
//               <SankeyDiagram />
//             </div>
            
//             {/* Right Column */}
//             <div className="space-y-8">
//               {/* Quality Metrics */}
//               <QualityMetrics batch={selectedBatch} />
              
//               {/* Collector Profiles */}
//               <CollectorProfiles collectors={mockCollectors} />
//             </div>
//           </div>
//         </main>
//       </div>
//     </ThemeProvider>
//   );
// };

// export default AyurvedicSupplyChainDashboard;

import React, { useState, useContext, createContext, useEffect } from 'react';
import { 
  MapPin, 
  Factory, 
  FlaskConical, 
  Store, 
  Calendar,
  Sun,
  Moon,
  User,
  Award,
  Droplets,
  Bug,
  Dna,
  Camera,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  BarChart3,
  Thermometer,
  Shield,
  Leaf,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Package,
  Truck,
  Star,
  Globe,
  Activity,
  FileText,
  Download,
  Eye,
  Bell,
  Settings,
  RefreshCw,
  MoreVertical,
  Zap,
  Heart,
  TreePine
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

// Theme Context
const ThemeContext = createContext();

// Enhanced Mock Data with more details
const mockBatches = [
  {
    id: 'BTH001',
    herb: 'Ashwagandha',
    scientificName: 'Withania somnifera',
    status: 'Completed',
    priority: 'High',
    batchSize: '500kg',
    currentLocation: { lat: 28.7041, lng: 77.1025, name: 'Delhi Manufacturing Facility' },
    estimatedDelivery: '2024-02-01',
    carbonFootprint: 2.3,
    sustainabilityScore: 92,
    timeline: [
      {
        id: 1,
        type: 'collection',
        location: { lat: 23.2599, lng: 77.4126, name: 'Organic Farms, Madhya Pradesh' },
        timestamp: '2024-01-15T08:00:00Z',
        collector: 'Raj Kumar',
        weather: { temp: 28, humidity: 65, condition: 'Sunny' },
        details: { 
          quantity: '500kg', 
          quality: 'Premium A+', 
          moisture: '8.2%',
          collectionMethod: 'Hand-picked at dawn',
          certifications: ['Organic', 'Fair Trade', 'Ayush Certified']
        },
        photos: ['https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400'],
        documents: ['Collection Certificate', 'Organic Audit Report'],
        blockchainHash: '0x1a2b3c4d5e6f...',
        gpsCoordinates: { lat: 23.2599, lng: 77.4126, altitude: 542 }
      },
      {
        id: 2,
        type: 'processing',
        location: { lat: 26.9124, lng: 75.7873, name: 'Green Processing Unit, Rajasthan' },
        timestamp: '2024-01-16T10:00:00Z',
        processor: 'Green Tech Ayurveda Pvt Ltd',
        details: { 
          processedQuantity: '450kg', 
          method: 'Traditional Solar Drying',
          duration: '72 hours',
          temperature: '45°C',
          finalMoisture: '6.8%',
          wastage: '10%',
          energyUsed: '50 kWh'
        },
        qualityChecks: ['Visual Inspection', 'Moisture Analysis', 'Color Grading'],
        blockchainHash: '0x2b3c4d5e6f1a...'
      },
      {
        id: 3,
        type: 'testing',
        location: { lat: 28.4595, lng: 77.0266, name: 'AyurTest Laboratory, Gurgaon' },
        timestamp: '2024-01-18T14:00:00Z',
        lab: 'AyurTest Analytical Labs',
        details: { 
          moisture: 6.8, 
          pesticides: 'Not Detected', 
          heavyMetals: 'Within Limits',
          microbial: 'Safe',
          withanolides: '2.8%',
          dnaConfirmed: true,
          report: 'PASS',
          batchGrade: 'Premium A+',
          shelfLife: '3 years'
        },
        certificates: ['COA', 'Microbiological Report', 'Heavy Metals Report'],
        blockchainHash: '0x3c4d5e6f1a2b...'
      },
      {
        id: 4,
        type: 'manufacturing',
        location: { lat: 28.7041, lng: 77.1025, name: 'AyurVeda Manufacturing, Delhi' },
        timestamp: '2024-01-20T09:00:00Z',
        manufacturer: 'AyurVeda Industries Ltd',
        details: { 
          finalProducts: '2000 bottles', 
          productType: '500mg Capsules',
          batchNumber: 'ASH240120',
          expiryDate: '2027-01-20',
          packagingMaterial: 'Glass bottles, biodegradable labels',
          qualityGrade: 'Premium'
        },
        compliance: ['GMP Certified', 'AYUSH Approved', 'ISO 22000'],
        blockchainHash: '0x4d5e6f1a2b3c...'
      },
      {
        id: 5,
        type: 'distribution',
        location: { lat: 28.6139, lng: 77.2090, name: 'Distribution Center, New Delhi' },
        timestamp: '2024-01-22T11:00:00Z',
        distributor: 'PharmaLink Distributors',
        details: {
          distributionQuantity: '2000 bottles',
          storageConditions: 'Cool, dry place <25°C',
          transportMode: 'Temperature-controlled trucks',
          destinations: ['Mumbai', 'Bangalore', 'Chennai', 'Kolkata']
        },
        trackingNumber: 'TRK789012345',
        blockchainHash: '0x5e6f1a2b3c4d...'
      }
    ],
    qualityMetrics: {
      moisture: { value: 6.8, target: '<10%', status: 'excellent', history: [8.2, 7.5, 6.8] },
      pesticides: { value: 0, target: 'Not Detected', status: 'pass', tests: 127 },
      heavyMetals: { value: 'safe', target: 'Within Limits', status: 'pass' },
      withanolides: { value: 2.8, target: '>2.5%', status: 'excellent' },
      dnaBarcode: { value: true, target: 'Confirmed', status: 'pass' },
      overallScore: 96,
      grade: 'Premium A+'
    },
    alerts: [],
    compliance: ['Organic', 'Fair Trade', 'AYUSH', 'GMP', 'ISO 22000']
  },
  {
    id: 'BTH002',
    herb: 'Turmeric',
    scientificName: 'Curcuma longa',
    status: 'In Processing',
    priority: 'Medium',
    batchSize: '750kg',
    currentLocation: { lat: 26.9124, lng: 75.7873, name: 'Processing Facility, Rajasthan' },
    estimatedDelivery: '2024-02-15',
    carbonFootprint: 1.8,
    sustainabilityScore: 89,
    timeline: [
      {
        id: 1,
        type: 'collection',
        location: { lat: 11.1271, lng: 78.6569, name: 'Organic Turmeric Farm, Tamil Nadu' },
        timestamp: '2024-01-22T06:00:00Z',
        collector: 'Priya Sharma',
        weather: { temp: 32, humidity: 78, condition: 'Humid' },
        details: { 
          quantity: '750kg', 
          quality: 'Grade A', 
          moisture: '12.5%',
          curcuminContent: '6.2%',
          collectionMethod: 'Mechanized harvesting',
          certifications: ['Organic', 'Rainforest Alliance']
        },
        photos: ['https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=400'],
        blockchainHash: '0xa1b2c3d4e5f6...'
      },
      {
        id: 2,
        type: 'processing',
        location: { lat: 26.9124, lng: 75.7873, name: 'Advanced Processing Unit, Rajasthan' },
        timestamp: '2024-01-24T11:00:00Z',
        processor: 'Organic Mills Co Ltd',
        details: { 
          processedQuantity: '700kg', 
          method: 'Steam Processing + Drying',
          duration: '48 hours',
          finalMoisture: '8.5%',
          curcuminRetention: '95%'
        },
        qualityChecks: ['Color Analysis', 'Curcumin Testing', 'Moisture Control'],
        blockchainHash: '0xb2c3d4e5f6a1...'
      }
    ],
    qualityMetrics: {
      moisture: { value: 8.5, target: '<10%', status: 'good', history: [12.5, 10.2, 8.5] },
      curcumin: { value: 6.2, target: '>5%', status: 'excellent' },
      pesticides: { value: 0, target: 'Not Detected', status: 'pass' },
      dnaBarcode: { value: true, target: 'Confirmed', status: 'pass' },
      overallScore: 89,
      grade: 'Grade A'
    },
    alerts: [
      { type: 'info', message: 'Processing on schedule', timestamp: '2024-01-24T11:00:00Z' }
    ],
    compliance: ['Organic', 'Rainforest Alliance', 'AYUSH']
  },
  {
    id: 'BTH003',
    herb: 'Brahmi',
    scientificName: 'Bacopa monnieri',
    status: 'Collection',
    priority: 'High',
    batchSize: '300kg',
    currentLocation: { lat: 22.5726, lng: 88.3639, name: 'Wetland Farms, West Bengal' },
    estimatedDelivery: '2024-03-01',
    carbonFootprint: 1.2,
    sustainabilityScore: 94,
    timeline: [
      {
        id: 1,
        type: 'collection',
        location: { lat: 22.5726, lng: 88.3639, name: 'Sustainable Wetlands, West Bengal' },
        timestamp: '2024-01-25T07:00:00Z',
        collector: 'Amit Ghosh',
        weather: { temp: 26, humidity: 85, condition: 'Overcast' },
        details: { 
          quantity: '300kg', 
          quality: 'Premium', 
          moisture: '85%',
          bacosides: '12%',
          collectionMethod: 'Selective harvesting',
          certifications: ['Wild-crafted', 'Sustainable']
        },
        photos: ['https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'],
        blockchainHash: '0xc1d2e3f4a5b6...'
      }
    ],
    qualityMetrics: {
      moisture: { value: 85, target: '80-90%', status: 'optimal' },
      bacosides: { value: 12, target: '>10%', status: 'excellent' },
      contamination: { value: 0, target: 'None', status: 'pass' },
      overallScore: 94,
      grade: 'Premium'
    },
    alerts: [
      { type: 'success', message: 'High bacoside content detected', timestamp: '2024-01-25T07:30:00Z' }
    ],
    compliance: ['Wild-crafted', 'Sustainable Harvesting']
  }
];

const mockCollectors = [
  {
    id: 'COL001',
    name: 'Raj Kumar',
    location: 'Madhya Pradesh',
    experience: '15 years',
    rating: 4.9,
    totalBatches: 127,
    certification: ['Organic Certified', 'Fair Trade', 'Ayush Approved'],
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    farmDetails: {
      size: '25 hectares',
      sustainabilityScore: 92,
      practices: ['Water Conservation', 'Soil Health Management', 'Biodiversity Protection', 'Solar Energy'],
      specialties: ['Ashwagandha', 'Shatavari', 'Safed Musli'],
      annualProduction: '12 tons',
      carbonNeutral: true
    },
    contact: { phone: '+91-98765-43210', email: 'raj.kumar@organicfarms.in' },
    bankDetails: { verified: true, paymentMethod: 'Direct Transfer' },
    recentActivity: 'Delivered premium Ashwagandha batch - 500kg'
  },
  {
    id: 'COL002',
    name: 'Priya Sharma',
    location: 'Tamil Nadu',
    experience: '12 years',
    rating: 4.7,
    totalBatches: 98,
    certification: ['Organic Certified', 'Rainforest Alliance', 'Women Farmer Collective'],
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b2ab?w=200',
    farmDetails: {
      size: '18 hectares',
      sustainabilityScore: 89,
      practices: ['Integrated Pest Management', 'Renewable Energy', 'Community Engagement', 'Water Harvesting'],
      specialties: ['Turmeric', 'Ginger', 'Curry Leaves'],
      annualProduction: '15 tons',
      carbonNeutral: false
    },
    contact: { phone: '+91-98765-43211', email: 'priya.sharma@turmericfarms.in' },
    bankDetails: { verified: true, paymentMethod: 'Direct Transfer' },
    recentActivity: 'Processing 750kg Turmeric batch'
  },
  {
    id: 'COL003',
    name: 'Amit Ghosh',
    location: 'West Bengal',
    experience: '8 years',
    rating: 4.8,
    totalBatches: 45,
    certification: ['Wild-crafted Specialist', 'Sustainable Harvesting', 'Wetland Conservation'],
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    farmDetails: {
      size: '12 hectares wetlands',
      sustainabilityScore: 94,
      practices: ['Wetland Conservation', 'Native Species Protection', 'Eco-friendly Harvesting'],
      specialties: ['Brahmi', 'Mandukaparni', 'Jatamansi'],
      annualProduction: '5 tons',
      carbonNeutral: true
    },
    contact: { phone: '+91-98765-43212', email: 'amit.ghosh@wetlandfarms.in' },
    bankDetails: { verified: true, paymentMethod: 'Digital Wallet' },
    recentActivity: 'Harvesting Brahmi in sustainable wetlands'
  }
];

const trendData = [
  { month: 'Jan', batches: 45, quality: 92, sustainability: 88 },
  { month: 'Feb', batches: 52, quality: 94, sustainability: 90 },
  { month: 'Mar', batches: 48, quality: 91, sustainability: 89 },
  { month: 'Apr', batches: 61, quality: 95, sustainability: 92 },
  { month: 'May', batches: 55, quality: 93, sustainability: 91 },
  { month: 'Jun', batches: 67, quality: 96, sustainability: 94 }
];

const complianceData = [
  { name: 'Organic', value: 85, color: '#10b981' },
  { name: 'Fair Trade', value: 67, color: '#3b82f6' },
  { name: 'AYUSH', value: 92, color: '#f59e0b' },
  { name: 'GMP', value: 78, color: '#8b5cf6' }
];

// Components
const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  
  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };
  
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className={theme === 'dark' ? 'dark' : ''}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [notifications, setNotifications] = useState(3);
  
  return (
    <header className="bg-white dark:bg-gray-900 shadow-lg border-b dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-3 rounded-xl shadow-lg">
              <Dna className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                AyurChain Pro
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-1">
                <Shield className="h-3 w-3" />
                Blockchain-Verified Supply Chain
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Enhanced Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search batches, herbs, collectors..."
                className="pl-10 pr-4 py-2 w-80 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400 cursor-pointer hover:text-gray-600" />
            </div>
            
            {/* Notifications */}
            <button className="relative p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <Bell className="h-5 w-5" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>
            
            {/* Settings */}
            <button className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              <Settings className="h-5 w-5" />
            </button>
            
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            
            {/* User Profile */}
            <div className="flex items-center space-x-3 px-3 py-2 rounded-xl bg-gradient-to-r from-green-50 to-emerald-50 dark:from-gray-800 dark:to-gray-700">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900 dark:text-white">Admin User</p>
                <p className="text-xs text-gray-600 dark:text-gray-300">Quality Manager</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

const StatsOverview = ({ batches }) => {
  const totalBatches = batches.length;
  const completedBatches = batches.filter(b => b.status === 'Completed').length;
  const avgQuality = batches.reduce((sum, b) => sum + b.qualityMetrics.overallScore, 0) / batches.length;
  const avgSustainability = batches.reduce((sum, b) => sum + b.sustainabilityScore, 0) / batches.length;
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-2xl border border-blue-200 dark:border-blue-700/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-blue-600 dark:text-blue-300 text-sm font-medium">Total Batches</p>
            <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">{totalBatches}</p>
            <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">+12% from last month</p>
          </div>
          <Package className="h-8 w-8 text-blue-500" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-6 rounded-2xl border border-green-200 dark:border-green-700/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-600 dark:text-green-300 text-sm font-medium">Completed</p>
            <p className="text-2xl font-bold text-green-900 dark:text-green-100">{completedBatches}</p>
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">98% success rate</p>
          </div>
          <CheckCircle className="h-8 w-8 text-green-500" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-2xl border border-purple-200 dark:border-purple-700/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-purple-600 dark:text-purple-300 text-sm font-medium">Avg Quality</p>
            <p className="text-2xl font-bold text-purple-900 dark:text-purple-100">{avgQuality.toFixed(1)}%</p>
            <p className="text-xs text-purple-600 dark:text-purple-400 mt-1">Premium grade</p>
          </div>
          <Award className="h-8 w-8 text-purple-500" />
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/20 dark:to-emerald-800/20 p-6 rounded-2xl border border-emerald-200 dark:border-emerald-700/50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-emerald-600 dark:text-emerald-300 text-sm font-medium">Sustainability</p>
            <p className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">{avgSustainability.toFixed(1)}%</p>
            <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">Carbon neutral</p>
          </div>
          <TreePine className="h-8 w-8 text-emerald-500" />
        </div>
      </div>
    </div>
  );
};

const TimelineSlider = ({ selectedDate, onDateChange, dateRange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        const currentIndex = dateRange.indexOf(selectedDate);
        if (currentIndex < dateRange.length - 1) {
          onDateChange(dateRange[currentIndex + 1]);
        } else {
          setIsPlaying(false);
        }
      }, 2000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, selectedDate, dateRange, onDateChange]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Calendar className="h-5 w-5 text-green-500" />
          Timeline Control
        </h3>
        <div className="flex items-center gap-4">
          <div className="text-sm font-medium text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg">
            {formatDate(selectedDate)}
          </div>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
          >
            {isPlaying ? <Clock className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}
            {isPlaying ? 'Playing' : 'Play'}
          </button>
        </div>
      </div>
      
      <div className="relative">
        <input
          type="range"
          min="0"
          max={dateRange.length - 1}
          value={dateRange.indexOf(selectedDate)}
          onChange={(e) => onDateChange(dateRange[parseInt(e.target.value)])}
          className="w-full h-3 bg-gradient-to-r from-green-200 to-emerald-200 rounded-full appearance-none cursor-pointer dark:from-green-800 dark:to-emerald-800"
          style={{
            background: `linear-gradient(to right, #10b981 0%, #10b981 ${(dateRange.indexOf(selectedDate) / (dateRange.length - 1)) * 100}%, #e5e7eb ${(dateRange.indexOf(selectedDate) / (dateRange.length - 1)) * 100}%, #e5e7eb 100%)`
          }}
        />
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-3">
          <span className="bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-sm">
            {formatDate(dateRange[0])}
          </span>
          <span className="bg-white dark:bg-gray-800 px-2 py-1 rounded shadow-sm">
            {formatDate(dateRange[dateRange.length - 1])}
          </span>
        </div>
      </div>
    </div>
  );
};

const InteractiveMap = ({ selectedDate, selectedBatch }) => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [mapView, setMapView] = useState('satellite');
  
  const getMarkerIcon = (type) => {
    const iconMap = {
      'collection': { icon: <MapPin className="h-5 w-5" />, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/30' },
      'processing': { icon: <Factory className="h-5 w-5" />, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/30' },
      'testing': { icon: <FlaskConical className="h-5 w-5" />, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30' },
      'manufacturing': { icon: <Store className="h-5 w-5" />, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900/30' },
      'distribution': { icon: <Truck className="h-5 w-5" />, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' }
    };
    return iconMap[type] || { icon: <MapPin className="h-5 w-5" />, color: 'text-gray-500', bg: 'bg-gray-100' };
  };

  const filteredEvents = selectedBatch?.timeline?.filter(event => 
    new Date(event.timestamp) <= new Date(selectedDate)
  ) || [];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Globe className="h-5 w-5 text-blue-500" />
          Interactive Supply Chain Map
        </h3>
        <div className="flex items-center gap-2">
          <select 
            value={mapView} 
            onChange={(e) => setMapView(e.target.value)}
            className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="satellite">Satellite</option>
            <option value="terrain">Terrain</option>
            <option value="roadmap">Roadmap</option>
          </select>
          <button className="p-1 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>
      
      <div className="relative bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 rounded-xl h-96 overflow-hidden border-2 border-gray-200 dark:border-gray-600">
        {/* Enhanced Map Background */}
        <div className="absolute inset-0 opacity-40">
          <svg className="w-full h-full" viewBox="0 0 400 300">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e5e7eb" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <path d="M0,150 Q100,50 200,150 T400,150" stroke="#10b981" strokeWidth="3" fill="none" opacity="0.6" />
            <path d="M50,100 Q150,200 250,100 T350,100" stroke="#3b82f6" strokeWidth="2" fill="none" opacity="0.4" />
            <circle cx="100" cy="80" r="30" fill="#10b981" opacity="0.1" />
            <circle cx="200" cy="120" r="25" fill="#f59e0b" opacity="0.1" />
            <circle cx="300" cy="90" r="35" fill="#8b5cf6" opacity="0.1" />
          </svg>
        </div>
        
        {/* Enhanced Location Markers */}
        {filteredEvents.map((event, index) => {
          const marker = getMarkerIcon(event.type);
          return (
            <div
              key={event.id}
              className="absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 hover:scale-110 transition-all duration-300 hover:z-10"
              style={{
                left: `${15 + (index * 18)}%`,
                top: `${25 + (index % 3) * 25}%`
              }}
              onClick={() => setSelectedLocation(event)}
            >
              <div className={`${marker.bg} p-3 rounded-full shadow-lg border-2 border-white dark:border-gray-700 hover:shadow-xl transition-all duration-300`}>
                <div className={marker.color}>
                  {marker.icon}
                </div>
              </div>
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity whitespace-nowrap">
                {event.location.name}
              </div>
            </div>
          );
        })}
        
        {/* Enhanced Connection Lines with Animation */}
        <svg className="absolute inset-0 pointer-events-none">
          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8"/>
              <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.6"/>
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.4"/>
            </linearGradient>
          </defs>
          {filteredEvents.map((event, index) => {
            if (index === 0) return null;
            const prevX = 15 + ((index - 1) * 18);
            const prevY = 25 + ((index - 1) % 3) * 25;
            const currX = 15 + (index * 18);
            const currY = 25 + (index % 3) * 25;
            
            return (
              <g key={`connection-${index}`}>
                <line
                  x1={`${prevX}%`}
                  y1={`${prevY}%`}
                  x2={`${currX}%`}
                  y2={`${currY}%`}
                  stroke="url(#pathGradient)"
                  strokeWidth="3"
                  strokeDasharray="8,4"
                  className="animate-pulse"
                />
                <circle
                  cx={`${(prevX + currX) / 2}%`}
                  cy={`${(prevY + currY) / 2}%`}
                  r="2"
                  fill="#10b981"
                  className="animate-ping"
                />
              </g>
            );
          })}
        </svg>

        {/* Real-time Status Indicators */}
        <div className="absolute top-4 right-4 space-y-2">
          <div className="flex items-center gap-2 bg-white dark:bg-gray-800 px-3 py-1 rounded-lg shadow-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-700 dark:text-gray-300">Live Tracking</span>
          </div>
          <div className="bg-white dark:bg-gray-800 px-3 py-1 rounded-lg shadow-lg">
            <span className="text-xs text-gray-700 dark:text-gray-300">{filteredEvents.length} Locations</span>
          </div>
        </div>
      </div>
      
      {/* Enhanced Location Details Popup */}
      {selectedLocation && (
        <div className="mt-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl border border-gray-200 dark:border-gray-600">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <div className={`${getMarkerIcon(selectedLocation.type).bg} p-2 rounded-lg`}>
                <div className={getMarkerIcon(selectedLocation.type).color}>
                  {getMarkerIcon(selectedLocation.type).icon}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                  {selectedLocation.location.name}
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {new Date(selectedLocation.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
            <button
              onClick={() => setSelectedLocation(null)}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded"
            >
              <MoreVertical className="h-4 w-4" />
            </button>
          </div>

          {selectedLocation.photos && (
            <div className="mb-4">
              <img 
                src={selectedLocation.photos[0]} 
                alt="Location" 
                className="w-full h-48 object-cover rounded-lg shadow-md"
              />
            </div>
          )}

          {/* Weather Information */}
          {selectedLocation.weather && (
            <div className="mb-4 p-3 bg-white dark:bg-gray-800 rounded-lg">
              <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2 flex items-center gap-1">
                <Thermometer className="h-4 w-4" />
                Weather Conditions
              </h5>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Temperature:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedLocation.weather.temp}°C</p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Humidity:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedLocation.weather.humidity}%</p>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Condition:</span>
                  <p className="font-medium text-gray-900 dark:text-white">{selectedLocation.weather.condition}</p>
                </div>
              </div>
            </div>
          )}

          {/* Detailed Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {Object.entries(selectedLocation.details).map(([key, value]) => (
              <div key={key} className="flex justify-between items-center p-3 bg-white dark:bg-gray-800 rounded-lg">
                <span className="capitalize text-gray-600 dark:text-gray-400">{key.replace(/([A-Z])/g, ' $1')}:</span>
                <span className="font-medium text-gray-900 dark:text-white">{value.toString()}</span>
              </div>
            ))}
          </div>

          {/* Blockchain Verification */}
          {selectedLocation.blockchainHash && (
            <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700/50">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-800 dark:text-green-300">Blockchain Verified</span>
              </div>
              <p className="text-xs text-green-700 dark:text-green-400 font-mono">
                Hash: {selectedLocation.blockchainHash}
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-4 flex gap-2">
            <button className="flex items-center gap-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
              <Eye className="h-4 w-4" />
              View Details
            </button>
            <button className="flex items-center gap-1 px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm">
              <Download className="h-4 w-4" />
              Export
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const EnhancedQualityMetrics = ({ batch }) => {
  const metrics = batch?.qualityMetrics || {};
  
  const GaugeChart = ({ label, value, max, status, unit = '', history = [] }) => {
    const percentage = typeof value === 'number' ? Math.min((value / max) * 100, 100) : (value ? 100 : 0);
    const getStatusColor = (status) => {
      switch(status) {
        case 'excellent': return { color: 'text-emerald-500', stroke: '#10b981', bg: 'bg-emerald-50 dark:bg-emerald-900/20' };
        case 'good': return { color: 'text-blue-500', stroke: '#3b82f6', bg: 'bg-blue-50 dark:bg-blue-900/20' };
        case 'pass': return { color: 'text-green-500', stroke: '#22c55e', bg: 'bg-green-50 dark:bg-green-900/20' };
        case 'optimal': return { color: 'text-purple-500', stroke: '#8b5cf6', bg: 'bg-purple-50 dark:bg-purple-900/20' };
        default: return { color: 'text-red-500', stroke: '#ef4444', bg: 'bg-red-50 dark:bg-red-900/20' };
      }
    };
    
    const statusStyle = getStatusColor(status);
    
    return (
      <div className={`text-center p-4 rounded-xl ${statusStyle.bg} border border-gray-200 dark:border-gray-700`}>
        <div className="relative w-24 h-24 mx-auto mb-3">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="2"
            />
            <path
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              fill="none"
              stroke={statusStyle.stroke}
              strokeWidth="3"
              strokeDasharray={`${percentage}, 100`}
              className="animate-pulse"
              style={{
                strokeLinecap: 'round',
                transition: 'stroke-dasharray 1s ease-in-out'
              }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-lg font-bold ${statusStyle.color}`}>
              {typeof value === 'number' ? value.toFixed(1) + unit : (value ? '✓' : '✗')}
            </span>
            {history.length > 0 && (
              <div className="flex items-center mt-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-xs text-gray-600 ml-1">+{((value - history[0]) / history[0] * 100).toFixed(1)}%</span>
              </div>
            )}
          </div>
        </div>
        <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
        <p className={`text-xs ${statusStyle.color} capitalize font-medium`}>{status}</p>
      </div>
    );
  };

  const radarData = [
    { subject: 'Purity', A: metrics.overallScore || 0, fullMark: 100 },
    { subject: 'Potency', A: 92, fullMark: 100 },
    { subject: 'Safety', A: 98, fullMark: 100 },
    { subject: 'Compliance', A: 95, fullMark: 100 },
    { subject: 'Sustainability', A: batch?.sustainabilityScore || 0, fullMark: 100 },
    { subject: 'Traceability', A: 100, fullMark: 100 }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-blue-500" />
          Quality Analytics
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 dark:text-gray-400">Grade: </span>
          <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-xs font-medium">
            {metrics.grade || 'N/A'}
          </span>
        </div>
      </div>
      
      {/* Quality Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <GaugeChart
          label="Moisture"
          value={metrics.moisture?.value}
          max={15}
          status={metrics.moisture?.status}
          unit="%"
          history={metrics.moisture?.history}
        />
        <GaugeChart
          label="Active Compounds"
          value={metrics.withanolides?.value || metrics.curcumin?.value || metrics.bacosides?.value}
          max={10}
          status="excellent"
          unit="%"
        />
        <GaugeChart
          label="Purity"
          value={metrics.pesticides?.value === 0}
          max={1}
          status={metrics.pesticides?.status}
        />
        <GaugeChart
          label="DNA Verified"
          value={metrics.dnaBarcode?.value}
          max={1}
          status={metrics.dnaBarcode?.status}
        />
      </div>

      {/* Radar Chart */}
      <div className="mb-6">
        <h4 className="text-md font-medium text-gray-900 dark:text-white mb-4">Quality Profile</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
              <Radar
                name="Quality Score"
                dataKey="A"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.2}
                strokeWidth={2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Certification Badges */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <div className="flex items-center space-x-2 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-700/50">
          <Award className="h-4 w-4 text-green-500" />
          <span className="text-sm text-green-700 dark:text-green-300 font-medium">Organic Certified</span>
        </div>
        <div className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-700/50">
          <Droplets className="h-4 w-4 text-blue-500" />
          <span className="text-sm text-blue-700 dark:text-blue-300 font-medium">Water Efficient</span>
        </div>
        <div className="flex items-center space-x-2 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-700/50">
          <Dna className="h-4 w-4 text-purple-500" />
          <span className="text-sm text-purple-700 dark:text-purple-300 font-medium">DNA Verified</span>
        </div>
      </div>

      {/* Test Results Summary */}
      <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
        <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Latest Test Results</h5>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Heavy Metals:</span>
            <span className="font-medium text-green-600 dark:text-green-400">Within Limits</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Microbial Count:</span>
            <span className="font-medium text-green-600 dark:text-green-400">Safe</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">Shelf Life:</span>
            <span className="font-medium text-gray-900 dark:text-white">3 Years</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const EnhancedCollectorProfiles = ({ collectors }) => {
  const [selectedCollector, setSelectedCollector] = useState(null);
  const [sortBy, setSortBy] = useState('rating');

  const sortedCollectors = [...collectors].sort((a, b) => {
    switch(sortBy) {
      case 'rating': return b.rating - a.rating;
      case 'experience': return parseInt(b.experience) - parseInt(a.experience);
      case 'batches': return b.totalBatches - a.totalBatches;
      default: return 0;
    }
  });

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <User className="h-5 w-5 text-indigo-500" />
          Collector Network
        </h3>
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
        >
          <option value="rating">Sort by Rating</option>
          <option value="experience">Sort by Experience</option>
          <option value="batches">Sort by Batches</option>
        </select>
      </div>
      
      <div className="space-y-4">
        {sortedCollectors.map((collector) => (
          <div
            key={collector.id}
            className="p-4 border border-gray-200 dark:border-gray-600 rounded-xl hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-green-300 dark:hover:border-green-600"
            onClick={() => setSelectedCollector(selectedCollector?.id === collector.id ? null : collector)}
          >
            <div className="flex items-start space-x-4">
              <div className="relative">
                <img
                  src={collector.photo}
                  alt={collector.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-gray-200 dark:border-gray-600"
                />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-4 w-4 text-white" />
                </div>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white text-lg">
                    {collector.name}
                  </h4>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">{collector.rating}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Location</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{collector.location}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Experience</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{collector.experience}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Batches</p>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{collector.totalBatches}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 dark:text-gray-400">Status</p>
                    <p className="text-sm font-medium text-green-600 dark:text-green-400">{collector.recentActivity ? 'Active' : 'Idle'}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-3">
                  {collector.certification.map((cert, index) => (
                    <span
                      key={index}
                      className="inline-block px-2 py-1 text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full font-medium"
                    >
                      {cert}
                    </span>
                  ))}
                  {collector.farmDetails.carbonNeutral && (
                    <span className="inline-block px-2 py-1 text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full font-medium flex items-center gap-1">
                      <TreePine className="h-3 w-3" />
                      Carbon Neutral
                    </span>
                  )}
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-400 italic">
                  {collector.recentActivity}
                </p>
              </div>
            </div>
            
            {selectedCollector?.id === collector.id && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600 space-y-4">
                {/* Farm Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                    <h5 className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">Farm Size</h5>
                    <p className="text-lg font-bold text-blue-900 dark:text-blue-100">{collector.farmDetails.size}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg">
                    <h5 className="text-sm font-medium text-green-800 dark:text-green-300 mb-2">Sustainability</h5>
                    <p className="text-lg font-bold text-green-900 dark:text-green-100">{collector.farmDetails.sustainabilityScore}%</p>
                  </div>
                  <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg">
                    <h5 className="text-sm font-medium text-purple-800 dark:text-purple-300 mb-2">Annual Production</h5>
                    <p className="text-lg font-bold text-purple-900 dark:text-purple-100">{collector.farmDetails.annualProduction}</p>
                  </div>
                </div>

                {/* Specialties */}
                <div>
                  <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Specialties</h5>
                  <div className="flex flex-wrap gap-2">
                    {collector.farmDetails.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="inline-block px-3 py-1 text-sm bg-indigo-100 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300 rounded-full font-medium"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sustainable Practices */}
                <div>
                  <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Sustainable Practices</h5>
                  <div className="grid grid-cols-2 gap-2">
                    {collector.farmDetails.practices.map((practice, index) => (
                      <div key={index} className="flex items-center gap-2 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-sm text-green-800 dark:text-green-300">{practice}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <div>
                    <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Contact</h5>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{collector.contact.phone}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{collector.contact.email}</p>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-gray-900 dark:text-white mb-2">Payment</h5>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{collector.bankDetails.paymentMethod}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const TrendsAnalytics = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-green-500" />
        Supply Chain Trends
      </h3>
      
      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={trendData}>
            <defs>
              <linearGradient id="colorBatches" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
              </linearGradient>
              <linearGradient id="colorQuality" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="batches"
              stroke="#10b981"
              fillOpacity={1}
              fill="url(#colorBatches)"
              name="Batches Processed"
            />
            <Area
              type="monotone"
              dataKey="quality"
              stroke="#3b82f6"
              fillOpacity={1}
              fill="url(#colorQuality)"
              name="Quality Score"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">+23%</p>
          <p className="text-sm text-green-700 dark:text-green-300">Batch Volume Growth</p>
        </div>
        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">94%</p>
          <p className="text-sm text-blue-700 dark:text-blue-300">Avg Quality Score</p>
        </div>
      </div>
    </div>
  );
};

const ComplianceOverview = () => {
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6'];
  
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        <Shield className="h-5 w-5 text-blue-500" />
        Compliance Status
      </h3>
      
      <div className="h-48 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={complianceData}
              cx="50%"
              cy="50%"
              innerRadius={40}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {complianceData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      
      <div className="space-y-2">
        {complianceData.map((item, index) => (
          <div key={index} className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.color}}></div>
              <span className="text-sm font-medium text-gray-900 dark:text-white">{item.name}</span>
            </div>
            <span className="text-sm text-gray-600 dark:text-gray-400">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const EnhancedSankeyDiagram = () => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Activity className="h-5 w-5 text-purple-500" />
          Material Flow Analysis
        </h3>
        <div className="text-sm text-gray-600 dark:text-gray-400">
          Loss Rate: <span className="font-medium text-red-500">12%</span>
        </div>
      </div>
      
      <div className="h-80 relative">
        <svg viewBox="0 0 500 300" className="w-full h-full">
          <defs>
            <linearGradient id="flow1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10b981" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.6"/>
            </linearGradient>
            <linearGradient id="flow2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.6"/>
            </linearGradient>
            <linearGradient id="flow3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6"/>
            </linearGradient>
            <linearGradient id="flow4" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8"/>
              <stop offset="100%" stopColor="#ef4444" stopOpacity="0.6"/>
            </linearGradient>
          </defs>
          
          {/* Enhanced Nodes with shadows */}
          <g filter="drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))">
            <rect x="20" y="120" width="70" height="60" fill="#10b981" rx="8" />
            <rect x="130" y="110" width="70" height="80" fill="#f59e0b" rx="8" />
            <rect x="240" y="115" width="70" height="70" fill="#3b82f6" rx="8" />
            <rect x="350" y="118" width="70" height="64" fill="#8b5cf6" rx="8" />
            <rect x="460" y="125" width="20" height="50" fill="#ef4444" rx="4" />
          </g>
          
          {/* Enhanced Flow paths with better curves */}
          <path d="M 90 140 Q 110 130 130 135 L 130 175 Q 110 170 90 160 Z" fill="url(#flow1)" opacity="0.7"/>
          <path d="M 200 140 Q 220 135 240 140 L 240 165 Q 220 165 200 165 Z" fill="url(#flow2)" opacity="0.7"/>
          <path d="M 310 145 Q 330 143 350 145 L 350 165 Q 330 163 310 160 Z" fill="url(#flow3)" opacity="0.7"/>
          <path d="M 420 148 Q 440 147 460 148 L 460 152 Q 440 151 420 150 Z" fill="url(#flow4)" opacity="0.7"/>
          
          {/* Waste streams */}
          <path d="M 165 190 L 165 220 Q 165 225 160 225 L 140 225" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,2" opacity="0.6" />
          <path d="M 275 185 L 275 210 Q 275 215 270 215 L 250 215" stroke="#ef4444" strokeWidth="2" strokeDasharray="4,2" opacity="0.6" />
          
          {/* Labels with better positioning */}
          <text x="55" y="200" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-sm font-medium">
            Collection
          </text>
          <text x="55" y="215" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">
            1,550kg
          </text>
          
          <text x="165" y="200" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-sm font-medium">
            Processing
          </text>
          <text x="165" y="215" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">
            1,400kg
          </text>
          
          <text x="275" y="200" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-sm font-medium">
            Quality Control
          </text>
          <text x="275" y="215" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">
            1,350kg
          </text>
          
          <text x="385" y="200" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-sm font-medium">
            Manufacturing
          </text>
          <text x="385" y="215" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">
            1,300kg
          </text>
          
          <text x="470" y="200" textAnchor="middle" className="fill-gray-700 dark:fill-gray-300 text-sm font-medium">
            Distribution
          </text>
          <text x="470" y="215" textAnchor="middle" className="fill-gray-600 dark:fill-gray-400 text-xs">
            1,200kg
          </text>
          
          {/* Loss indicators */}
          <text x="130" y="240" textAnchor="middle" className="fill-red-500 text-xs">10% Loss</text>
          <text x="240" y="230" textAnchor="middle" className="fill-red-500 text-xs">4% Loss</text>
        </svg>
      </div>
      
      <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <p className="font-medium text-green-800 dark:text-green-300">Input</p>
          <p className="text-lg font-bold text-green-600">1,550kg</p>
        </div>
        <div className="text-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
          <p className="font-medium text-red-800 dark:text-red-300">Total Loss</p>
          <p className="text-lg font-bold text-red-600">350kg</p>
        </div>
        <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="font-medium text-blue-800 dark:text-blue-300">Output</p>
          <p className="text-lg font-bold text-blue-600">1,200kg</p>
        </div>
      </div>
    </div>
  );
};

const BatchSelector = ({ batches, selectedBatch, onBatchSelect }) => {
  const getStatusColor = (status) => {
    switch(status) {
      case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'In Processing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'In Transit': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'Collection': return 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const getPriorityIcon = (priority) => {
    switch(priority) {
      case 'High': return <Zap className="h-3 w-3 text-red-500" />;
      case 'Medium': return <Clock className="h-3 w-3 text-yellow-500" />;
      default: return <Activity className="h-3 w-3 text-gray-500" />;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl border dark:border-gray-700 mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
          <Package className="h-5 w-5 text-indigo-500" />
          Active Batches
        </h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 flex items-center gap-1">
          <Eye className="h-4 w-4" />
          View All
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {batches.map((batch) => (
          <div
            key={batch.id}
            onClick={() => onBatchSelect(batch)}
            className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:shadow-lg ${
              selectedBatch?.id === batch.id
                ? 'border-green-500 bg-green-50 dark:bg-green-900/20 shadow-lg'
                : 'border-gray-200 dark:border-gray-600 hover:border-green-300 dark:hover:border-green-600'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <h4 className="font-semibold text-gray-900 dark:text-white">{batch.id}</h4>
                {getPriorityIcon(batch.priority)}
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(batch.status)}`}>
                {batch.status}
              </span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Leaf className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">{batch.herb}</span>
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400 italic">
                {batch.scientificName}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3 w-3 text-gray-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {batch.currentLocation.name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-3 w-3 text-gray-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {batch.batchSize}
                </span>
              </div>
            </div>
            
            <div className="mt-3 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  Score: {batch.qualityMetrics.overallScore}%
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Heart className="h-3 w-3 text-red-400" />
                <span className="text-xs text-gray-600 dark:text-gray-400">
                  {batch.carbonFootprint}kg CO₂
                </span>
              </div>
            </div>

            {batch.alerts && batch.alerts.length > 0 && (
              <div className="mt-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                <div className="flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3 text-yellow-600" />
                  <span className="text-xs text-yellow-700 dark:text-yellow-400">
                    {batch.alerts[0].message}
                  </span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Main Dashboard Component
const AyurvedicSupplyChainDashboard = () => {
  const [selectedBatch, setSelectedBatch] = useState(mockBatches[0]);
  const [selectedDate, setSelectedDate] = useState('2024-01-25T07:00:00Z');
  
  const dateRange = [
    '2024-01-15T08:00:00Z',
    '2024-01-16T10:00:00Z',
    '2024-01-18T14:00:00Z',
    '2024-01-20T09:00:00Z',
    '2024-01-22T06:00:00Z',
    '2024-01-24T11:00:00Z',
    '2024-01-25T07:00:00Z'
  ];

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-green-50/30 to-blue-50/30 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-all duration-300">
        <Header />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Stats Overview */}
          <StatsOverview batches={mockBatches} />
          
          {/* Batch Selector */}
          <BatchSelector
            batches={mockBatches}
            selectedBatch={selectedBatch}
            onBatchSelect={setSelectedBatch}
          />
          
          {/* Main Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Timeline Slider */}
              <TimelineSlider
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                dateRange={dateRange}
              />
              
              {/* Interactive Map */}
              <InteractiveMap
                selectedDate={selectedDate}
                selectedBatch={selectedBatch}
              />
              
              {/* Material Flow */}
              <EnhancedSankeyDiagram />
            </div>
            
            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* Quality Metrics */}
              <EnhancedQualityMetrics batch={selectedBatch} />
              
              {/* Trends Analytics */}
              <TrendsAnalytics />
              
              {/* Compliance Overview */}
              <ComplianceOverview />
            </div>
          </div>

          {/* Bottom Section - Full Width */}
          <div className="mt-8">
            <EnhancedCollectorProfiles collectors={mockCollectors} />
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
};

export default AyurvedicSupplyChainDashboard;