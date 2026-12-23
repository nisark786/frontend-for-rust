export interface Business {
  id: string
  name: string
}

export interface LoginPayload {
  phone_number: string
  password: string
}

export interface SelectBusinessPayload {
  challenge_token: string
  business_id: string
}

export type LoginResult =
  | {
      type: "authenticated"
      user_id: string
      full_name: string
      business_id: string
      business_name: string
      permissions: string[]
    }
  | {
      type: "business_selection_required"
      challenge_token: string
      expires_in: number
      businesses: Business[]
    }

export interface RegisterPayload {
  phone_number: string
  password: string
  full_name: string
  business_name: string
}

export interface MeResponse {
  user_id: string
  full_name: string
  business_id: string
  business_name: string
  membership_id: string
  auth_version: number
  is_owner: boolean
  all_locations: boolean
  allowed_location_ids: string[]
  permissions: string[]
  businesses: Business[]
}
