<template>
  <v-container>
    <v-text-field v-model="name" label="Event Name" />
    <v-btn color="primary" @click="createEvent">
      Create Event
    </v-btn>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'

const name = ref('')
const router = useRouter()

const createEvent = async () => {
  if (!name.value) {
    alert("Event name required")
    return
  }

  const { data: userData } = await supabase.auth.getUser()
  const user = userData.user

  const { data, error } = await supabase
    .from('events')
    .insert([
      {
        name: name.value,
        user_id: user.id
      }
    ])
    .select()

  if (error) {
    alert(error.message)
    return
  }

  if (data && data.length > 0) {
    router.push(`/scan/${data[0].id}`)
  }
}
</script>