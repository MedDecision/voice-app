// Send short batches of mono samples to the page. The output stays silent.
class Microphone extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buffer = new Float32Array(4096)
    this.used = 0
  }

  process(inputs) {
    const channel = inputs[0]?.[0]
    if (!channel) return true
    for (const sample of channel) {
      this.buffer[this.used++] = sample
      if (this.used === this.buffer.length) {
        this.port.postMessage(this.buffer, [this.buffer.buffer])
        this.buffer = new Float32Array(4096)
        this.used = 0
      }
    }
    return true
  }
}
registerProcessor('voice-microphone', Microphone)
