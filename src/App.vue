<template>
  <v-app>
    <v-app-bar color="#1E4D2B" dark flat>
      <v-toolbar-title class="font-weight-bold">
        QR Attendance Tracker
      </v-toolbar-title>
    </v-app-bar>

    <v-main class="bg-grey-lighten-4">
      <router-view />
    </v-main>
  </v-app>
</template>