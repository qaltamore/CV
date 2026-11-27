<script setup lang="ts">
</script>

<!-- HTML -->
<template>
  <section class="cv-skills">
    <h4 class="cv-skills__title" v-text="$t('cv.skills.title')" />

    <p class="cv-skills__subtitle"><strong>{{ $t('cv.skills.languages.label') }}</strong></p>
    <ul>
      <li v-for="(language, lIdx) in $tm('cv.skills.languages.list')" :key="`cv-lang--${lIdx}`" v-text="language" />
    </ul>

    <p class="cv-skills__subtitle"><strong>{{ $t('cv.skills.tools.label') }}</strong></p>
    <ul>
      <li v-for="(tool, tIdx) in $tm('cv.skills.tools.list')" :key="`cv-tool--${tIdx}`" v-text="tool" />
    </ul>
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
.cv-skills {
  @include cv-section;

  &__title {
    @include cv-title;
  }

  &__subtitle {
    margin-top: drem(10px);
    margin-bottom: drem(6px);

    @include breakpoint('mob') {
      margin-top: mvh(16px);
      margin-bottom: mvh(2px);
    }

    @include breakpoint('tab') {
      margin-top: tvh(16px);
      margin-bottom: tvh(2px);
    }

    &:first-of-type {
      margin-top: 0;
    }
  }

  & ul {
    @include cv-list;
  }
}
</style>
