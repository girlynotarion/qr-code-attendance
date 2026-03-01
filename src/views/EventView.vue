<template>
  <v-container class="mt-6">

    <v-btn
      color="#1E4D2B"
      class="mb-4"
      @click="$router.push(`/scan/${eventId}`)"
    >
      Scan Attendees
    </v-btn>

    <v-card class="pa-4 rounded-xl">
      <h3>Scanned Attendees ({{ attendance.length }})</h3>

      <v-card
        v-for="a in attendance"
        :key="a.id"
        class="mt-3 pa-3"
        color="green-lighten-5"
      >
        <div class="d-flex justify-space-between">
          <div>
            <strong>{{ a.student_id }}</strong>
            <br />
            <small>
              {{ new Date(a.scanned_at).toLocaleTimeString() }}
            </small>
          </div>
          <v-icon color="green">mdi-check-circle</v-icon>
        </div>
      </v-card>

    </v-card>

  </v-container>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '../supabase'

const route = useRoute()
const eventId = route.params.id
const attendance = ref([])

onMounted(async () => {
  const { data } = await supabase
    .from('attendance')
    .select('*')
    .eq('event_id', eventId)
    .order('scanned_at', { ascending: false })

  attendance.value = data
})
</script>