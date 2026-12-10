import { reactive } from 'vue'

type EnvType = 'mob' | 'tab' | 'desk'

export type Env = {
  isMob: boolean
  isTab: boolean
  isDesk: boolean
  type: EnvType
  isIOS: boolean
}

const env: Env = reactive({
  isMob: false,
  isTab: false,
  isDesk: false,
  type: 'desk' as EnvType,
  isIOS: false
})

// Update env detection
const updateEnv = (): void => {
  env.isMob = mobileQuery.matches
  env.isDesk = desktopQuery.matches
  env.isTab = !env.isMob && !env.isDesk

  env.type = env.isMob ? 'mob' : env.isTab ? 'tab' : 'desk'
}

// is Mobile matching ?
const mobileQuery: MediaQueryList = window.matchMedia('(max-width: 767px)')
const desktopQuery: MediaQueryList = window.matchMedia('(min-width: 1024px)')

// is iOS/Safari ?
env.isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)

// Init
updateEnv()

// Watcher
mobileQuery.addEventListener('change', updateEnv)
desktopQuery.addEventListener('change', updateEnv)

export default env
