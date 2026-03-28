import { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { MapPin, Calendar, Clock, Car, Navigation, Utensils, Settings2, X, GripVertical, Plus, BedDouble, CloudSun } from 'lucide-react';
import { citiesData } from '../data/mockData';
import { generatePlan, getTransportDetails, formatTime, type PlanPreferences, type TripPlan, type PlanItem } from '../utils/planGenerator';
import { type Place } from '../data/mockData';

const generateId = () => "id_" + Math.random().toString(36).substring(2, 9);

const parseTime = (timeStr: string) => {
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
};

const calculateDistance = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
  return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
};

const recalculateDayItems = (places: PlanItem[], dayIndex: number, startMins: number, transportPref: string) => {
  let currentTime = startMins;
  const newItems: PlanItem[] = [];
  let prevPlace: Place | null = null;

  for (const p of places) {
    if (prevPlace && p.place) {
       if (p.type === 'rest') {
         p.place.x = prevPlace.x;
         p.place.y = prevPlace.y;
       }
       
       if (prevPlace.x !== undefined && p.place.x !== undefined) {
         const dist = calculateDistance(prevPlace, p.place);
         if (dist > 0 && p.type !== 'hotel' && prevPlace.type !== 'hotel') {
           const transport = getTransportDetails(prevPlace, p.place, currentTime, transportPref);
           newItems.push({
             id: `t_${dayIndex}_${currentTime}_${Math.random()}`,
             type: 'transport',
             startTime: formatTime(currentTime),
             endTime: formatTime(currentTime + transport.time),
             duration: transport.time,
             detail: transport.name,
             price: transport.price
           });
           currentTime += transport.time;
         } else if (dist > 0 && (p.type === 'hotel' || prevPlace.type === 'hotel')) {
           const transport = getTransportDetails(prevPlace, p.place, currentTime, transportPref);
           newItems.push({
             id: `t_${dayIndex}_${currentTime}_${Math.random()}`,
             type: 'transport',
             startTime: formatTime(currentTime),
             endTime: formatTime(currentTime + transport.time),
             duration: transport.time,
             detail: transport.name,
             price: transport.price
           });
           currentTime += transport.time;
         }
       }
    }
    
    const durationMins = p.type === 'hotel' ? 0 : ((p.place?.duration || 1) * 60);
    
    const newP = { ...p, startTime: formatTime(currentTime), endTime: formatTime(currentTime + durationMins) };
    newItems.push(newP);
    currentTime += durationMins;
    prevPlace = p.place || null;
  }
  return newItems;
};

const getMockWeather = (dateStr: string, dayOffset: number) => {
  if (!dateStr) return null;
  const weathers = ['晴 (Sunny)', '多云 (Cloudy)', '阴 (Overcast)', '小雨 (Light Rain)', '阵雨 (Showers)'];
  const temps = ['22°C - 28°C', '20°C - 25°C', '18°C - 24°C', '24°C - 30°C', '19°C - 26°C'];
  
  const hash = dateStr.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) + dayOffset;
  const w = weathers[hash % weathers.length];
  const t = temps[(hash + 3) % temps.length];
  
  return `${w}, ${t}`;
};

const getDisplayDate = (dateStr: string, dayOffset: number) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  d.setDate(d.getDate() + dayOffset);
  const month = (d.getMonth() + 1).toString().padStart(2, '0');
  const day = d.getDate().toString().padStart(2, '0');
  return `${d.getFullYear()}-${month}-${day}`;
};

export function SmartPlanSection() {
  const [cityId, setCityId] = useState('shanghai');
  const [days, setDays] = useState(3);
  const [startDate, setStartDate] = useState('');
  
  const [showPrefs, setShowPrefs] = useState(false);
  const [pace, setPace] = useState<'compact' | 'relaxed' | 'normal'>('normal');
  const [schedule, setSchedule] = useState<'no_morning' | 'no_evening' | 'none'>('none');
  const [transport, setTransport] = useState<'public' | 'taxi' | 'fastest' | 'both'>('fastest');
  
  const [meals, setMeals] = useState<('breakfast' | 'lunch' | 'dinner')[]>(['lunch', 'dinner']);
  const [mustVisitAttractions, setMustVisitAttractions] = useState<string[]>([]);
  const [mustVisitRestaurants, setMustVisitRestaurants] = useState<string[]>([]);
  const [mustVisitHotels, setMustVisitHotels] = useState<string[]>([]);

  const [plan, setPlan] = useState<TripPlan | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);

  const city = citiesData[cityId];

  const handleCityChange = (newCityId: string) => {
    setCityId(newCityId);
    setMustVisitAttractions([]);
    setMustVisitRestaurants([]);
    setMustVisitHotels([]);
  };

  const handleMealToggle = (meal: 'breakfast' | 'lunch' | 'dinner') => {
    setMeals(prev => 
      prev.includes(meal) ? prev.filter(m => m !== meal) : [...prev, meal]
    );
  };


  const handleGenerate = () => {
    const prefs: PlanPreferences = { 
      pace, 
      schedule, 
      transport, 
      meals, 
      mustVisitPlaces: [...mustVisitAttractions, ...mustVisitRestaurants],
      mustVisitHotels
    };
    const result = generatePlan(cityId, days, prefs);
    setPlan(result);
    setIsEditMode(false);
  };

  const handleReorder = (dayIndex: number, newPlacesOnly: PlanItem[]) => {
    if (!plan) return;
    const newPlan = { ...plan };
    const dp = newPlan.dailyPlans[dayIndex];
    
    let startMins = 9 * 60;
    if (dp.items.length > 0) {
      startMins = parseTime(dp.items[0].startTime);
    }
  
    dp.items = recalculateDayItems(newPlacesOnly, dayIndex, startMins, plan.prefs.transport || 'fastest');
    setPlan(newPlan);
  };

  const handleAddRest = (dayIndex: number) => {
    if (!plan) return;
    const newPlan = { ...plan };
    const dp = newPlan.dailyPlans[dayIndex];
    
    const placesOnly = dp.items.filter(item => item.type !== 'transport');
    const restId = generateId();
    const restItem: PlanItem = {
      id: restId,
      type: 'rest',
      place: {
        id: restId,
        name: '自定义休息',
        duration: 1, 
        x: 0,
        y: 0,
        type: 'rest'
      },
      startTime: '',
      endTime: ''
    };
    placesOnly.push(restItem);
    
    let startMins = 9 * 60;
    if (dp.items.length > 0) startMins = parseTime(dp.items[0].startTime);
    
    dp.items = recalculateDayItems(placesOnly, dayIndex, startMins, plan.prefs.transport || 'fastest');
    setPlan(newPlan);
  };

  const handleDurationChange = (dayIndex: number, itemId: string, newDuration: number) => {
    if (!plan || isNaN(newDuration) || newDuration <= 0) return;
    const newPlan = { ...plan };
    const dp = newPlan.dailyPlans[dayIndex];
    
    const placesOnly = dp.items.filter(item => item.type !== 'transport').map(item => {
      if (item.id === itemId && item.place) {
        return {
          ...item,
          place: { ...item.place, duration: newDuration }
        };
      }
      return item;
    });

    let startMins = 9 * 60;
    if (dp.items.length > 0) startMins = parseTime(dp.items[0].startTime);
    
    dp.items = recalculateDayItems(placesOnly, dayIndex, startMins, plan.prefs.transport || 'fastest');
    setPlan(newPlan);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      {/* Input Form */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">智能行程规划 (Smart Itinerary Planner)</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">选择城市 (City)</label>
            <select 
              value={cityId} 
              onChange={(e) => handleCityChange(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            >
              {Object.values(citiesData).map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">出发日期 (Date)</label>
            <input 
              type="date" 
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition-all text-gray-700"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">游玩天数 (Days)</label>
            <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
              <input 
                type="number" 
                min={1} 
                max={7}
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value) || 1)}
                className="w-full bg-transparent outline-none text-gray-700"
              />
            </div>
          </div>
        </div>

        {/* Custom Destinations */}
        <div className="mb-6 space-y-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">自定义目的地 (Custom Destinations) - 可选</label>
          
          {/* Hotels */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <label className="block text-xs font-bold text-gray-600 mb-2 flex items-center"><BedDouble className="w-4 h-4 mr-1"/> 酒店 (Hotels)</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {mustVisitHotels.map(id => {
                const place = city.hotels.find(p => p.id === id);
                return place ? (
                  <span key={id} className="inline-flex items-center bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium">
                    {place.name}
                    <button onClick={() => setMustVisitHotels(prev => prev.filter(i => i !== id))} className="ml-2 hover:text-indigo-900"><X className="w-3 h-3" /></button>
                  </span>
                ) : null;
              })}
            </div>
            <select 
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              onChange={(e) => {
                if (e.target.value) {
                  const val = e.target.value;
                  if (!mustVisitHotels.includes(val)) setMustVisitHotels(prev => [...prev, val]);
                  e.target.value = "";
                }
              }}
              value=""
            >
              <option value="" disabled>添加想住的酒店...</option>
              {city.hotels.filter(p => !mustVisitHotels.includes(p.id)).map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Attractions */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <label className="block text-xs font-bold text-gray-600 mb-2 flex items-center"><MapPin className="w-4 h-4 mr-1"/> 景点 (Attractions)</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {mustVisitAttractions.map(id => {
                const place = city.attractions.find(p => p.id === id);
                return place ? (
                  <span key={id} className="inline-flex items-center bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                    {place.name}
                    <button onClick={() => setMustVisitAttractions(prev => prev.filter(i => i !== id))} className="ml-2 hover:text-blue-900"><X className="w-3 h-3" /></button>
                  </span>
                ) : null;
              })}
            </div>
            <select 
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              onChange={(e) => {
                if (e.target.value) {
                  const val = e.target.value;
                  if (!mustVisitAttractions.includes(val)) setMustVisitAttractions(prev => [...prev, val]);
                  e.target.value = "";
                }
              }}
              value=""
            >
              <option value="" disabled>添加必去景点...</option>
              {city.attractions.filter(p => !mustVisitAttractions.includes(p.id)).map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {/* Restaurants */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <label className="block text-xs font-bold text-gray-600 mb-2 flex items-center"><Utensils className="w-4 h-4 mr-1"/> 餐厅 (Restaurants)</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {mustVisitRestaurants.map(id => {
                const place = city.restaurants.find(p => p.id === id);
                return place ? (
                  <span key={id} className="inline-flex items-center bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">
                    {place.name}
                    <button onClick={() => setMustVisitRestaurants(prev => prev.filter(i => i !== id))} className="ml-2 hover:text-teal-900"><X className="w-3 h-3" /></button>
                  </span>
                ) : null;
              })}
            </div>
            <select 
              className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              onChange={(e) => {
                if (e.target.value) {
                  const val = e.target.value;
                  if (!mustVisitRestaurants.includes(val)) setMustVisitRestaurants(prev => [...prev, val]);
                  e.target.value = "";
                }
              }}
              value=""
            >
              <option value="" disabled>添加想去的餐厅...</option>
              {city.restaurants.filter(p => !mustVisitRestaurants.includes(p.id)).map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Preferences Toggle */}
        <div className="mb-6">
          <button 
            onClick={() => setShowPrefs(!showPrefs)}
            className="flex items-center text-blue-600 font-medium hover:text-blue-700 transition-colors"
          >
            <Settings2 className="w-4 h-4 mr-2" />
            {showPrefs ? '收起偏好设置 (Hide Preferences)' : '展开偏好设置 (Show Preferences)'}
          </button>
          
          {showPrefs && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }} 
              animate={{ opacity: 1, height: 'auto' }} 
              className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-5 bg-gray-50 rounded-xl border border-gray-100 overflow-hidden"
            >
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">行程节奏 (Pace)</label>
                <select 
                  value={pace} 
                  onChange={(e) => setPace(e.target.value as 'normal' | 'compact' | 'relaxed')}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="normal">适中 (Normal)</option>
                  <option value="compact">紧凑 (Compact)</option>
                  <option value="relaxed">休闲 (Relaxed)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">作息偏好 (Schedule)</label>
                <select 
                  value={schedule} 
                  onChange={(e) => setSchedule(e.target.value as 'none' | 'no_morning' | 'no_evening')}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="none">无限制 (No limit)</option>
                  <option value="no_morning">上午不出门 (No mornings)</option>
                  <option value="no_evening">晚上不出门 (No evenings)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">交通偏好 (Transport)</label>
                <select 
                  value={transport} 
                  onChange={(e) => setTransport(e.target.value as 'fastest' | 'public' | 'taxi' | 'both')}
                  className="w-full bg-white border border-gray-200 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="fastest">时间最短 (Fastest)</option>
                  <option value="both">同时显示公交和打车 (Show Both)</option>
                  <option value="public">公共交通 (Public Transport)</option>
                  <option value="taxi">打车 (Taxi)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">餐厅推荐 (Meals)</label>
                <div className="flex flex-col space-y-2 mt-2">
                  <label className="flex items-center text-sm text-gray-700 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={meals.includes('breakfast')}
                      onChange={() => handleMealToggle('breakfast')}
                      className="mr-2 rounded text-blue-600 focus:ring-blue-500"
                    />
                    推荐早餐 (Breakfast)
                  </label>
                  <label className="flex items-center text-sm text-gray-700 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={meals.includes('lunch')}
                      onChange={() => handleMealToggle('lunch')}
                      className="mr-2 rounded text-blue-600 focus:ring-blue-500"
                    />
                    推荐午餐 (Lunch)
                  </label>
                  <label className="flex items-center text-sm text-gray-700 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={meals.includes('dinner')}
                      onChange={() => handleMealToggle('dinner')}
                      className="mr-2 rounded text-blue-600 focus:ring-blue-500"
                    />
                    推荐晚餐 (Dinner)
                  </label>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <button 
          onClick={handleGenerate}
          className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
        >
          生成智能计划 (Generate Plan)
        </button>
      </div>

      {/* Results Display */}
      {plan && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-2xl font-bold text-gray-900">
              {citiesData[plan.cityId].name} {plan.days}日游计划
            </h3>
            <button 
              onClick={() => setIsEditMode(!isEditMode)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${isEditMode ? 'bg-blue-600 text-white' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'}`}
            >
              {isEditMode ? '完成编辑 (Done Editing)' : '进入编辑模式 (Edit Mode)'}
            </button>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {plan.dailyPlans.map((dp, dayIndex) => {
              const placesOnly = dp.items.filter(item => item.type !== 'transport');
              
              return (
                <div key={dp.day} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-xl font-bold text-blue-600 flex items-center flex-wrap">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 mr-2" />
                        第 {dp.day} 天 (Day {dp.day})
                      </div>
                      {startDate && (
                        <span className="ml-0 sm:ml-3 mt-2 sm:mt-0 text-sm font-normal text-gray-500 flex items-center bg-blue-50 px-2 py-1 rounded-md">
                          {getDisplayDate(startDate, dp.day - 1)}
                          <CloudSun className="w-4 h-4 ml-2 mr-1 text-blue-400" />
                          {getMockWeather(startDate, dp.day - 1)}
                        </span>
                      )}
                    </h4>
                    {isEditMode && (
                      <button 
                        onClick={() => handleAddRest(dayIndex)}
                        className="text-sm flex items-center text-blue-600 hover:text-blue-800 bg-blue-50 px-3 py-1.5 rounded-full"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        添加休息 (Add Rest)
                      </button>
                    )}
                  </div>
                  
                  <div className="relative border-l-2 border-blue-100 ml-4 space-y-6 py-2 flex-grow">
                    {isEditMode ? (
                      <Reorder.Group 
                        axis="y" 
                        values={placesOnly} 
                        onReorder={(newOrder) => handleReorder(dayIndex, newOrder)}
                        className="space-y-4"
                      >
                        {placesOnly.map((item) => {
                          const isRestaurant = item.type === 'restaurant';
                          const isHotel = item.type === 'hotel';
                          const isRest = item.type === 'rest';
                          
                          let Icon = MapPin;
                          let colorClass = 'text-blue-500';
                          let bgClass = 'bg-blue-600';
                          if (isRestaurant) { Icon = Utensils; colorClass = 'text-teal-500'; bgClass = 'bg-teal-500'; }
                          else if (isHotel) { Icon = BedDouble; colorClass = 'text-indigo-500'; bgClass = 'bg-indigo-600'; }
                          else if (isRest) { Icon = Clock; colorClass = 'text-purple-500'; bgClass = 'bg-purple-500'; }

                          return (
                            <Reorder.Item key={item.id} value={item} className="relative pl-8 cursor-grab active:cursor-grabbing">
                              <div className={`absolute w-4 h-4 rounded-full -left-[9px] top-1/2 -translate-y-1/2 border-4 border-white ${bgClass}`}></div>
                              <div className="bg-white border border-blue-200 rounded-xl p-3 shadow-md hover:shadow-lg transition-shadow flex items-center">
                                <GripVertical className="w-5 h-5 text-gray-400 mr-3 flex-shrink-0" />
                                <div className="flex-grow">
                                  <h5 className="font-bold text-gray-800 flex items-center text-base">
                                    <Icon className={`w-4 h-4 mr-2 ${colorClass}`} />
                                    {item.place?.name}
                                  </h5>
                                  <span className="text-xs text-gray-500 mt-1 block">拖动以重新排序 (Drag to reorder)</span>
                                </div>
                                {!isHotel && (
                                  <div className="flex items-center ml-4 space-x-2">
                                    <span className="text-xs text-gray-500">时长(小时):</span>
                                    <input 
                                      type="number" 
                                      min={0.5} 
                                      step={0.5} 
                                      value={item.place?.duration || 1}
                                      onChange={(e) => handleDurationChange(dayIndex, item.id, parseFloat(e.target.value))}
                                      className="w-16 p-1 border border-gray-200 rounded text-sm outline-none focus:ring-1 focus:ring-blue-500 text-center"
                                      onPointerDown={(e) => e.stopPropagation()} // Prevent drag when interacting with input
                                    />
                                  </div>
                                )}
                              </div>
                            </Reorder.Item>
                          );
                        })}
                      </Reorder.Group>
                    ) : (
                      dp.items.map((item) => {
                        if (item.type === 'transport') {
                          return (
                            <div key={item.id} className="relative pl-8">
                              <div className="absolute -left-[14px] top-1/2 -translate-y-1/2 bg-white p-1 rounded-full border border-gray-200">
                                {item.detail?.includes('打车') ? (
                                  <Car className="w-4 h-4 text-gray-500" />
                                ) : (
                                  <Navigation className="w-4 h-4 text-gray-500" />
                                )}
                              </div>
                              <div className="bg-gray-50 rounded-lg p-3 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                <div className="flex flex-col">
                                  <span className="text-gray-800 font-medium">{item.detail}</span>
                                  {item.price !== undefined && (
                                    <span className="text-gray-500 text-xs">预计花费: ¥{item.price} • 用时 {item.duration} 分钟</span>
                                  )}
                                </div>
                                <span className="text-gray-500 whitespace-nowrap">{item.startTime} - {item.endTime}</span>
                              </div>
                            </div>
                          );
                        }
                        
                        const isRestaurant = item.type === 'restaurant';
                        const isHotel = item.type === 'hotel';
                        const isRest = item.type === 'rest';

                        let Icon = MapPin;
                        let colorClass = 'text-blue-500';
                        let bgClass = 'bg-blue-600';
                        if (isRestaurant) { Icon = Utensils; colorClass = 'text-teal-500'; bgClass = 'bg-teal-500'; }
                        else if (isHotel) { Icon = BedDouble; colorClass = 'text-indigo-500'; bgClass = 'bg-indigo-600'; }
                        else if (isRest) { Icon = Clock; colorClass = 'text-purple-500'; bgClass = 'bg-purple-500'; }

                        return (
                          <div key={item.id} className="relative pl-8">
                            <div className={`absolute w-4 h-4 rounded-full -left-[9px] top-4 border-4 border-white ${bgClass}`}></div>
                            <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow">
                              <div className="flex justify-between items-start mb-2">
                                <h5 className="font-bold text-lg flex items-center">
                                  <Icon className={`w-5 h-5 mr-2 ${colorClass}`} />
                                  {item.place?.name}
                                </h5>
                                <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-md whitespace-nowrap">
                                  {item.startTime} - {item.endTime}
                                </span>
                              </div>
                              
                              {item.type === 'attraction' && item.place?.imageUrl && (
                                <div className="mt-3 mb-3 relative rounded-lg overflow-hidden h-32 bg-gray-100">
                                  <img 
                                    src={item.place.imageUrl} 
                                    alt={item.place.name} 
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              )}

                              <div className="flex flex-wrap items-center text-sm text-gray-500 gap-4 mt-2">
                                {item.place?.duration && item.place.duration > 0 && (
                                  <span className="flex items-center"><Clock className="w-3 h-3 mr-1" /> {item.type === 'rest' ? '休息' : '游玩'} {item.place.duration} 小时</span>
                                )}
                                {item.place?.rating && <span className="flex items-center text-yellow-500">★ {item.place.rating}</span>}
                                {item.place?.openTime !== undefined && (
                                  <span className="text-xs bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
                                    营业: {Math.floor(item.place.openTime / 60).toString().padStart(2, '0')}:{(item.place.openTime % 60).toString().padStart(2, '0')} - 
                                    {Math.floor(item.place.closeTime! / 60).toString().padStart(2, '0')}:{(item.place.closeTime! % 60).toString().padStart(2, '0')}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
            {plan.dailyPlans.length === 0 && (
               <div className="col-span-1 lg:col-span-2 bg-gray-50 rounded-2xl p-8 text-center text-gray-500">
                 抱歉，根据您的偏好设置和营业时间限制，未能生成合适的行程。请尝试放宽条件或减少必去地点。
               </div>
            )}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
