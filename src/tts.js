const meSpeak = require('mespeak');
meSpeak.loadConfig(require('mespeak/src/mespeak_config.json'));
meSpeak.loadVoice(require('mespeak/voices/en/en-us.json'));
globalThis.boxySynth = text => {
  const wav = meSpeak.speak(text, { rawdata: 'array', speed: 165 });
  return wav ? new Uint8Array(wav).buffer : null;
};
