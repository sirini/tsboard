<script setup lang="ts">
import { onMounted, ref } from "vue"
import { useI18n } from "vue-i18n"
import { toast } from "vue-sonner"
import { authApi } from "@/api/auth"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import type { NaverLinkStatus } from "@/types/user"

const { t } = useI18n()
const status = ref<NaverLinkStatus | null>(null)
const busy = ref(false)

const connect = async () => {
  const response = await authApi.linkNaver()
  if (!response.success) throw new Error(response.error)
  window.location.assign(response.result.url)
}
const disconnect = async () => {
  const response = await authApi.unlinkNaver()
  if (!response.success) throw new Error(response.error)
  if (status.value) status.value.linked = false
  toast.success(t("profile.naverDisconnected"))
}
const toggle = async () => {
  busy.value = true
  try {
    await (status.value?.linked ? disconnect() : connect())
  } catch {
    toast.error(t("profile.naverFailed"))
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  const response = await authApi.naverStatus().catch(() => null)
  if (response?.success) status.value = response.result
})
</script>
<template>
  <div v-if="status?.available" class="space-y-2 border-t pt-4">
    <Label>{{ $t("profile.naverTitle") }}</Label>
    <p class="text-xs text-muted-foreground">
      {{ status.linked ? $t("profile.naverLinkedHelp") : $t("profile.naverHelp") }}
    </p>
    <Button type="button" variant="outline" size="sm" :disabled="busy" @click="toggle">{{
      status.linked ? $t("profile.naverDisconnect") : $t("profile.naverConnect")
    }}</Button>
  </div>
</template>
