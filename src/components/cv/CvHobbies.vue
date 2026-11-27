<script setup lang="ts">
</script>

<!-- HTML -->
<template>
  <section class="cv-hobbies">
    <h4 class="cv-hobbies__title" v-text="$t('cv.hobbies.title')" />

    <ul>
      <li v-for="(hobby, hIdx) in $tm('cv.hobbies.list')" :key="`cv-hobby--${hIdx}`" v-text="hobby" />
    </ul>
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
.cv-hobbies {
  @include cv-section;

  &__title {
    @include cv-title;
  }

  & ul {
    @include cv-list;
    margin-bottom: 2%;
  }
}
</style>
