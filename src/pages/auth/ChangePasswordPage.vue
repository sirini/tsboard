<script setup lang="ts">
import { KeyRound } from "lucide-vue-next"
import { ref } from "vue"
import { useI18n } from "vue-i18n"
import { useRoute, useRouter } from "vue-router"
import { toast } from "vue-sonner"
import { authApi } from "@/api/auth"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PASSWORD_PATTERN } from "@/lib/utils"

const route = useRoute()
const router = useRouter()
const { t } = useI18n()
const password = ref("")
const confirm = ref("")
const loading = ref(false)
const submit = async () => {
  if (!PASSWORD_PATTERN.test(password.value)) return toast.error(t("auth.passwordGuide"))
  if (password.value !== confirm.value) return toast.error(t("auth.passwordsMismatch"))
  loading.value = true
  try {
    const response = await authApi.changePassword({
      target: Number(route.params.target),
      code: String(route.params.code),
      password: password.value,
    })
    if (!response.success || !response.result)
      return toast.error(response.success ? t("auth.resetInvalid") : response.error)
    toast.success(t("auth.passwordChanged"))
    await router.push("/auth/login")
  } finally {
    loading.value = false
  }
}
</script>
<template>
  <div class="mx-auto max-w-md py-10 sm:py-16">
    <Card
      ><CardHeader
        ><CardTitle>{{ $t("auth.newPasswordTitle") }}</CardTitle
        ><CardDescription>{{ $t("auth.newPasswordDescription") }}</CardDescription></CardHeader
      ><CardContent
        ><form class="space-y-4" @submit.prevent="submit">
          <div class="space-y-2">
            <Label for="new-password">{{ $t("auth.newPassword") }}</Label
            ><Input
              id="new-password"
              v-model="password"
              type="password"
              autocomplete="new-password"
              required
            />
          </div>
          <div class="space-y-2">
            <Label for="confirm-password">{{ $t("auth.confirmPassword") }}</Label
            ><Input
              id="confirm-password"
              v-model="confirm"
              type="password"
              autocomplete="new-password"
              required
            />
          </div>
          <Button class="w-full" type="submit" :disabled="loading"
            ><KeyRound />{{ loading ? $t("auth.saving") : $t("auth.changePassword") }}</Button
          >
        </form></CardContent
      ></Card
    >
  </div>
</template>
