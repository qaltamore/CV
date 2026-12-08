<script setup lang="ts">
import { ref, watch } from 'vue'
import { useAudioStore } from '@/stores/audio.ts'

const props = defineProps<{ openedPopin: boolean }>()
const emit = defineEmits<{ done: [] }>()

const popinText1 = ref(false)
const popinText2 = ref(false)

watch(() => props.openedPopin, (opened) => {
  if (!opened) return // if popin closes
  popinText1.value = true

  setTimeout(() => {
    popinText1.value = false
    popinText2.value = true
  }, 5000)
})

const closePopin = () => {
  emit('done')
}

const unmuteWebsite = () => {
  useAudioStore().authorizedAudio() // Unmute
  closePopin()
}
</script>

<!-- HTML -->
<template>
  <section class="loader-popin" :class="{ 'active': openedPopin }">
    <p class="loader-popin__text" :class="{ 'visible': popinText1}">
        <span v-for="(letterTxt1, l1Idx) in $tm('loader.text1')" :key="`text-1-letter--${l1Idx}`"
              class="loader-popin__text__letter"
              :style="{ '--i': l1Idx }">
          {{ letterTxt1 }}
        </span>
    </p>
    <div class="loader-popin__text" :class="{ 'visible': popinText2 }">
        <span v-for="(letterTxt2, l2Idx) in $tm('loader.text2')" :key="`text-1-letter--${l2Idx}`"
              class="loader-popin__text__letter"
              :style="{ '--i': l2Idx }">
          {{ letterTxt2 }}
        </span>
    </div>

    <div class="loader-popin__buttons-wrapper" :class="{ 'show-buttons': popinText2 }">
      <p class="loader-popin__button loader-popin__button--silence" @click="closePopin()">{{ $t('loader.btnSilence') }}</p>
      <p class="loader-popin__button loader-popin__button--music" @click="unmuteWebsite()">{{ $t('loader.btnMusic') }}</p>
    </div>
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
.loader-popin {
  pointer-events: none;

  @include cv-section;
  box-shadow: 0 0 10px #111;
  border: 0 #111 solid;

  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 0 dvw(32px);

  display: grid;
  align-items: center;

  opacity: 0;
  transition: all .4s ease-in-out;

  @include breakpoint('mob-tab') {
    width: 80vw;
    padding: 0 mtvw(32px);
  }

  &.active {
    pointer-events: auto;
    border-width: 2px;
    opacity: 1;
    padding: dvw(32px);

    @include breakpoint('mob-tab') {
      padding: mtvw(32px);
    }
  }

  &__text {
    grid-area: 1/1;
    vertical-align: center;

    &__letter {
      opacity: 0;
      transition: opacity .1s ease-in-out;

      .visible & {
        opacity: 1;
        transition-delay: calc(.4s + var(--i) * .05s);
      }
    }
  }

  &__buttons-wrapper {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    transform: translateY(120%);

    display: flex;
    justify-content: space-around;
  }

  &__button {
    @include button;
    box-shadow: 0 0 10px #111;
    border: 2px #111 solid;
    background-image: none;

    transform: scale(0);
    transition: transform .4s ease-in-out 6s;

    @include breakpoint('mob-tab') {
      min-width: mtvw(120px);
    }

    .show-buttons & {
      transform: scale(1);
    }

    &--silence {
      background-color: #A84A4B;
      color: #fff;
    }

    &--music {
      background-color: #237246;
      color: #fff;
    }
  }
}
</style>
