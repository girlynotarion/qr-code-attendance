<template>
  <v-container class="fill-height" fluid>
    <v-row justify="center">
      <v-col cols="12" md="4">
        <v-card class="pa-6">
          <v-card-title>Register</v-card-title>

          <v-text-field v-model="email" label="Email" />
          <v-text-field v-model="password" label="Password" type="password" />

          <v-btn block color="primary" @click="register">
            Register
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { supabase } from '../supabase'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')

const register = async () => {
  const { error } = await supabase.auth.signUp({
    email: email.value,
    password: password.value
  })

  if (error) alert(error.message)
  else router.push('/')
}
</script>