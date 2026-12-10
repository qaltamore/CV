<script setup lang="ts">
import { useAudioStore } from '@/stores/audio'
</script>

<!-- HTML -->
<template>
  <section class="settings">
    <div v-if="!$env.isIOS" class="settings__update-sound-wrapper">
      <div class="settings__sound-info">
        <div v-for="i of 10" :key="`sound-${i}`" class="settings__sound-info__item" :class="[`settings__sound-info__item--${i}`, { 'active': (i / 10) <= useAudioStore().volume }]"></div>
      </div>

      <h4 class="settings__cta" @click="useAudioStore().upAudio()">{{ $t('settings.upSound') }}</h4>
      <h4 class="settings__cta" @click="useAudioStore().downAudio()">{{ $t('settings.downSound') }}</h4>
    </div>

    <h2 class="settings__label">{{ $t('settings.themeLabel') }}</h2>
    <div class="settings__update-music-wrapper">
      <h4 v-for="(music, mIndex) in $tm('settings.musics')" :key="`music-${mIndex}`"
          class="settings__cta" :class="{ 'active': music.slug === useAudioStore().actualSlug }"
          @click="useAudioStore().changeTrack(music.slug)">{{ music.label }}</h4>
    </div>
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
$case-color: #fff;

.settings {
  width: 100%;
  height: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;
  gap: dvh(30px);

  @include breakpoint('mob-tab') {
    padding: mtvh(32px) mtvw(20px);
    gap: mtvh(16px);
  }

  &__update-sound-wrapper {
    display: flex;
    flex-direction: column;
    gap: dvh(16px);
    margin-bottom: dvh(52px);

    @include breakpoint('mob-tab') {
      gap: mtvh(16px);
      width: 100%;
      margin-bottom: mtvh(40px);
    }
  }

  &__sound-info {
    display: flex;
    justify-content: center;
    gap: dvw(8px);

    @include breakpoint('mob-tab') { gap: mtvw(8px); }

    &__item {
      width: dvw(16px);
      height: dvw(16px);
      border: 2px $case-color solid;

      transition: background-color .4s ease-in-out;

      @include breakpoint('mob') {
        width: mvw(16px);
        height: mvw(16px);
      }

      @include breakpoint('tab') {
        width: tvw(24px);
        height: tvw(24px);
      }

      &.active {
        background-color: $case-color;
      }
    }
  }

  &__update-music-wrapper {
    display: flex;
    flex-direction: column;
    gap: dvw(16px);

    @include breakpoint('mob-tab') {
      gap: mtvh(16px);
      width: 100%;
    }
  }

  &__label {
    color: #fff;
    text-align: center;
    white-space: pre-line;
  }

  &__cta {
    @include button;
    text-align: center;
    cursor: pointer;

    transition: all .4s ease-in-out;

    @include breakpoint('tab') {
      padding: tvh(24px) tvw(20px);
    }

    &.active {
      border: 2px solid $case-color;
      box-shadow: 0 0 5px 1px $case-color;
    }
  }
}
</style>
