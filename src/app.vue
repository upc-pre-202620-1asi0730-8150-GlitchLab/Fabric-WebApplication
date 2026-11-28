<script setup>
import {computed} from "vue";
import Layout from "./shared/presentation/components/layout.vue";
import {useSessionStore} from "./identity-access/application/session.store.js";
import {navItemsFor} from "./identity-access/presentation/role-navigation.js";

const session = useSessionStore();
const navItems = computed(() => navItemsFor(session.role));
</script>

<template>
  <layout :nav-items="navItems"/>
</template>
