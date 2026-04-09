<template>
  <MainMenu />
  <div class="container">
    <router-view></router-view>
  </div>
</template>

<script>
import MainMenu from "./components/MainMenu.vue";
import './assets/styles.css'
export default {
  name: "App",
  components: {
    MainMenu,
  },
};
</script>
<style>

</style>