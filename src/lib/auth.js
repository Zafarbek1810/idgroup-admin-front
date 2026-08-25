// Tokenlarni tekshirish
export function isAuthenticated() {
  if (typeof window !== "undefined") {
    return !!localStorage.getItem("accessToken")
  }
  return false
}

// Access token ni olish
export function getAccessToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("accessToken")
  }
  return null
}

// Refresh token ni olish
export function getRefreshToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("refreshToken")
  }
  return null
}
