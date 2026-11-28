import { createApp } from 'vue'
import './style.css'
import App from './app.vue'
import router from "./router.js";
import pinia from "./pinia.js";
import PrimeVue from 'primevue/config';
import Material from '@primeuix/themes/material';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import {
    Button, Card, Column,
    ConfirmationService,
    ConfirmDialog,
    DataTable, Dialog, FloatLabel, IconField, InputIcon,
    InputText, Menu, ProgressBar, Select,
    SelectButton, Tag, Textarea,
    Toast,
    ToastService
} from "primevue";
import i18n from "./i18n.js";
import {http} from "./shared/infrastructure/base-api.js";
import {iamInterceptor} from "./iam/infrastructure/iam.interceptor.js";

http.interceptors.request.use(iamInterceptor);

const app = createApp(App)

app
    .component('pv-dialog', Dialog)
    .component('pv-menu', Menu)
    .component('pv-textarea', Textarea)
    .component('pv-card', Card)
    .component('pv-column', Column)
    .component('pv-data-table', DataTable)
    .component('pv-float-label', FloatLabel)
    .component('pv-icon-field', IconField)
    .component('pv-input-icon', InputIcon)
    .component('pv-input-text', InputText)
    .component('pv-button', Button)
    .component('pv-toast', Toast)
    .component('pv-tag', Tag)
    .component('pv-confirm-dialog', ConfirmDialog)
    .component('pv-select', Select)
    .component('pv-dropdown', Select)
    .component('pv-select-button', SelectButton)
    .component('pv-progress-bar', ProgressBar)
    .use(ToastService)
    .use(ConfirmationService)
    .use(i18n)
    .use(pinia)
    .use(PrimeVue, {
        theme: {
            preset: Material,
            options: {
                darkModeSelector: false
            }
        },
        ripple: true
    })
    .use(router)
    .mount('#app')