import { computed, ref } from "vue"
import { defineStore } from "pinia"
import { toast } from "vue-sonner"
import { authApi, updateProfile } from "@/api/auth"
import { ApiHttpError, setAccessToken } from "@/lib/api"
import { recoverChars } from "@/lib/utils"
import { i18n } from "@/i18n"
import { CODE } from "@/types/common"
import { EMPTY_USER, type CurrentUser } from "@/types/user"

const normalizeUser = (value: CurrentUser): CurrentUser => ({
  ...value,
  name: recoverChars(value.name),
  signature: recoverChars(value.signature),
  token: "",
  refresh: "",
})

const profileError = (code: number, message: string) => {
  if (code === CODE.NO_PERMISSION) return i18n.global.t("profile.currentPasswordWrong")
  if (code === CODE.RATE_LIMITED) return i18n.global.t("profile.tooManyAttempts")
  return message
}

export const useAuthStore = defineStore("auth", () => {
  const user = ref<CurrentUser>({ ...EMPTY_USER })
  const initialized = ref(false)
  const loading = ref(false)
  const isLoggedIn = computed(() => user.value.uid > 0)
  const isAdmin = computed(() => user.value.admin || user.value.uid === 1)

  const initialize = async () => {
    if (initialized.value) return
    try {
      const response = await authApi.load()
      if (response.success) user.value = normalizeUser(response.result)
    } catch (error) {
      if (!(error instanceof ApiHttpError) || error.status !== 401) console.error(error)
    } finally {
      initialized.value = true
    }
  }

  const login = async (id: string, password: string) => {
    loading.value = true
    try {
      const response = await authApi.signin(id, password)
      if (!response.success) {
        toast.error(response.error || i18n.global.t("auth.invalidCredentials"))
        return false
      }
      setAccessToken(response.result.token)
      user.value = normalizeUser(response.result)
      toast.success(i18n.global.t("auth.signedIn", { name: user.value.name }))
      return true
    } catch (error) {
      toast.error(i18n.global.t("auth.signInFailed", { error: String(error) }))
      return false
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
    } finally {
      setAccessToken()
      user.value = { ...EMPTY_USER }
      toast.success(i18n.global.t("auth.signedOut"))
    }
  }

  const expire = () => {
    setAccessToken()
    user.value = { ...EMPTY_USER }
  }

  const refreshProfile = async () => {
    const response = await authApi.load()
    if (response.success) user.value = normalizeUser(response.result)
  }

  const saveProfile = async (input: {
    name: string
    signature: string
    password: string
    currentPassword: string
    profile: File | null
  }) => {
    loading.value = true
    try {
      const response = await updateProfile(input)
      if (!response.success) {
        toast.error(profileError(response.code, response.error))
        return false
      }
      await refreshProfile()
      toast.success(i18n.global.t("profile.updated"))
      return true
    } finally {
      loading.value = false
    }
  }

  return {
    user,
    initialized,
    loading,
    isLoggedIn,
    isAdmin,
    initialize,
    login,
    logout,
    expire,
    refreshProfile,
    saveProfile,
  }
})
