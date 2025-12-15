// Map configuration for different locations
export const mapConfig = {
  defaultCenter: {
    lat: 30.427753,
    lng: -9.598107,
  },
  defaultZoom: 8,
  minZoom: 5,
  maxZoom: 18,
  styles: [
    {
      featureType: "all",
      elementType: "labels.text.fill",
      stylers: [{ saturation: 36 }, { color: "#000000" }, { lightness: 40 }],
    },
    {
      featureType: "all",
      elementType: "labels.text.stroke",
      stylers: [{ visibility: "on" }, { color: "#000000" }, { lightness: 16 }],
    },
    {
      featureType: "all",
      elementType: "labels.icon",
      stylers: [{ visibility: "off" }],
    },
    {
      featureType: "administrative",
      elementType: "geometry.fill",
      stylers: [{ color: "#000000" }, { lightness: 20 }],
    },
    {
      featureType: "administrative",
      elementType: "geometry.stroke",
      stylers: [{ color: "#000000" }, { lightness: 17 }, { weight: 1.2 }],
    },
    {
      featureType: "landscape",
      elementType: "geometry",
      stylers: [{ color: "#000000" }, { lightness: 20 }],
    },
    {
      featureType: "poi",
      elementType: "geometry",
      stylers: [{ color: "#000000" }, { lightness: 21 }],
    },
    {
      featureType: "road.highway",
      elementType: "geometry.fill",
      stylers: [{ color: "#000000" }, { lightness: 17 }],
    },
    {
      featureType: "road.highway",
      elementType: "geometry.stroke",
      stylers: [{ color: "#000000" }, { lightness: 29 }, { weight: 0.2 }],
    },
    {
      featureType: "road.arterial",
      elementType: "geometry",
      stylers: [{ color: "#000000" }, { lightness: 18 }],
    },
    {
      featureType: "road.local",
      elementType: "geometry",
      stylers: [{ color: "#000000" }, { lightness: 16 }],
    },
    {
      featureType: "transit",
      elementType: "geometry",
      stylers: [{ color: "#000000" }, { lightness: 19 }],
    },
    {
      featureType: "water",
      elementType: "geometry",
      stylers: [{ color: "#275da6" }, { lightness: 17 }],
    },
  ],
  markers: {
    default: {
      icon: "/maps/marker-default.png",
      size: [40, 50],
      anchor: [20, 50],
    },
    active: {
      icon: "/maps/marker-active.png",
      size: [45, 55],
      anchor: [22, 55],
    },
    selected: {
      icon: "/maps/marker-selected.png",
      size: [50, 60],
      anchor: [25, 60],
    },
  },
};

// Calculate distance between two coordinates
export const calculateDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

// Get user's location (with permissions)
export const getUserLocation = async (): Promise<{
  lat: number;
  lng: number;
} | null> => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(null);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => {
        resolve(null);
      },
      { timeout: 5000 }
    );
  });
};

// Generate map URL for static map display
export const getMapStaticUrl = (
  center: { lat: number; lng: number },
  zoom: number = 12,
  size: { width: number; height: number } = { width: 600, height: 400 }
): string => {
  return `https://maps.googleapis.com/maps/api/staticmap?center=${center.lat},${
    center.lng
  }&zoom=${zoom}&size=${size.width}x${
    size.height
  }&maptype=roadmap&markers=color:red%7C${center.lat},${center.lng}&key=${
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || ""
  }`;
};
