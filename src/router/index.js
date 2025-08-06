import Vue from 'vue'
import VueRouter from 'vue-router'
import EventList from '@/views/EventList.vue'
import EventShow from '@/views/EventShow.vue'
import EventCreate from '@/views/EventCreate.vue'
import UserView from '@/views/UserView.vue'

Vue.use(VueRouter)

// eslint-disable-next-line no-unused-vars
const routes = [
  {
    path: '/',
    name: 'event-list',
    component: EventList,
  },
  {
    path: '/event:id',
    name: 'event-show',
    component: EventShow,
    props: true,
  },
  {
    path: '/event/create',
    name: 'event-create',
    component: EventCreate,
  },
  {
    path: '/user/:username',
    name: 'user',
    component: UserView,
    props: true,
  },
]

const router = new VueRouter({
  mode: 'history',
  routes,
})

export default router
