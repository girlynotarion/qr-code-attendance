<template>
  <v-container class="fill-height d-flex justify-center align-center">
    <v-card width="420" class="pa-8 rounded-xl elevation-3">

      <div class="text-center mb-6">
        <v-avatar size="70" color="#F28B8B">
          <v-icon size="40" color="white">mdi-login</v-icon>
        </v-avatar>
        <h2 class="mt-4 font-weight-bold">QR Attendance Tracker</h2>
        <p class="text-medium-emphasis">
          Welcome back! Please login to continue.
        </p>
      </div>

      <v-text-field v-model="email" label="Email" variant="outlined" />
      <v-text-field v-model="password" label="Password" type="password" variant="outlined" />

      <v-btn block size="large" color="#1E4D2B" class="mt-4" @click="login">
        Login
      </v-btn>

      <div class="text-center mt-4">
        <span>Don't have an account?</span>
        <v-btn variant="text" @click="$router.push('/register')">
          Register
        </v-btn>
      </div>

    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()

const login = async () => {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value
  })

  if (error) alert(error.message)
  else router.push('/dashboard')
}
</script>