<template>
  <div>
    <form @submit.prevent="createEvent">
      <label>Select a category</label>
      <select v-model="event.category">
        <option v-for="cat in categories" :key="cat">
          {{ cat }}
        </option>
      </select>
      <h3>Name and Describe your event</h3>
      <div class="field">
        <label>Title</label>
        <input
          v-model="event.title"
          type="text"
          placeholder="Add an event title"
        />
      </div>
      <div class="field">
        <label>Description</label>
        <input
          v-model="event.description"
          type="text"
          placeholder="Add an event description"
        />
      </div>
      <h3>Where is your event?</h3>
      <div class="field">
        <label>Location</label>
        <input
          v-model="event.location"
          type="text"
          placeholder="Add an event location"
        />
      </div>
      <h3>When is your event?</h3>
      <div class="field">
        <label>Date</label>
        <date-picker v-model="event.date" placeholder="Select a date" />
      </div>
      <div class="field">
        <label>Time</label>
        <select v-model="event.time">
          <option v-for="time in times" :key="time">
            {{ time }}
          </option>
        </select>
      </div>
      <input type="submit" class="button -fill-gradient" value="Submit" />
    </form>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import DatePicker from 'vuejs-datepicker'
export default {
  components: {
    DatePicker,
  },
  data() {
    const times = []
    for (let i = 0; i < 24; i++) {
      times.push(i + ':00')
    }
    return {
      event: this.createFreshEvent(),
      times,
    }
  },
  methods: {
    createFreshEvent() {
      const user = this.$store.state.user.user
      const id = String(Math.floor(Math.random() * 10000000))
      return {
        id,
        organizer: user,
        category: '',
        title: '',
        description: '',
        location: '',
        date: '',
        time: '',
        attendees: [],
      }
    },
    createEvent() {
      this.$store.dispatch('event/createEvent', this.event).then(() => {
        this.$router.push({
          name: 'event-show',
          params: { id: this.event.id },
        })
        this.event = this.createFreshEvent()
      })
    },
  },
  computed: {
    localComputed() {
      return this.$store.getters.categoriesLength
    },
    ...mapState(['categories', 'user']),
    ...mapGetters(['categoriesLength', 'doneTodos', 'activeTodosCount']),
  },
}
</script>

<style lang="scss" scoped>
.field {
  margin-bottom: 24px;
}
</style>
