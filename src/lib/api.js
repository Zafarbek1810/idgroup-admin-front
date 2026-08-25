import axios from "axios"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"

// Axios instance yaratish
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Tokenlarni localStorage dan olish
function getAccessToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("accessToken")
  }
  return null
}

function getRefreshToken() {
  if (typeof window !== "undefined") {
    return localStorage.getItem("refreshToken")
  }
  return null
}

// Tokenlarni saqlash
export function setTokens(accessToken, refreshToken) {
  if (typeof window !== "undefined") {
    localStorage.setItem("accessToken", accessToken)
    localStorage.setItem("refreshToken", refreshToken)
  }
}

// Tokenlarni o'chirish
export function clearTokens() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
  }
}

// Request interceptor - har bir so'rovdan oldin token qo'shish
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAccessToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor - xatoliklarni boshqarish
axiosInstance.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.response) {
      // Server xatolik javob berdi
      const message = error.response.data?.message || error.response.data?.error || "Xatolik yuz berdi"
      return Promise.reject(new Error(message))
    } else if (error.request) {
      // So'rov yuborildi, lekin javob kelmadi
      return Promise.reject(new Error("Serverga ulanib bo'lmadi"))
    } else {
      // So'rovni sozlashda xatolik
      return Promise.reject(error)
    }
  }
)

// Asosiy API request funksiyasi
async function apiRequest(endpoint, options = {}) {
  try {
    const response = await axiosInstance({
      url: endpoint,
      ...options,
    })
    return response
  } catch (error) {
    throw error
  }
}

// API funksiyalari
export const api = {
  // Login
  async login(email, password) {
    const response = await apiRequest("/user/login", {
      method: "POST",
      data: { email, password },
    })

    // Tokenlarni saqlash
    if (response.accessToken && response.refreshToken) {
      setTokens(response.accessToken, response.refreshToken)
    }

    return response
  },

  // Logout
  logout() {
    clearTokens()
    // Login pagega redirect qilish
    if (typeof window !== "undefined") {
      window.location.href = "/login"
    }
  },

  // Token tekshirish
  async verifyToken(token) {
    return apiRequest("/user/verify", {
      method: "POST",
      data: { token },
    })
  },

  // Token yangilash
  async refreshToken(refreshToken) {
    const response = await apiRequest("/user/refresh", {
      method: "POST",
      data: { refreshToken },
    })

    // Yangi tokenlarni saqlash
    if (response.accessToken && response.refreshToken) {
      setTokens(response.accessToken, response.refreshToken)
    }

    return response
  },

  // Barcha foydalanuvchilarni olish (pagination bilan)
  async getUsers(page = 1, limit = 10) {
    return apiRequest(`/user/allpag?page=${page}&limit=${limit}`, {
      method: "GET",
    })
  },

  // Yangi foydalanuvchi qo'shish
  async addUser(userData) {
    // Rasm bo'lsa, uni alohida yuborish yoki JSON ichida yuborish
    const config = {
      method: "POST",
      data: userData,
    }
    
    // Rasm bo'lsa, Content-Type ni o'zgartirish kerak emas, chunki JSON ichida yuboriladi
    return apiRequest("/user/add", config)
  },

  // Foydalanuvchini tahrirlash
  async editUser(userId, userData) {
    return apiRequest(`/user/update/${userId}`, {
      method: "PATCH",
      data: userData,
    })
  },

  // Foydalanuvchini o'chirish
  async deleteUser(userId) {
    return apiRequest(`/user/delete/${userId}`, {
      method: "DELETE",
    })
  },

  // Mijozlar (pagination)
  async getCustomers(page = 1, limit = 10) {
    return apiRequest(`/customer/allpag?page=${page}&limit=${limit}`, {
      method: "GET",
    })
  },

  async addCustomer(customerData) {
    return apiRequest("/customer/add", {
      method: "POST",
      data: customerData,
    })
  },

  async editCustomer(customerId, customerData) {
    return apiRequest(`/customer/update/${customerId}`, {
      method: "PATCH",
      data: customerData,
    })
  },

  async deleteCustomer(customerId) {
    return apiRequest(`/customer/delete/${customerId}`, {
      method: "DELETE",
    })
  },
}
