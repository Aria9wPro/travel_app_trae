import { citiesData, type Place } from '../data/mockData';

export interface PlanPreferences {
  pace?: 'compact' | 'relaxed' | 'normal';
  schedule?: 'no_morning' | 'no_evening' | 'none';
  transport?: 'public' | 'taxi' | 'fastest' | 'both';
  meals?: ('breakfast' | 'lunch' | 'dinner')[];
  mustVisitPlaces?: string[]; // IDs of attractions/restaurants
  mustVisitHotels?: string[]; // IDs of hotels
}

export interface PlanItem {
  id: string;
  type: 'attraction' | 'restaurant' | 'transport' | 'hotel' | 'rest';
  place?: Place;
  startTime: string;
  endTime: string;
  duration?: number; // for transport in minutes
  detail?: string; 
  price?: number; 
}

export interface DailyPlan {
  day: number;
  items: PlanItem[];
}

export interface TripPlan {
  cityId: string;
  days: number;
  dailyPlans: DailyPlan[];
  prefs: PlanPreferences;
}

const distance = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
  return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
};

export const formatTime = (minutesFromMidnight: number) => {
  const h = Math.floor(minutesFromMidnight / 60);
  const m = Math.floor(minutesFromMidnight % 60);
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
};

const PUBLIC_TRANSPORT_START = 360;
const PUBLIC_TRANSPORT_END = 1380;
const unitToKm = 2;

export const getTransportDetails = (p1: Place, p2: Place, currentTime: number, transportPref: string) => {
  const distKm = distance(p1, p2) * unitToKm;
  
  const taxiTime = Math.ceil((distKm / 30) * 60) || 5;
  const taxiPrice = Math.round(14 + Math.max(0, distKm - 3) * 3);

  const publicTime = Math.ceil((distKm / 15) * 60) + 10;
  const publicPrice = Math.round(3 + Math.floor(distKm / 5));

  const willPublicOperate = currentTime >= PUBLIC_TRANSPORT_START && (currentTime + publicTime) <= PUBLIC_TRANSPORT_END;
  const lineNum = (Math.floor(Math.abs(p1.x + p2.y)) % 10) + 1;

  if (transportPref === 'both') {
    const taxiStr = `打车: ${taxiTime}分钟 (约¥${taxiPrice})`;
    const pubStr = willPublicOperate ? `公交(地铁${lineNum}号线): ${publicTime}分钟 (约¥${publicPrice})` : '公交已停运';
    return {
      mode: 'both',
      time: Math.min(taxiTime, publicTime),
      price: undefined,
      name: `${taxiStr} | ${pubStr}`
    };
  }

  let chosenMode = transportPref;
  if (transportPref === 'fastest') {
    chosenMode = taxiTime < publicTime ? 'taxi' : 'public';
  }

  if (chosenMode === 'public' && !willPublicOperate) {
    chosenMode = 'taxi';
  }

  if (chosenMode === 'taxi') {
    return { mode: 'taxi', time: taxiTime, price: taxiPrice, name: '打车 (Taxi)' };
  } else {
    return { mode: 'public', time: publicTime, price: publicPrice, name: `公共交通 (Metro Line ${lineNum})` };
  }
};

export const generatePlan = (cityId: string, days: number, prefs: PlanPreferences): TripPlan => {
  const city = citiesData[cityId];
  if (!city) throw new Error('City not found');

  const { 
    pace = 'normal', 
    schedule = 'none', 
    transport = 'fastest',
    meals = ['lunch', 'dinner'],
    mustVisitPlaces = [],
    mustVisitHotels = []
  } = prefs;

  const baseHotelId = mustVisitHotels[0];
  const baseHotel = baseHotelId ? (city.hotels.find(h => h.id === baseHotelId) || city.hotels[0]) : city.hotels[0];

  let startOfDay = meals.includes('breakfast') ? 7.5 * 60 : 9 * 60; // 7:30 AM or 9:00 AM
  let endOfDay = 20 * 60; // 8:00 PM

  if (schedule === 'no_morning') startOfDay = 13 * 60;
  if (schedule === 'no_evening') endOfDay = 18 * 60;

  let maxActivityHoursPerDay = 8;
  if (pace === 'compact') maxActivityHoursPerDay = 10;
  if (pace === 'relaxed') maxActivityHoursPerDay = 5;

  const allAttractions = [...city.attractions];
  const allRestaurants = [...city.restaurants];

  const mustVisitSet = new Set(mustVisitPlaces);
  const unvisitedAttractions = allAttractions.filter(a => !mustVisitSet.has(a.id));
  const unvisitedMustAttractions = allAttractions.filter(a => mustVisitSet.has(a.id));

  const availableRestaurants = allRestaurants.filter(r => !mustVisitSet.has(r.id));
  const unvisitedMustRestaurants = allRestaurants.filter(r => mustVisitSet.has(r.id));

  const dailyPlans: DailyPlan[] = [];

  for (let d = 1; d <= days; d++) {
    const items: PlanItem[] = [];
    let currentTime = startOfDay;
    let currentLoc: Place | null = baseHotel;
    let activityHoursToday = 0;
    
    let hadBreakfast = !meals.includes('breakfast');
    let hadLunch = !meals.includes('lunch');
    let hadDinner = !meals.includes('dinner');

    // Start day at hotel
    if (baseHotel && currentTime === startOfDay) {
      items.push({
        id: `h_${d}_start`,
        type: 'hotel',
        place: baseHotel,
        startTime: formatTime(currentTime),
        endTime: formatTime(currentTime)
      });
    }

    while (currentTime < endOfDay && activityHoursToday < maxActivityHoursPerDay) {
      // Check for meals
      const isBreakfastTime = currentTime >= 7 * 60 && currentTime < 9 * 60;
      const isLunchTime = currentTime >= 11 * 60 && currentTime < 14 * 60;
      const isDinnerTime = currentTime >= 17 * 60 && currentTime < 20 * 60;

      if ((isBreakfastTime && !hadBreakfast) || (isLunchTime && !hadLunch) || (isDinnerTime && !hadDinner)) {
        const restsToConsider = unvisitedMustRestaurants.length > 0 ? unvisitedMustRestaurants : availableRestaurants;
        
        if (restsToConsider.length > 0) {
          const openRests = restsToConsider.filter(r => {
            const open = r.openTime ?? 0;
            const close = r.closeTime ?? 1440;
            const visitTime = r.duration * 60;
            return currentTime >= open && (currentTime + visitTime) <= close;
          });

          if (openRests.length > 0) {
            openRests.sort((a, b) => {
              if (!currentLoc) return 0;
              return distance(currentLoc, a) - distance(currentLoc, b);
            });
            const rest = openRests[0];
            
            if (unvisitedMustRestaurants.includes(rest)) {
              unvisitedMustRestaurants.splice(unvisitedMustRestaurants.indexOf(rest), 1);
            } else {
              availableRestaurants.splice(availableRestaurants.indexOf(rest), 1);
            }
            
            if (currentLoc && currentLoc.id !== rest.id) {
              const trans = getTransportDetails(currentLoc, rest, currentTime, transport);
              items.push({
                id: `t_${d}_${currentTime}`,
                type: 'transport',
                startTime: formatTime(currentTime),
                endTime: formatTime(currentTime + trans.time),
                duration: trans.time,
                detail: trans.name,
                price: trans.price
              });
              currentTime += trans.time;
            }

            const open = rest.openTime ?? 0;
            if (currentTime < open) currentTime = open;

            const eatTime = rest.duration * 60;
            items.push({
              id: `r_${d}_${currentTime}`,
              type: 'restaurant',
              place: rest,
              startTime: formatTime(currentTime),
              endTime: formatTime(currentTime + eatTime)
            });
            currentTime += eatTime;
            currentLoc = rest;

            if (isBreakfastTime) hadBreakfast = true;
            else if (isLunchTime) hadLunch = true;
            else hadDinner = true;
            continue; 
          }
        }
      }

      // Find next attraction
      let attrsToConsider = unvisitedMustAttractions.length > 0 ? unvisitedMustAttractions : unvisitedAttractions;
      
      const openAttrs = attrsToConsider.filter(a => {
        const open = a.openTime ?? 0;
        const close = a.closeTime ?? 1440;
        const estTrans = currentLoc ? 20 : 0;
        const arrivalTime = Math.max(currentTime + estTrans, open);
        const visitTime = a.duration * 60;
        return (arrivalTime + visitTime) <= close;
      });

      if (openAttrs.length === 0) {
        if (unvisitedMustAttractions.length > 0) {
          const fallbackOpenAttrs = unvisitedAttractions.filter(a => {
            const open = a.openTime ?? 0;
            const close = a.closeTime ?? 1440;
            const estTrans = currentLoc ? 20 : 0;
            const arrivalTime = Math.max(currentTime + estTrans, open);
            const visitTime = a.duration * 60;
            return (arrivalTime + visitTime) <= close;
          });
          if (fallbackOpenAttrs.length > 0) {
            attrsToConsider = unvisitedAttractions;
            openAttrs.push(...fallbackOpenAttrs);
          }
        }
      }

      if (openAttrs.length === 0) {
        // If we still have no attractions, add free time to pad the day so it isn't empty
        const freeTimeDuration = 120; // 2 hours
        items.push({
          id: `free_${d}_${currentTime}`,
          type: 'rest',
          place: { id: `free_${d}_${currentTime}`, name: '自由活动 / 休息', duration: 2, x: currentLoc?.x || 0, y: currentLoc?.y || 0, type: 'rest' },
          startTime: formatTime(currentTime),
          endTime: formatTime(currentTime + freeTimeDuration)
        });
        currentTime += freeTimeDuration;
        activityHoursToday += 2;
        continue;
      }

      openAttrs.sort((a, b) => {
        if (!currentLoc) return 0;
        return distance(currentLoc, a) - distance(currentLoc, b);
      });
      const nextAttraction = openAttrs[0];

      if (unvisitedMustAttractions.includes(nextAttraction)) {
        unvisitedMustAttractions.splice(unvisitedMustAttractions.indexOf(nextAttraction), 1);
      } else {
        unvisitedAttractions.splice(unvisitedAttractions.indexOf(nextAttraction), 1);
      }

      if (currentLoc && currentLoc.id !== nextAttraction.id) {
        const trans = getTransportDetails(currentLoc, nextAttraction, currentTime, transport);
        items.push({
          id: `t_${d}_${currentTime}`,
          type: 'transport',
          startTime: formatTime(currentTime),
          endTime: formatTime(currentTime + trans.time),
          duration: trans.time,
          detail: trans.name,
          price: trans.price
        });
        currentTime += trans.time;
      }

      const open = nextAttraction.openTime ?? 0;
      if (currentTime < open) currentTime = open;

      const visitTime = nextAttraction.duration * 60;
      items.push({
        id: `a_${d}_${currentTime}`,
        type: 'attraction',
        place: nextAttraction,
        startTime: formatTime(currentTime),
        endTime: formatTime(currentTime + visitTime)
      });
      
      currentTime += visitTime;
      activityHoursToday += nextAttraction.duration;
      currentLoc = nextAttraction;
    }

    // End day at hotel
    if (baseHotel && currentLoc && currentLoc.id !== baseHotel.id) {
      const trans = getTransportDetails(currentLoc, baseHotel, currentTime, transport);
      items.push({
        id: `t_${d}_${currentTime}_end`,
        type: 'transport',
        startTime: formatTime(currentTime),
        endTime: formatTime(currentTime + trans.time),
        duration: trans.time,
        detail: trans.name,
        price: trans.price
      });
      currentTime += trans.time;
      items.push({
        id: `h_${d}_end`,
        type: 'hotel',
        place: baseHotel,
        startTime: formatTime(currentTime),
        endTime: formatTime(currentTime)
      });
    }

    if (items.length > 0) {
      dailyPlans.push({ day: d, items });
    }
  }

  return {
    cityId,
    days,
    dailyPlans,
    prefs
  };
};