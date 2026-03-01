<template>
  <v-container class="mt-6">

    <v-btn variant="text" @click="$router.push(`/event/${eventId}`)">
      ← Finish
    </v-btn>

    <v-card class="pa-6 rounded-xl">

      <h3 class="mb-4 font-weight-bold">
        <v-icon start>mdi-qrcode-scan</v-icon>
        Scan QR Codes
      </h3>

      <div id="reader" style="width:100%; max-width:500px; margin:auto"></div>

      <v-btn
        block
        class="mt-4"
        color="#1E4D2B"
        @click="startScanner"
      >
        <v-icon start>mdi-camera</v-icon>
        Start Camera
      </v-btn>

      <v-divider class="my-6"></v-divider>

      <h4>Manual Entry</h4>

      <div class="d-flex mt-2">
        <v-text-field
          v-model="manualId"
          label="Enter attendee ID"
          variant="outlined"
          hide-details
        />
        <v-btn color="#F28B8B" @click="addManual">
          Add
        </v-btn>
      </div>

    </v-card>

  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '../supabase'
import { Html5Qrcode } from 'html5-qrcode'

const route = useRoute()
const eventId = route.params.id
const manualId = ref('')
let scanner

const startScanner = async () => {
  scanner = new Html5Qrcode("reader")

  await scanner.start(
    { facingMode: "environment" },
    { fps: 10, qrbox: 250 },
    async (decodedText) => {
      await saveAttendance(decodedText)
    }
  )
}

const addManual = async () => {
  if (!manualId.value) return
  await saveAttendance(manualId.value)
  manualId.value = ''
}

const saveAttendance = async (studentId) => {
  const { data: existing } = await supabase
    .from('attendance')
    .select('*')
    .eq('event_id', eventId)
    .eq('student_id', studentId)

  if (existing.length > 0) {
    alert("Already scanned!")
    return
  }

  await supabase.from('attendance').insert([
    { event_id: eventId, student_id: studentId }
  ])

  alert("Recorded Successfully!")
}
</script>