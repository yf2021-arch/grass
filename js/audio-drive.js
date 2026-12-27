import { call } from './sync.js';

// Keep one range in memory. The importer requests only missing clips in file order.
export async function syncAudio(settings, audio, progress, send = call) {
  const read = args => send(settings, {action:'audioUploadRead', ...args});
  const {version, size} = await read({});
  if (!version || !Number.isSafeInteger(size) || size < 12 || size > 250 * 1024 * 1024)
    throw Error('Apps Script の AudioUpload.gs を更新してください。');
  if (audio.info()?.driveVersion === version && await audio.complete()) return null;
  let start = -1, bytes = new Uint8Array();
  const source = {
    size, driveVersion:version,
    async read(offset, length) {
      const out = new Uint8Array(length);
      let pos = 0;
      while (pos < length) {
        const at = offset + pos;
        if (at < start || at >= start + bytes.length) {
          const chunk = await read({version, offset:at});
          if (chunk.version !== version || chunk.offset !== at || !chunk.data)
            throw Error('音声が変更されました。再試行してください。');
          const raw = atob(chunk.data);
          if (raw.length !== Math.min(2097152, size-at)) throw Error('音声データが途中で切れました。');
          bytes = new Uint8Array(raw.length);
          for (let i=0; i<raw.length; i++) bytes[i] = raw.charCodeAt(i);
          start = at;
        }
        const part = bytes.subarray(at-start, at-start+length-pos);
        out.set(part,pos);
        pos += part.length;
      }
      return out.buffer;
    },
    async verify() {
      if ((await read({})).version !== version) throw Error('Drive の音声が更新されました。もう一度同期してください。');
    }
  };
  return audio.importPack(source, progress);
}
