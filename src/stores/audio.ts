import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getAudio } from '@/utils/assets.ts'

type AudioTrack = 'tavern-chaos' | 'lively-tavern' | 'tavern-tales' | 'witcher-dance'

export const useAudioStore = defineStore('audio', () => {
  let playingAudio: HTMLAudioElement = new Audio(getAudio('tavern-chaos.mp3'))
  playingAudio.volume = 0.1 // default volume
  const audioAllowed = ref(false)
  const isPlaying = ref(false)
  const audioVolume = ref(0.01)
  const actualSlug = ref('')

  const authorizedAudio = (): void => {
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
    playingAudio.volume = audioVolume.value
    playingAudio.play().catch((err) => {
      console.warn('Audio didn\'t play : ', err)
    })
    playingAudio.loop = loop
    isPlaying.value = true
  }

  const upAudio = (): void => {
    if (playingAudio.volume < 1) setVolume(audioVolume.value + 0.1)
  }

  const downAudio = (): void => {
    if (playingAudio.volume > 0) setVolume(audioVolume.value - 0.1)
  }

  const setVolume = (value: number, precision: number = 10): void => {
    const clamped = Math.min(1, Math.max(0, value)) // between 0 and 1
    audioVolume.value = Math.round(clamped * precision) / precision // round 0.1 to avoid 0.9999 and things like that
    playingAudio.volume = audioVolume.value
    console.log('volume', audioVolume.value)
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

  const startSound = (soundName: string, volume?: number): void => {
    if (audioAllowed.value && isPlaying.value) {
      const sound: HTMLAudioElement = new Audio(getAudio(`${soundName}.mp3`))
      sound.volume = volume || audioVolume.value
      sound.play().catch((err) => {
        console.warn('Sound didn\'t play : ', err)
      })
      sound.loop = false
    }
  }

  // check if we can play with the volume (not for iOS/Safari)
  const volumeSupported = ((): boolean => {
    const testAudio = new Audio()
    testAudio.volume = 0.5
    return testAudio.volume === 0.5
  })

  return {
    changeTrack,
    playAudio, stopAudio, toggleAudio,
    getState, actualSlug,
    volume: audioVolume,
    upAudio, downAudio, setVolume,
    audioAllowed, authorizedAudio,
    startSound,
    volumeSupported
  }
})
