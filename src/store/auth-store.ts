import { create } from "zustand"

import { api } from "@/lib/api-client"
import type {
  AuthUser,
  IdentifyBusiness,
  IdentifyPayload,
  IdentifyResponse,
  LoginPayload,
  LoginResponse,
  RegisterPayload,
} from "@/types/auth"

interface AuthState {
  user: AuthUser | null
  businesses: IdentifyBusiness[]
  isAuthenticated: boolean

  identify: (payload: IdentifyPayload) => Promise<IdentifyResponse>
  login: (payload: LoginPayload, businessName: string) => Promise<void>
  register: (payload: RegisterPayload) => Promise<void>
  switchBusiness: (businessId: string, businessName: string) => Promise<void>
  logout: () => Promise<void>
  clearUser: () => void
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  businesses: [],
  isAuthenticated: false,

  identify: async (payload) => {
    const res = await api.post<IdentifyResponse>("/auth/identify", payload)
    set({ businesses: res.businesses })
    return res
  },

  login: async (payload, businessName) => {
    const res = await api.post<LoginResponse>("/auth/login", payload)
    set({
      user: {
        userId: res.user_id,
        businessId: res.business_id,
        businessName,
        fullName: res.full_name,
        permissions: res.permissions,
      },
      isAuthenticated: true,
    })
  },

  register: async (payload) => {
    const res = await api.post<LoginResponse>("/auth/register", payload)
    set({
      user: {
        userId: res.user_id,
        businessId: res.business_id,
        businessName: payload.business_name,
        fullName: res.full_name,
        permissions: res.permissions,
      },
      isAuthenticated: true,
    })
  },

  switchBusiness: async (businessId, businessName) => {
    const { user } = get()
    if (!user) return

    const res = await api.post<LoginResponse>("/auth/login", {
      phone_number: "",
      password: "",
      business_id: businessId,
    })
    set({
      user: {
        userId: res.user_id,
        businessId: res.business_id,
        businessName,
        fullName: res.full_name,
        permissions: res.permissions,
      },
    })
  },

  logout: async () => {
    try {
      await api.post("/auth/logout")
    } catch {
      // Clear state even if the API call fails
    }
    set({ user: null, businesses: [], isAuthenticated: false })
  },

  clearUser: () => {
    set({ user: null, businesses: [], isAuthenticated: false })
  },
}))
