<template>
  <v-container class="mt-6">

    <div class="d-flex justify-space-between align-center mb-6">
      <div>
        <h2 class="font-weight-bold">My Events</h2>
        <p class="text-medium-emphasis">Welcome, {{ userEmail }}</p>
      </div>

      <v-btn color="#1E4D2B" @click="logout">
        Logout
      </v-btn>
    </div>

    <v-btn
      block
      size="large"
      class="mb-6"
      color="#F28B8B"
      @click="$router.push('/create')"
    >
      <v-icon start>mdi-plus</v-icon>
      Create New Event
    </v-btn>

    <v-card
      v-for="event in events"
      :key="event.id"
      class="mb-4 pa-4 rounded-xl"
      @click="$router.push(`/event/${event.id}`)"
      style="cursor:pointer"
    >
      <div class="d-flex justify-space-between">
        <div>
          <h3 class="font-weight-bold">{{ event.name }}</h3>
          <p class="text-medium-emphasis">
            {{ new Date(event.created_at).toLocaleDateString() }}
          </p>
        </div>
        <v-icon color="#1E4D2B">mdi-calendar</v-icon>
      </div>
    </v-card>

    <div v-if="events.length === 0" class="text-center mt-12">
      <v-icon size="80" color="grey">mdi-calendar</v-icon>
      <p class="mt-4 text-medium-emphasis">
        No events yet
      </p>
    </div>

  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'

const events = ref([])
const userEmail = ref('')
const router = useRouter()

onMounted(async () => {
  const { data } = await supabase.auth.getUser()
  const user = data.user
  userEmail.value = user.email

  const { data: eventData } = await supabase
    .from('events')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  events.value = eventData
})

const logout = async () => {
  await supabase.auth.signOut()
  router.push('/')
}
</script>