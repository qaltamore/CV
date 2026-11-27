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

    @include breakpoint('mob') {
      height: mvh(38px);
      margin-top: mvh(8px);
    }

    @include breakpoint('tab') {
      height: tvh(38px);
      margin-top: tvh(8px);
    }

    &:first-of-type {
      margin-top: 0;
    }

    &__icon {
      margin-right: drem(14px);

      @include breakpoint('mob') {
        margin-right: mvw(14px);
      }

      @include breakpoint('tab') {
        margin-right: tvw(14px);
      }
    }
  }
}
</style>
