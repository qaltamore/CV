<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppImage from '@/components/AppImage.vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import type { Swiper as SwiperType } from 'swiper/types'
import 'swiper/css'

const { tm } = useI18n()
const paginationIndex = ref(0)

const experiences = computed(() => {
  const list = tm('cv.experiences')
  return Array.isArray(list) ? list : []
})

const onSlideChange = (swiper: SwiperType): void => {
  paginationIndex.value = swiper.activeIndex
}
</script>

<!-- HTML -->
<template>
  <section class="cv-book">
    <!-- Pagination -->
    <div class="cv-book__pagination">
      <div v-for="(_, pIndex) of experiences" :key="`page-${pIndex}`" class="cv-book__pagination__item">
        <div class="cv-book__pagination__item__bullet" :class="{ 'active': pIndex <= paginationIndex }"></div>
        <div v-if="pIndex < experiences.length - 1" class="cv-book__pagination__item__line"></div>
      </div>
    </div>

    <!-- Book image -->
    <AppImage src="book.png" alt="image livre" class="cv-book__img-illustration" />

    <!-- Experiences Slider -->
    <swiper
      class="cv-book__swiper"
      :slides-per-view="1"
      :space-between="100"
      @slide-change="onSlideChange"
    >
      <swiper-slide v-for="(experience, eIndex) in experiences" :key="`slide-${eIndex}`" class="cv-book__experience">
        <h2 v-html="experience.title" class="cv-book__experience__title" />
        <h4 v-html="`${experience.compagny} - ${experience.type}`" class="cv-book__experience__compagny" />
        <p v-html="experience.details" class="cv-book__experience__details" />
        <p class="cv-book__experience__technos"><strong>Technos :</strong> {{ experience.technos }}</p>
        <p v-html="experience.dates" class="cv-book__experience__dates" />
      </swiper-slide>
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
  height: dvh(400px);

  @include breakpoint('mob') {
    height: mvw(534px);
    margin-top: mvh(32px);
  }

  @include breakpoint('tab') {
    height: tvh(400px);
  }

  &__pagination {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 8px;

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

  &__img-illustration {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -45%);
    filter: drop-shadow(0px 10px 5px rgba(0, 0, 0, 0.25));

    @include breakpoint('mob') {
      left: 0;
      transform: translateY(-45%);
      width: mvw(660px);
    }
  }

  &__swiper {
    width: 100%;
    height: 90%;

    @include breakpoint('mob') {
      padding: mvw(48px) mvw(28px) mvw(20px) mvw(56px);
    }
  }

  &__experience {
    position: relative;

    &__title {
      @include breakpoint('mob') {
        font-size: mvw(20px);
      }
    }

    &__compagny {
      @include breakpoint('mob') {
        font-size: mvw(14px);
        margin-top: mvw(4px);
      }
    }

    &__details {
      @include breakpoint('mob') {
        margin: mvw(20px) 0;
      }
    }

    &__dates {
      position: absolute;
      bottom: 0;
      right: 0;
    }
  }
}
</style>
