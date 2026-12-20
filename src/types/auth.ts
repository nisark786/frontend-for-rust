export interface IdentifyPayload {
  phone_number: string
  password: string
}

export interface IdentifyBusiness {
  id: string
  name: string
}

export interface IdentifyResponse {
  user_id: string
  full_name: string
  businesses: IdentifyBusiness[]
}

export interface LoginPayload {
  phone_number: string
  password: string
  business_id: string
}

export interface LoginResponse {
  user_id: string
  business_id: string
  full_name: string
  permissions: string[]
}

export interface RegisterPayload {
  phone_number: string
  password: string
  full_name: string
  business_name: string
}

export interface AuthUser {
  userId: string
  businessId: string
  businessName: string
  fullName: string
  permissions: string[]
}
