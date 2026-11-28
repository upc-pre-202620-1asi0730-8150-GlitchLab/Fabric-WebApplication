<script setup>
import useIamStore from "../../application/iam.store.js";
import {computed, onMounted, reactive} from "vue";
import {SignUpCommand} from "../../domain/sign-up.command.js";
import {USER_ROLES} from "../../../identity-access/domain/model/user-role.js";
import {useRouter} from "vue-router";
import {useI18n} from "vue-i18n";
import LanguageSwitcher from "../../../shared/presentation/components/language-switcher.vue";

const {t} = useI18n();
const router = useRouter();
const store = useIamStore();
const {signUp} = store;
const form = reactive({
  username: '',
  password: '',
  role: null
})

const roleOptions = computed(() => [
  {value: USER_ROLES.QUALITY_INSPECTOR, label: t('iam.roles.qualityInspector')},
  {value: USER_ROLES.PRODUCTION_SUPERVISOR, label: t('iam.roles.productionSupervisor')}
]);

const errorMessage = computed(() => {
  const error = store.errors.at(-1);
  if (!error) return '';
  return error.response?.status === 409 ? t('iam.errors.userExists') : t('iam.errors.generic');
});

onMounted(() => {
  store.errors = [];
});

function performSignUp() {
  let signUpCommand = new SignUpCommand(form);
  signUp(signUpCommand, router);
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
      <h1>{{ t('iam.signUp.title') }}</h1>
      <p>{{ t('iam.signUp.subtitle') }}</p>
    </header>
    <form class="iam-form" @submit.prevent="performSignUp">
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
        <div class="p-field mt-5">
          <label for="role" class="iam-label">{{ t('iam.fields.role') }}</label>
          <pv-select id="role" v-model="form.role" :options="roleOptions" option-label="label" option-value="value"
                     :placeholder="t('iam.fields.rolePlaceholder')" class="w-full"/>
          <small v-if="!form.role" class="p-invalid">{{ t('iam.validation.roleRequired') }}</small>
        </div>
        <small v-if="errorMessage" class="iam-error">{{ errorMessage }}</small>
        <div class="p-field mt-5">
          <pv-button type="submit" :disabled="!form.username || !form.password || !form.role">{{ t('iam.signUp.submit') }}</pv-button>
        </div>
        <p class="iam-switch">
          {{ t('iam.signUp.hasAccount') }}
          <router-link :to="{name: 'iam-sign-in'}">{{ t('iam.signUp.goToSignIn') }}</router-link>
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

.iam-label {
  display: block;
  margin-bottom: 0.5rem;
  color: #5c5c54;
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
