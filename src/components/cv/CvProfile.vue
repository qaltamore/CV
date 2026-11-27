<script setup lang="ts">
</script>

<!-- HTML -->
<template>
  <section class="cv-profile">
    <h4 class="cv-profile__title" v-text="$t('cv.profile.title')" />

    <p v-for="(profile, cIdx) in $tm('cv.profile.content')" :key="`cv-profile--${cIdx}`" v-html="profile" />
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
.cv-profile {
  @include cv-section;

  &__title {
    @include cv-title;
  }

  & p:not(:last-child) {
    margin-bottom: drem(16px);

    @include breakpoint('mob') {
      margin-bottom: mvh(16px);
    }

    @include breakpoint('tab') {
      margin-bottom: tvh(16px);
    }
  }
}
</style>
