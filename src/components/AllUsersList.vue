<script setup lang="ts">
import { ref, onMounted } from 'vue'
import type { UserDTO } from '@/types/dto/UserDTO';
import type { MemberDto } from '@/types/dto/MemberDto';

defineProps({
  users: {
    type: Array as () => UserDTO[],
    default: () => [],
  },
  members: {
    type: Array as () => MemberDto[],
    default: () => [],
  },
})

</script>



<template>
<div class="list-container">

  <h1 class="list-title">Beboere</h1>
  <ul class="entry-list">
    <h2 class="underline">Brukere</h2>
    <li
      v-for="user in users"
      class="entry"
      :key="user.id"
    >
      <div class="entry-container">
        <div class="entry-text">
          <div class="entry-title">{{ user.firstName }} {{ user.lastName }}</div>
          <div class="entry-subtitle">{{ user.email }}</div>
        </div>
      </div>
    </li>

    <h2 class="underline">Medlemmer</h2>
    <li
      v-for="(member, index) in members"
      class="entry"
      :key="index"
    >
      <div class="entry-container">
        <div class="entry-text">
          <div class="entry-title">{{ member.firstName }} {{ member.lastName }}</div>
          <div class="entry-subtitle">{{ member.memberType }}</div>
        </div>
      </div>
    </li>
  </ul>
</div>
</template>
