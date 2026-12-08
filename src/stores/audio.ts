import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getAudio } from '@/utils/assets.ts'

type AudioTrack = 'opening-door' | 'tavern-chaos' | 'lively-tavern' | 'tavern-tales' | 'witcher-dance'

export const useAudioStore = defineStore('audio', () => {
  let playingAudio: HTMLAudioElement = new Audio(getAudio('opening-door.mp3'))
  const audioAllowed = ref(false)
  const isPlaying = ref(false)
  const volume = ref(0.1)
  const actualSlug = ref('')

  const authorizedAudio = (): void => {
    console.log('test : ', audioAllowed.value)
    audioAllowed.value = true
  }

  const changeTrack = (audioName: AudioTrack, loop: boolean = true): void => {
    if (audioName !== actualSlug.value) {
      stopAudio()
      playingAudio = new Audio(getAudio(`${audioName}.mp3`))
      actualSlug.value = audioName
      playAudio(loop)
    }
  }

  const playAudio = (loop: boolean = true): void => {
    playingAudio.volume = volume.value
    playingAudio.play().catch((err) => {
      console.warn('Audio didn\'t play : ', err)
    })
    playingAudio.loop = loop
    isPlaying.value = true
  }

  const upAudio = (): void => {
    if (playingAudio.volume < 1) setVolume(volume.value + 0.1)
  }

  const downAudio = (): void => {
    if (playingAudio.volume > 0) setVolume(volume.value - 0.1)
  }

  const setVolume = (value: number): void => {
    const clamped = Math.min(1, Math.max(0, value)) // between 0 and 1
    volume.value = Math.round(clamped * 10) / 10 // round 0.1 to avoid 0.9999 and things like that
    playingAudio.volume = volume.value
  }

  const stopAudio = (): void => {
    playingAudio.pause()
    playingAudio.currentTime = 0
    isPlaying.value = false
  }

  const toggleAudio = (): void => {
    if (isPlaying.value) stopAudio()
    else playAudio()
  }

  const getState = (): boolean => {
    return isPlaying.value
  }

  return { audioAllowed, authorizedAudio, changeTrack, playAudio, stopAudio, toggleAudio, getState, volume, upAudio, downAudio, actualSlug }
})
