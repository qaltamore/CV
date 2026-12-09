<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import env from '@/utils/detectEnv.ts'
import AppImage from '@/components/AppImage.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import type { Swiper as SwiperType } from 'swiper/types'
import { Navigation, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import {useAudioStore} from "@/stores/audio.ts";

const { tm } = useI18n()
const modules = [Navigation, EffectFade]
const navigation = {
  prevEl: '.cv-book__arrow--prev',
  nextEl: '.cv-book__arrow--next'
}
const paginationIndex = ref(0)

const experiences = computed(() => {
  const list = tm('cv.experiences')
  return Array.isArray(list) ? list : []
})

const onSlideChange = (swiper: SwiperType): void => {
  useAudioStore().startSound('page-turn')
  paginationIndex.value = swiper.activeIndex
}

const slidesPerView = computed(() => {
  return env.isMob ? 1 : 2
})

const spreads = computed(() => {
  const result = []
  for (let i = 0; i < experiences.value.length; i += slidesPerView.value) {
    result.push(experiences.value.slice(i, i + slidesPerView.value))
  }
  return result
})

// In case we switch between portrait and landscape
watch(slidesPerView, () => { paginationIndex.value = 0 })
</script>

<!-- HTML -->
<template>
  <section class="cv-book">
    <!-- Pagination -->
    <div class="cv-book__pagination">
      <div v-for="(_, pIndex) of spreads" :key="`page-${pIndex}`" class="cv-book__pagination__item">
        <div class="cv-book__pagination__item__bullet" :class="{ 'active': pIndex <= paginationIndex }"></div>
        <div v-if="pIndex < spreads.length - 1" class="cv-book__pagination__item__line"></div>
      </div>
    </div>

    <!-- Book image -->
    <AppImage src="book.png" alt="image livre" class="cv-book__img-illustration" />

    <!-- Experiences Slider -->
    <swiper
      :key="slidesPerView"
      class="cv-book__swiper"
      :slides-per-view="1"
      :allow-touch-move="false"
      :modules="modules"
      effect="fade"
      :fade-effect="{ crossFade: true }"
      :navigation="navigation"
      @slide-change="onSlideChange"
    >
      <swiper-slide v-for="(spread, sIndex) in spreads" :key="`spread-${sIndex}`" class="cv-book__spread">
        <div v-for="(experience, eIndex) in spread" :key="`exp-${sIndex}-${eIndex}`" class="cv-book__experience">
          <h2 v-html="experience.title" class="cv-book__experience__title" />
          <h4 v-html="`${experience.compagny} - ${experience.type}`" class="cv-book__experience__compagny" />
          <p v-html="experience.details" class="cv-book__experience__details" />
          <p class="cv-book__experience__technos"><strong>Technos :</strong> {{ experience.technos }}</p>
          <p v-html="experience.dates" class="cv-book__experience__dates" />
        </div>
      </swiper-slide>

      <template #container-end>
        <AppImage src="arrow.png" class="cv-book__arrow cv-book__arrow--prev" alt="previous slide" />
        <AppImage src="arrow.png" class="cv-book__arrow cv-book__arrow--next" alt="next slide" />
      </template>
    </swiper>
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
$bullet-size: 16px;
$bullet-color: #fff;

.cv-book {
  position: relative;
  width: 100%;
  height: dvw(500px);
  margin-top: dvh(32px);

  @include breakpoint('mob') {
    height: mvw(534px);
    margin-top: mvh(32px);
  }

  @include breakpoint('tab') {
    height: tvh(640px);
    margin-top: tvh(32px);
  }

  /** PAGINATION **/
  &__pagination {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 8px;

    @include breakpoint('desk') {
      margin-bottom: dvw(20px);
    }

    @include breakpoint('tab') {
      margin-bottom: tvw(20px);
    }

    &__item {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;

      &__bullet {
        width: $bullet-size;
        height: $bullet-size;
        border: 2px $bullet-color solid;
        border-radius: 50%;
        transition: background-color .4s ease-in-out;

        &.active {
          background-color: $bullet-color;
        }
      }

      &__line {
        width: 20px;
        height: 4px;
        background-color: $bullet-color;
        margin-left: 8px;
      }
    }
  }

  /** NAVIGATION **/
  &__arrow {
    position: absolute;
    bottom: 0;
    z-index: 10;
    cursor: pointer;
    width: dvw(36px);

    @include breakpoint('mob-tab') {
      bottom: 3.5%;
      width: mtvw(36px);
    }

    &--prev {
      left: 0;
      transform: scaleX(-1);

      @include breakpoint('mob') { left: 13%; }
      @include breakpoint('tab') { left: 6%; }
      @include breakpoint('tab-land') { left: 3%; }
    }
    &--next {
      right: 0;

      @include breakpoint('mob-tab') { right: 5%; }
    }

    &.swiper-button-disabled {
      opacity: 0.3;
      cursor: default;
    }
  }

  /** BOOK **/
  &__img-illustration {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -40%);
    filter: drop-shadow(0px 10px 5px rgba(0, 0, 0, 0.25));
    width: dvw(616px);

    @include breakpoint('mob') {
      left: 0;
      transform: translateY(-45%);
      width: mvw(660px);
    }

    @include breakpoint('tab') {
      width: 95vw;
      transform: translate(-50%, -45%);
    }
  }

  /** SWIPER - Container **/
  &__swiper {
    width: dvw(500px);
    height: 90%;
    padding-top: dvw(60px);
    padding-bottom: dvw(4px);

    @include breakpoint('mob-tab') {
      width: 100%;
      padding: mtvw(48px) mtvw(28px) mtvw(20px) mtvw(56px);
    }

    @include breakpoint('tab') {
      height: 84%;
    }

    @include breakpoint('tab-land') { width: dvw(550px); }
    @include breakpoint('tiny-laptop') { width: dvw(530px); }
    @include breakpoint('laptop') { width: dvw(520px); }

    & :deep(.swiper-slide-active) {
      transition-delay: .4s; // Let some time before new active slide comes in
    }
  }

  /** SWIPER - Slide **/
  &__spread {
    display: flex;
    gap: dvw(60px);

    @include breakpoint('mob') { gap: 0; }
    @include breakpoint('tab') { gap: tvw(60px); }
  }

  &__experience {
    position: relative;
    flex: 1;
    min-width: 0;
    max-width: dvw(220px);
    padding-left: dvw(4px);

    @include breakpoint('mob') { max-width: initial; }
    @include breakpoint('tab') { max-width: tvw(280px); }

    @include breakpoint('tab-land') { padding-left: dvw(32px); }
    @include breakpoint('tiny-laptop') { padding-left: dvw(14px); }

    &__title {
      font-size: 24px;

      @include breakpoint('mob-tab') { font-size: mtvw(20px); }
      @include breakpoint('tab-land') { font-size: dvw(20px); }
      @include breakpoint('tiny-laptop') { font-size: dvw(22px); }
      @include breakpoint('laptop') { font-size: dvw(24px); }
    }

    &__compagny {
      font-size: 16px;
      margin-top: dvw(4px);

      @include breakpoint('mob-tab') {
        font-size: mtvw(14px);
        margin-top: mtvw(4px);
      }

      @include breakpoint('tab-land') { font-size: dvw(14px); }
      @include breakpoint('tiny-laptop') { font-size: dvw(15px); }
      @include breakpoint('laptop') { font-size: dvw(16px); }
    }

    &__details {
      margin: dvw(20px) 0;

      @include breakpoint('mob-tab') { margin: mtvw(20px) 0; }
      @include breakpoint('tab-land') { font-size: dvw(14px); }
      @include breakpoint('tiny-laptop') { font-size: dvw(15px); }
      @include breakpoint('laptop') { font-size: dvw(16px); }
    }

    &__technos {
      @include breakpoint('tab-land') { font-size: dvw(14px); }
      @include breakpoint('tiny-laptop') { font-size: dvw(15px); }
      @include breakpoint('laptop') { font-size: dvw(16px); }
    }

    &__dates {
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);

      @include breakpoint('tab-land') { font-size: dvw(14px); }
      @include breakpoint('tiny-laptop') { font-size: dvw(15px); }
      @include breakpoint('laptop') { font-size: dvw(16px); }
    }
  }
}
</style>
