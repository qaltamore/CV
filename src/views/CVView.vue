<script setup lang="ts">
import AppImage from '@/components/AppImage.vue'
import CvHobbies from '@/components/cv/CvHobbies.vue'
import CvSkills from '@/components/cv/CvSkills.vue'
import CvProfile from '@/components/cv/CvProfile.vue'
import CvCoordinates from '@/components/cv/CvCoordinates.vue'
</script>

<!-- HTML -->
<template>
  <section class="cv">
    <!-- LEFT COL : Profile and, CvHobbies if desktop -->
    <div class="cv__left-col">
      <!-- Profile -->
      <CvProfile class="cv__section" />

      <!-- CvHobbies - DESK -->
      <CvHobbies v-if="$env.isDesk" class="cv__section" />
    </div>

    <!-- MIDDLE COL : Buttons & Book -->
    <div class="cv__middle-col">
      <div class="cv__buttons-wrapper">
        <!-- Go to Figma -->
        <a href="https://www.figma.com/design/lYmJcTbVC1W4phfjapLugi/Website?node-id=7-449&t=xdZMuSqXg60IrHuh-1" target="_blank" class="cv__button cv__button--secondary"><p v-text="$t('cv.buttons.figma')" /></a>

        <!-- Download cv btn -->
        <a href="/cv.pdf" download class="cv__button"><h4 v-text="$t('cv.buttons.download')" /></a>

        <!-- Go to Github -->
        <a href="https://github.com/qaltamore/CV" target="_blank" class="cv__button cv__button--secondary"><p v-text="$t('cv.buttons.git')" /></a>
      </div>

      <!-- Book -->
      <div class="cv__book-wrapper">
        <AppImage src="book.png" alt="image livre" class="cv__img-book" />
      </div>
    </div>

    <!-- RIGHT COL : Coordinates and Skills (and CvHobbies when mobile) -->
    <div class="cv__right-col">
      <!-- CvHobbies - MOB -->
      <CvHobbies v-if="!$env.isDesk" class="cv__section" />

      <!-- Coordinates -->
      <CvCoordinates class="cv__section" />

      <!-- Skills -->
      <CvSkills class="cv__section" />
    </div>
  </section>
</template>

<!-- CSS -->
<style scoped lang="scss">
.cv {
  width: 100%;
  height: 100%;
  padding: dvh(50px) dvw(50px);

  display: flex;
  justify-content: space-between;
  gap: dvw(30px);

  @include breakpoint('mob') {
    padding: mvh(20px) mvw(14px);

    flex-direction: column;
    gap: 0;
  }

  @include breakpoint('tab') {
    padding: tvh(20px) tvw(14px);

    flex-direction: column;
    gap: 0;
  }

  &__buttons-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 18px;

    @include breakpoint('mob') {
      gap: mvw(12px);
    }

    @include breakpoint('tab') {
      gap: tvw(12px);
    }
  }

  &__button {
    padding: dvh(18px) dvw(48px);
    background-image: url("@images/parchment-bg.jpg");
    background-size: cover;
    border-radius: 10px;
    box-shadow: 0 4px 4px rgba(0, 0, 0, 0.15);

    color: $red-dark;

    @include breakpoint('mob') {
      padding: mvh(12px) mvw(16px);
    }

    @include breakpoint('tab') {
      padding: tvh(12px) tvw(16px);
    }

    &--secondary {
      padding: dvh(9px) dvw(24px);
      font-weight: bold;

      @include breakpoint('mob') {
        padding: mvh(5px) mvw(10px);
      }

      @include breakpoint('tab') {
        padding: tvh(5px) tvw(10px);
      }
    }
  }

  &__book-wrapper {
    margin-top: dvh(70px);

    @include breakpoint('mob') {
      margin: mvh(120px) 0 mvh(80px);
    }

    @include breakpoint('tab') {
      margin: tvh(40px) 0;
    }
  }

  &__img-book {
    filter: drop-shadow(0px 10px 5px rgba(0, 0, 0, 0.25));

    @include breakpoint('mob') {
      transform-origin: left center;
      transform: scale(1.9);
    }
  }

  /** LEFT COLUMN **/
  &__left-col {
    @include breakpoint('mob-tab') {
      order: 2;
    }
  }

  /** MIDDLE COLUMN **/
  &__middle-col {
    display: flex;
    flex-direction: column;
    align-items: center;

    @include breakpoint('mob-tab') {
      order: 1;
    }
  }

  /** RIGHT COLUMN **/
  &__right-col {
    @include breakpoint('mob-tab') {
      order: 3;
      display: flex;
      flex-direction: column-reverse;
    }
  }
}
</style>
