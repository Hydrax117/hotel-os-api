export type RoomAvailability = {
  /** The Resource ID — all bookable inventory is resource-based. */
  resourceId: string;
  name: string;
  bedType: string;
  capacity: number;
  pricePerNight: number;
  availableRooms: number;
  available: boolean;
  /** Images from the resource model (populated for resource-based entries) */
  images?: { url: string; isPrimary: boolean; caption: string | null }[];
  /** Booking unit — NIGHT for rooms, HOUR for lounges etc. */
  bookingUnit?: string;
  /** True when this row comes from the new Resource model */
  isResource?: boolean;
  description?: string | null;
};

export type HotelSearchResult = {
  id: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  address: string;
  description: string | null;
  rating: number | null;
  reviewCount: number;
  primaryImageUrl: string | null;
  amenities: string[];
  /** null when the hotel has no active room types. */
  lowestPrice: number | null;
  availableRooms: RoomAvailability[];
  checkIn: string | null;
  checkOut: string | null;
  nights: number | null;
};

export type SearchResponse = {
  hotels: HotelSearchResult[];
  total: number;
  page: number;
  limit: number;
  /** The city filter applied, or null if none. */
  city: string | null;
  checkIn: string | null;
  checkOut: string | null;
};
