<script setup lang="ts">
import { ref, watch } from "vue"
import { useI18n } from "vue-i18n"
import { toast } from "vue-sonner"
import NaverLinkField from "@/components/profile/NaverLinkField.vue"
import { Button } from "@/components/ui/button"
import { Dialog } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PASSWORD_PATTERN } from "@/lib/utils"
import { useAuthStore } from "@/stores/auth"

const props = defineProps<{ name: string; signature: string }>()
const emit = defineEmits<{ saved: [] }>()
const open = defineModel<boolean>({ required: true })
const auth = useAuthStore()
const { t } = useI18n()
const displayName = ref("")
const about = ref("")
const password = ref("")
const currentPassword = ref("")
const profile = ref<File | null>(null)
watch(open, (value) => {
  if (value) {
    displayName.value = props.name
    about.value = props.signature
    password.value = ""
    currentPassword.value = ""
    profile.value = null
  }
})
const choose = (event: Event) => {
  profile.value = (event.target as HTMLInputElement).files?.[0] ?? null
}
const submit = async () => {
  if (password.value) {
    if (!PASSWORD_PATTERN.test(password.value)) return toast.error(t("auth.passwordGuide"))
    if (!currentPassword.value) return toast.error(t("profile.currentPasswordRequired"))
  }
  if (
    await auth.saveProfile({
      name: displayName.value.trim(),
      signature: about.value.trim(),
      password: password.value,
      currentPassword: currentPassword.value,
      profile: profile.value,
    })
  ) {
    open.value = false
    emit("saved")
  }
}
</script>
<template>
  <Dialog v-model="open" :title="$t('profile.edit')" :description="$t('profile.editDescription')"
    ><form class="space-y-4" @submit.prevent="submit">
      <div class="space-y-2">
        <Label for="profile-name">{{ $t("auth.displayName") }}</Label
        ><Input id="profile-name" v-model="displayName" required minlength="2" />
      </div>
      <div class="space-y-2">
        <Label for="profile-signature">{{ $t("profile.signature") }}</Label
        ><Textarea id="profile-signature" v-model="about" maxlength="500" />
      </div>
      <div class="space-y-2">
        <Label for="profile-photo">{{ $t("profile.photo") }}</Label
        ><Input id="profile-photo" type="file" accept="image/*" @change="choose" />
      </div>
      <div class="space-y-2">
        <Label for="profile-password"
          >{{ $t("auth.newPassword") }}
          <span class="font-normal text-muted-foreground"
            >({{ $t("profile.optional") }})</span
          ></Label
        ><Input
          id="profile-password"
          v-model="password"
          type="password"
          autocomplete="new-password"
        />
      </div>
      <div v-if="password" class="space-y-2">
        <Label for="profile-current-password">{{ $t("profile.currentPassword") }}</Label
        ><Input
          id="profile-current-password"
          v-model="currentPassword"
          type="password"
          autocomplete="current-password"
        />
        <p class="text-xs text-muted-foreground">
          {{ $t("profile.currentPasswordHelp") }}
          <RouterLink to="/auth/reset-password" class="text-primary hover:underline">{{
            $t("auth.forgotPassword")
          }}</RouterLink>
        </p>
      </div>
      <NaverLinkField v-if="open" />
    </form>
    <template #footer
      ><Button variant="ghost" @click="open = false">{{ $t("common.cancel") }}</Button
      ><Button :disabled="auth.loading" @click="submit">{{
        auth.loading ? $t("auth.saving") : $t("profile.saveProfile")
      }}</Button></template
    ></Dialog
  >
</template>
