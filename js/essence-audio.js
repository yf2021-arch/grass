import { skipLead } from './lead.js'

// One utterance at a time. Each request owns its blob URL, including after navigation.
export function createLessonVoice(urlFor, button, status) {
  let pending = null
  function message(text) {
    status.textContent = text
    status.hidden = !text
  }
  function stop() {
    const old = pending
    pending = null
    if (old?.player) {
      old.player.onended = old.player.onerror = null
      old.player.pause()
    }
    if (old?.url) URL.revokeObjectURL(old.url)
    if (old?.utterance) window.speechSynthesis.cancel()
    button.textContent = '▶ Listen'
    message('')
  }
  async function speak(text, onEnd, voiceIndex = 0) {
    stop()
    const job = pending = {}
    button.textContent = '■ Stop'
    const finish = () => { if (pending === job) { stop(); if (typeof onEnd === "function") onEnd() } }
    const fail = () => {
      if (pending !== job) return
      stop()
      message('Audio unavailable. Tap Listen to retry or update the offline audio pack.')
    }
    try {
      const url = await urlFor(text)
      if (pending !== job) {
        if (url) URL.revokeObjectURL(url)
        return
      }
      if (url) {
        job.url = url
        const player = job.player = new Audio(url)
        player.onended = finish
        player.onerror = fail
        skipLead(player)
        await player.play()
        return
      }
      // Older packs may predate the lesson examples. Never use a remote voice.
      const synth = window.speechSynthesis
      const locals = synth?.getVoices().filter(v => v.localService && /^ja(-|_|$)/i.test(v.lang))
      const local = locals?.[voiceIndex] || locals?.[0]
      if (!local) { fail(); return }
      const utterance = job.utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = local.lang
      utterance.voice = local
      utterance.onend = finish
      utterance.onerror = fail
      synth.speak(utterance)
    } catch { fail() }
  }
  return { speak, stop, busy: () => pending !== null }
}
