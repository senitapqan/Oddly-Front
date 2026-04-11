export type Role = "RESTAURANT" | "FARMER"

export type UserStatus = "UNVERIFIED" | "ACTIVE" | "BLOCKED" | "DELETED"

export type OfferStatus = "OPEN" | "RESERVED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED"

export type ReservationStatus = "ACTIVE" | "COMPLETED" | "CANCELLED"

export interface User {
  id: string
  email: string
  phone_number: string
  name: string | null
  role: Role
  location_url: string | null
  status: UserStatus
}

export interface OwnerInfo {
  id: string
  name: string | null
  phone_number: string
}

export interface Offer {
  id: string
  description: string
  location_url: string
  pickup_from: string | null
  pickup_to: string | null
  status: OfferStatus
  photos: string[] | null
  price: number | null
  owner_id: string
  owner?: OwnerInfo | null
  created_at: string
  updated_at: string
}

export interface ReservationOfferInfo {
  id: string
  description: string
  pickup_from: string | null
  pickup_to: string | null
  location_url: string
  photos: string[] | null
  status: OfferStatus
  price: number | null
}

export interface CounterpartyInfo {
  id: string
  name: string | null
  phone_number: string
}

export interface Reservation {
  id: string
  offer_id: string
  farmer_id: string
  status: ReservationStatus
  payment_status: "UNPAID" | "PAID"
  created_at: string
  updated_at: string
  offer?: ReservationOfferInfo | null
  counterparty?: CounterpartyInfo | null
  has_reviewed?: boolean
}

export interface ReviewOfferInfo {
  id: string
  description: string
}

export interface Review {
  id: string
  reservation_id: string
  author_id: string
  target_id: string
  rating: number
  comment: string | null
  author_name: string | null
  offer: ReviewOfferInfo | null
  created_at: string
}

export interface UserRatingResponse {
  average_rating: number | null
  total_reviews: number
  reviews: Review[]
}

export interface AuthResponse {
  access_token: string
  user: User
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
}
