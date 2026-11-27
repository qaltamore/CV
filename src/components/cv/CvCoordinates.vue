<script setup lang="ts">
import AppImage from '@/components/AppImage.vue'
</script>

<!-- HTML -->
<template>
  <section class="cv-coordinates">
    <h4 class="cv-coordinates__title" v-text="$t('cv.coordinates.title')" />

    <div v-for="(coordinate, cIdx) in $tm('cv.coordinates.content')" :key="`cv-coord--${cIdx}`" class="cv-coordinates__item">
      <AppImage :src="coordinate.icon" :alt="coordinate.alt" class="cv-coordinates__item__icon" />
      <p v-text="coordinate.text" />
    </div>
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
.cv-coordinates {
  @include cv-section;

  &__title {
    @include cv-title;
  }

  &__item {
    height: drem(38px);
    margin-top: drem(18px);

    display: flex;
    align-items: center;

    @include breakpoint('mob-tab') {
      height: mtvh(38px);
      margin-top: mtvh(8px);
    }

    &:first-of-type {
      margin-top: 0;
    }

    &__icon {
      margin-right: drem(14px);

      @include breakpoint('mob-tab') {
        margin-right: mtvw(14px);
      }
    }
  }
}
</style>
