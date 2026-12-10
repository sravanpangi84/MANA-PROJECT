import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  APPROVED_VILLAGES,
  INITIAL_COMPLAINTS,
  INITIAL_CUSTOMERS,
  INITIAL_DRIVERS,
  INITIAL_FARE_CONFIG,
  INITIAL_PLATFORM_SETTINGS,
  INITIAL_RIDES,
  POPULAR_ROUTES,
} from '../data/mockData';
import { TRANSLATIONS } from '../data/translations';

const STORAGE_KEY = 'mana_ride_demo_state_v1';
const LANG_KEY = 'mana_ride_lang_v1';

const AppContext = createContext(null);

const DEFAULT_BOOKING_DRAFT = {
  pickupVillageId: 'v-paderu-town',
  pickupLocation: 'Paderu RTC Bus Stand',
  dropVillageId: 'v-vanjangi',
  dropLocation: 'Vanjangi Sunrise Base Point',
  rideType: 'bike', // 'bike' | 'local'
  tripMode: 'one-way', // 'one-way' | 'round-trip'
  isShared: false,
  isScheduled: false,
  scheduledDate: '2026-12-06',
  scheduledTime: '06:00',
  notes: '',
};

/**
 * Computes realistic Paderu ghat-road distance, duration, and fare estimates
 * from selected village coordinates and current admin fare configuration.
 * Structured to be replaced cleanly by a Google Maps Distance Matrix API call later.
 */
export function calculateRouteMetrics(
  pickupVillageId,
  dropVillageId,
  villages,
  fareConfig,
  { rideType = 'bike', tripMode = 'one-way', isShared = false } = {}
) {
  const from = villages.find((v) => v.id === pickupVillageId) || villages[0];
  const to = villages.find((v) => v.id === dropVillageId) || villages[1];

  let oneWayKm = 2.4;
  if (from && to) {
    if (from.id === to.id) {
      oneWayKm = 2.2; // Local intra-village / town ride
    } else {
      const dx = from.x - to.x;
      const dy = from.y - to.y;
      const euclidean = Math.sqrt(dx * dx + dy * dy);
      // Scale SVG coordinate distance to realistic Paderu ghat road km
      oneWayKm = Math.max(2.0, Number((euclidean * 0.42).toFixed(1)));
    }
  }

  const multiplier = tripMode === 'round-trip' ? 2 : 1;
  const totalDistanceKm = Number((oneWayKm * multiplier).toFixed(1));
  const avgSpeedKmh = rideType === 'bike' ? 26 : 22;
  const durationMin = Math.max(
    8,
    Math.round((totalDistanceKm / avgSpeedKmh) * 60 + (tripMode === 'round-trip' ? 10 : 0))
  );

  const calcFareForType = (type) => {
    const base = type === 'bike' ? fareConfig.baseFareBike : fareConfig.baseFareLocal;
    const perKm = type === 'bike' ? fareConfig.perKmBike : fareConfig.perKmLocal;
    let raw = (base + oneWayKm * perKm) * fareConfig.hillRoadFactor;
    if (tripMode === 'round-trip') {
      raw = raw * 2 * (1 - fareConfig.roundTripDiscountPct / 100);
    }
    if (isShared && type === 'bike') {
      // Shared ride applies per-seat cost split / discount
      raw = raw * (1 - fareConfig.shareRideDiscountPct / 100);
    } else if (isShared && type === 'local') {
      raw = raw * (1 - fareConfig.shareRideDiscountPct / 100);
    }
    return Math.max(20, Math.round(raw));
  };

  return {
    fromVillage: from,
    toVillage: to,
    oneWayKm,
    distanceKm: totalDistanceKm,
    durationMin,
    bikeFare: calcFareForType('bike'),
    localFare: calcFareForType('local'),
    estimatedFare: calcFareForType(rideType),
  };
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const savedVillages = parsed.villages || APPROVED_VILLAGES;
      const mergedVillages = [
        ...savedVillages,
        ...APPROVED_VILLAGES.filter(
          (dv) => !savedVillages.some((sv) => sv.id === dv.id)
        ),
      ];
      const savedRoutes = parsed.routes || POPULAR_ROUTES;
      const mergedRoutes = [
        ...savedRoutes,
        ...POPULAR_ROUTES.filter(
          (dr) => !savedRoutes.some((sr) => sr.id === dr.id)
        ),
      ];
      return {
        villages: mergedVillages,
        routes: mergedRoutes,
        fareConfig: parsed.fareConfig || INITIAL_FARE_CONFIG,
        platformSettings: parsed.platformSettings || INITIAL_PLATFORM_SETTINGS,
        customers: parsed.customers || INITIAL_CUSTOMERS,
        drivers: parsed.drivers || INITIAL_DRIVERS,
        rides: parsed.rides || INITIAL_RIDES,
        complaints: parsed.complaints || INITIAL_COMPLAINTS,
        currentCustomerId: parsed.currentCustomerId ?? 'cust-101',
        currentDriverId: parsed.currentDriverId ?? 'drv-201',
        isAdminAuthenticated: parsed.isAdminAuthenticated ?? false,
        activeRideId: parsed.activeRideId ?? 'MR-261205-101',
        bookingDraft: parsed.bookingDraft || DEFAULT_BOOKING_DRAFT,
      };
    }
  } catch {
    // Ignore corrupt storage and fall back to defaults
  }
  return {
    villages: APPROVED_VILLAGES,
    routes: POPULAR_ROUTES,
    fareConfig: INITIAL_FARE_CONFIG,
    platformSettings: INITIAL_PLATFORM_SETTINGS,
    customers: INITIAL_CUSTOMERS,
    drivers: INITIAL_DRIVERS,
    rides: INITIAL_RIDES,
    complaints: INITIAL_COMPLAINTS,
    currentCustomerId: 'cust-101',
    currentDriverId: 'drv-201',
    isAdminAuthenticated: false,
    activeRideId: 'MR-261205-101',
    bookingDraft: DEFAULT_BOOKING_DRAFT,
  };
}

export function AppProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [sosOpen, setSosOpen] = useState(false);
  const [uiTheme, setUiTheme] = useState('starry-ride'); // 'starry-ride' | 'forest-ride' | 'light-blue' | 'deep-navy'
  const [language, setLanguageState] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved && TRANSLATIONS[saved] ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [rejectedRideIdsByDriver, setRejectedRideIdsByDriver] = useState({});

  const setLanguage = (lang) => {
    if (TRANSLATIONS[lang]) {
      setLanguageState(lang);
      try {
        localStorage.setItem(LANG_KEY, lang);
      } catch {
        // Ignore storage errors
      }
    }
  };

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const currentCustomer =
    state.customers.find((c) => c.id === state.currentCustomerId) || null;
  const currentDriver =
    state.drivers.find((d) => d.id === state.currentDriverId) || null;

  const updateBookingDraft = (patch) => {
    setState((prev) => ({
      ...prev,
      bookingDraft: { ...prev.bookingDraft, ...patch },
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setRejectedRideIdsByDriver({});
    setState({
      villages: APPROVED_VILLAGES,
      routes: POPULAR_ROUTES,
      fareConfig: INITIAL_FARE_CONFIG,
      platformSettings: INITIAL_PLATFORM_SETTINGS,
      customers: INITIAL_CUSTOMERS,
      drivers: INITIAL_DRIVERS,
      rides: INITIAL_RIDES,
      complaints: INITIAL_COMPLAINTS,
      currentCustomerId: 'cust-101',
      currentDriverId: 'drv-201',
      isAdminAuthenticated: false,
      activeRideId: 'MR-261205-101',
      bookingDraft: DEFAULT_BOOKING_DRAFT,
    });
  };

  // Auth actions (Frontend Demo — ready for JWT / OTP backend integration)
  const loginCustomer = (phoneOrId) => {
    const match =
      state.customers.find(
        (c) =>
          c.id === phoneOrId ||
          c.phone.replace(/\s+/g, '').includes(phoneOrId.replace(/\s+/g, '')) ||
          c.email.toLowerCase() === phoneOrId.toLowerCase()
      ) || state.customers[0];
    setState((prev) => ({ ...prev, currentCustomerId: match.id }));
    return match;
  };

  const registerCustomer = ({ name, phone, email, village }) => {
    const newCust = {
      id: `cust-${Date.now().toString().slice(-4)}`,
      name,
      phone,
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@example.in`,
      village,
      joinedAt: new Date().toISOString().slice(0, 10),
      totalRides: 0,
      status: 'Active',
    };
    setState((prev) => ({
      ...prev,
      customers: [newCust, ...prev.customers],
      currentCustomerId: newCust.id,
    }));
    return newCust;
  };

  const logoutCustomer = () => {
    setState((prev) => ({ ...prev, currentCustomerId: null }));
  };

  const loginDriver = (phoneOrId) => {
    const match =
      state.drivers.find(
        (d) =>
          d.id === phoneOrId ||
          d.phone.replace(/\s+/g, '').includes(phoneOrId.replace(/\s+/g, '')) ||
          d.licenceNumber.toLowerCase() === phoneOrId.toLowerCase()
      ) || state.drivers[0];
    setState((prev) => ({ ...prev, currentDriverId: match.id }));
    return match;
  };

  const registerDriver = ({
    name,
    phone,
    village,
    vehicleType,
    vehicleModel,
    vehicleNumber,
    licenceNumber,
  }) => {
    const newDriver = {
      id: `drv-${Date.now().toString().slice(-4)}`,
      name,
      phone,
      village,
      vehicleType,
      vehicleModel,
      vehicleNumber: vehicleNumber.toUpperCase(),
      licenceNumber: licenceNumber.toUpperCase(),
      approvalStatus: 'Pending',
      isOnline: false,
      rating: 5.0,
      totalRides: 0,
      dailyEarnings: 0,
      weeklyEarnings: 0,
      avatarBg: '#0F172A',
      joinedAt: new Date().toISOString().slice(0, 10),
    };
    setState((prev) => ({
      ...prev,
      drivers: [newDriver, ...prev.drivers],
      currentDriverId: newDriver.id,
    }));
    return newDriver;
  };

  const logoutDriver = () => {
    setState((prev) => ({ ...prev, currentDriverId: null }));
  };

  const loginAdmin = () => {
    setState((prev) => ({ ...prev, isAdminAuthenticated: true }));
  };

  const logoutAdmin = () => {
    setState((prev) => ({ ...prev, isAdminAuthenticated: false }));
  };

  // Booking & Ride Lifecycle Actions
  const confirmBooking = () => {
    const customer = currentCustomer || state.customers[0];
    const draft = state.bookingDraft;
    const metrics = calculateRouteMetrics(
      draft.pickupVillageId,
      draft.dropVillageId,
      state.villages,
      state.fareConfig,
      {
        rideType: draft.rideType,
        tripMode: draft.tripMode,
        isShared: draft.isShared,
      }
    );

    const rideId = `MR-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(
      100 + Math.random() * 899
    )}`;

    // New bookings always enter the Driver Dispatch Queue so verified drivers can Accept / Reject
    const newRide = {
      id: rideId,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      driverId: null,
      driverName: null,
      vehicleModel: null,
      vehicleNumber: null,
      pickupVillageId: draft.pickupVillageId,
      pickupLocation: draft.pickupLocation || metrics.fromVillage?.name,
      dropVillageId: draft.dropVillageId,
      dropLocation: draft.dropLocation || metrics.toVillage?.name,
      rideType: draft.rideType,
      tripMode: draft.tripMode,
      isShared: draft.isShared,
      isScheduled: draft.isScheduled,
      scheduledFor: draft.isScheduled
        ? `${draft.scheduledDate}T${draft.scheduledTime}`
        : null,
      distanceKm: metrics.distanceKm,
      durationMin: metrics.durationMin,
      fare: metrics.estimatedFare,
      otp: String(Math.floor(1000 + Math.random() * 9000)),
      status: draft.isScheduled ? 'Scheduled' : 'Requested',
      createdAt: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      rides: [newRide, ...prev.rides],
      activeRideId: newRide.id,
    }));

    return newRide;
  };

  const setActiveRideId = (rideId) => {
    setState((prev) => ({ ...prev, activeRideId: rideId }));
  };

  const cancelRide = (rideId) => {
    setState((prev) => ({
      ...prev,
      rides: prev.rides.map((r) =>
        r.id === rideId ? { ...r, status: 'Cancelled' } : r
      ),
    }));
  };

  const updateRideStatus = (rideId, nextStatus) => {
    setState((prev) => {
      const target = prev.rides.find((r) => r.id === rideId);
      if (!target) return prev;
      const wasCompleted = target.status === 'Completed';
      const nowCompleted = nextStatus === 'Completed' && !wasCompleted;

      return {
        ...prev,
        rides: prev.rides.map((r) =>
          r.id === rideId ? { ...r, status: nextStatus } : r
        ),
        drivers: nowCompleted && target.driverId
          ? prev.drivers.map((d) =>
              d.id === target.driverId
                ? {
                    ...d,
                    totalRides: d.totalRides + 1,
                    dailyEarnings: d.dailyEarnings + target.fare,
                    weeklyEarnings: d.weeklyEarnings + target.fare,
                  }
                : d
            )
          : prev.drivers,
        customers: nowCompleted
          ? prev.customers.map((c) =>
              c.id === target.customerId
                ? { ...c, totalRides: c.totalRides + 1 }
                : c
            )
          : prev.customers,
      };
    });
  };

  const driverAcceptRide = (rideId, driverId) => {
    setState((prev) => {
      const drv = prev.drivers.find((d) => d.id === driverId);
      if (!drv) return prev;
      return {
        ...prev,
        rides: prev.rides.map((r) =>
          r.id === rideId
            ? {
                ...r,
                driverId: drv.id,
                driverName: drv.name,
                vehicleModel: drv.vehicleModel,
                vehicleNumber: drv.vehicleNumber,
                status: 'Rider Assigned',
              }
            : r
        ),
      };
    });
  };

  const driverRejectRide = (rideId, driverId) => {
    setRejectedRideIdsByDriver((prev) => ({
      ...prev,
      [driverId]: [...(prev[driverId] || []), rideId],
    }));
  };

  const toggleDriverOnline = (driverId) => {
    setState((prev) => ({
      ...prev,
      drivers: prev.drivers.map((d) =>
        d.id === driverId && d.approvalStatus === 'Approved'
          ? { ...d, isOnline: !d.isOnline }
          : d
      ),
    }));
  };

  // Admin Management Actions
  const updateDriverApproval = (driverId, approvalStatus) => {
    setState((prev) => ({
      ...prev,
      drivers: prev.drivers.map((d) =>
        d.id === driverId
          ? {
              ...d,
              approvalStatus,
              isOnline: approvalStatus === 'Approved' ? d.isOnline : false,
            }
          : d
      ),
    }));
  };

  const toggleVillageActive = (villageId) => {
    setState((prev) => ({
      ...prev,
      villages: prev.villages.map((v) =>
        v.id === villageId ? { ...v, active: !v.active } : v
      ),
    }));
  };

  const addVillage = ({ name, mandal, zone, distanceFromHubKm }) => {
    const newVillage = {
      id: `v-${Date.now().toString().slice(-5)}`,
      name,
      mandal,
      zone,
      distanceFromHubKm: Number(distanceFromHubKm) || 10,
      x: Math.floor(20 + Math.random() * 60),
      y: Math.floor(20 + Math.random() * 60),
      active: true,
      landmarks: [`${name} Center`],
    };
    setState((prev) => ({ ...prev, villages: [...prev.villages, newVillage] }));
    return newVillage;
  };

  const toggleRouteActive = (routeId) => {
    setState((prev) => ({
      ...prev,
      routes: prev.routes.map((r) =>
        r.id === routeId ? { ...r, active: !r.active } : r
      ),
    }));
  };

  const updateFareConfig = (patch) => {
    setState((prev) => ({
      ...prev,
      fareConfig: { ...prev.fareConfig, ...patch },
    }));
  };

  const updatePlatformSettings = (patch) => {
    setState((prev) => ({
      ...prev,
      platformSettings: { ...prev.platformSettings, ...patch },
    }));
  };

  const submitComplaint = ({ reporterName, reporterRole, rideId, category, description }) => {
    const newCmp = {
      id: `CMP-${Math.floor(500 + Math.random() * 499)}`,
      reporterName: reporterName || 'Guest User',
      reporterRole: reporterRole || 'Customer',
      rideId: rideId || 'General',
      category,
      description,
      status: 'Open',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      complaints: [newCmp, ...prev.complaints],
    }));
    return newCmp;
  };

  const resolveComplaint = (complaintId) => {
    setState((prev) => ({
      ...prev,
      complaints: prev.complaints.map((c) =>
        c.id === complaintId ? { ...c, status: 'Resolved' } : c
      ),
    }));
  };

  const value = {
    ...state,
    currentCustomer,
    currentDriver,
    sosOpen,
    setSosOpen,
    uiTheme,
    setUiTheme,
    language,
    setLanguage,
    t,
    rejectedRideIdsByDriver,
    updateBookingDraft,
    resetDemoData,
    loginCustomer,
    registerCustomer,
    logoutCustomer,
    loginDriver,
    registerDriver,
    logoutDriver,
    loginAdmin,
    logoutAdmin,
    confirmBooking,
    createSampleRequest: () => {
      const cust = state.customers[Math.floor(Math.random() * state.customers.length)];
      const activeVs = state.villages.filter((v) => v.active);
      const fromV = activeVs[0];
      const toV = activeVs[Math.min(activeVs.length - 1, 1 + Math.floor(Math.random() * 4))];
      const metrics = calculateRouteMetrics(fromV.id, toV.id, state.villages, state.fareConfig, {
        rideType: 'bike',
      });
      const reqRide = {
        id: `MR-${new Date().toISOString().slice(2, 10).replace(/-/g, '')}-${Math.floor(
          100 + Math.random() * 899
        )}`,
        customerId: cust.id,
        customerName: cust.name,
        customerPhone: cust.phone,
        driverId: null,
        driverName: null,
        vehicleModel: null,
        vehicleNumber: null,
        pickupVillageId: fromV.id,
        pickupLocation: fromV.landmarks?.[0] || fromV.name,
        dropVillageId: toV.id,
        dropLocation: toV.landmarks?.[0] || toV.name,
        rideType: 'bike',
        tripMode: 'one-way',
        isShared: false,
        isScheduled: false,
        scheduledFor: null,
        distanceKm: metrics.distanceKm,
        durationMin: metrics.durationMin,
        fare: metrics.estimatedFare,
        otp: String(Math.floor(1000 + Math.random() * 9000)),
        status: 'Requested',
        createdAt: new Date().toISOString(),
      };
      setState((prev) => ({
        ...prev,
        rides: [reqRide, ...prev.rides],
        activeRideId: reqRide.id,
      }));
      return reqRide;
    },
    setActiveRideId,
    cancelRide,
    updateRideStatus,
    driverAcceptRide,
    driverRejectRide,
    toggleDriverOnline,
    updateDriverApproval,
    toggleVillageActive,
    addVillage,
    toggleRouteActive,
    updateFareConfig,
    updatePlatformSettings,
    submitComplaint,
    resolveComplaint,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
