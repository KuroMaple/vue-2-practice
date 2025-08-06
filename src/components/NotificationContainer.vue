<template>
  <div class="notification-container">
    <NotificationBar
      v-for="notif in notifications"
      :notification="notif"
      :key="notif.id"
    />
  </div>
</template>
<script>
import { mapState } from 'vuex'
import NotificationBar from './NotificationBar.vue'

export default {
  components: {
    NotificationBar,
  },
  computed: mapState('notification', ['notifications']),
}
</script>
<style scoped>
.notification-container {
  position: fixed;
  bottom: 0;
}
</style>
