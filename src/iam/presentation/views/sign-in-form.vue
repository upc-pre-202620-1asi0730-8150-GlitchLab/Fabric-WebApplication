<script setup>
import useIamStore from "../../application/iam.store.js";
import {computed, onMounted, reactive} from "vue";
import {SignInCommand} from "../../domain/sign-in.command.js";
import {useRouter} from "vue-router";
import {useI18n} from "vue-i18n";
import LanguageSwitcher from "../../../shared/presentation/components/language-switcher.vue";

const {t} = useI18n();
const router = useRouter();
const store = useIamStore();
const {signIn} = store;
const form = reactive({
  username: '',
  password: ''
})

const errorMessage = computed(() => {
  const error = store.errors.at(-1);
  if (!error) return '';
  const status = error.response?.status;
  return [400, 401, 403, 404].includes(status) ? t('iam.errors.invalidCredentials') : t('iam.errors.generic');
});

onMounted(() => {
  store.errors = [];
});

function performSignIn() {
  let signInCommand = new SignInCommand(form);
  signIn(signInCommand, router);
}
</script>

<template>
  <section class="role-selection">
    <div class="role-selection-language">
      <language-switcher/>
    </div>
    <header class="role-selection-header">
      <span class="role-selection-logo" aria-hidden="true">
        <i class="pi pi-th-large"></i>
      </span>
      <h1>{{ t('iam.signIn.title') }}</h1>
      <p>{{ t('iam.signIn.subtitle') }}</p>
    </header>
    <form class="iam-form" @submit.prevent="performSignIn">
      <div class="p-fluid">
        <div class="field mt-3">
          <pv-float-label>
            <label for="username">{{ t('iam.fields.username') }}</label>
            <pv-input-text id="username" v-model="form.username" :class="{'p-invalid': !form.username}"/>
          </pv-float-label>
          <small v-if="!form.username" class="p-invalid">{{ t('iam.validation.usernameRequired') }}</small>
        </div>
        <div class="p-field mt-5">
          <pv-float-label>
            <label for="password">{{ t('iam.fields.password') }}</label>
            <pv-input-text id="password" v-model="form.password" :class="{'p-invalid': !form.password}" type="password"/>
          </pv-float-label>
          <small v-if="!form.password" class="p-invalid">{{ t('iam.validation.passwordRequired') }}</small>
        </div>
        <small v-if="errorMessage" class="iam-error">{{ errorMessage }}</small>
        <div class="p-field mt-5">
          <pv-button type="submit" :disabled="!form.username || !form.password">{{ t('iam.signIn.submit') }}</pv-button>
        </div>
        <p class="iam-switch">
          {{ t('iam.signIn.noAccount') }}
          <router-link :to="{name: 'iam-sign-up'}">{{ t('iam.signIn.goToSignUp') }}</router-link>
        </p>
      </div>
    </form>
  </section>
</template>

<style scoped>
.iam-form {
  width: min(22rem, 100%);
}

.iam-form :deep(.p-inputtext) {
  width: 100%;
}

.iam-error {
  display: block;
  margin-top: 1rem;
  color: #b3261e;
}

.iam-switch {
  margin: 1.5rem 0 0;
  text-align: center;
  color: #5c5c54;
}
</style>
