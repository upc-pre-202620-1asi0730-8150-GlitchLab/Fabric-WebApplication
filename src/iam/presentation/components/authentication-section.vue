<script setup>
import useIamStore from "../../application/iam.store.js";
import {useRouter} from "vue-router";
import {computed} from "vue";
import {useI18n} from "vue-i18n";

const {t} = useI18n();
const router = useRouter();
const store = useIamStore();
const {signOut} = store;

const currentUsername = computed(() => store.currentUsername);
const initials = computed(() => (store.currentUsername ?? '').slice(0, 2).toUpperCase());

function performSignOut() {
  signOut();
  router.push({name: 'iam-sign-in'});
}
</script>

<template>
  <div class="app-sidebar-profile">
    <span class="app-sidebar-avatar" aria-hidden="true">{{ initials }}</span>
    <div class="app-sidebar-profile-text">
      <span class="app-sidebar-profile-name">{{ currentUsername }}</span>
      <button type="button" class="app-sidebar-profile-link">{{ t('sidebar.viewProfile') }}</button>
    </div>
  </div>
  <button type="button" class="app-sidebar-logout" @click="performSignOut">{{ t('sidebar.logOut') }}</button>
</template>
