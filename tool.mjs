export const sample = {
  input: '1\n00:00:02,500 --> 00:00:04,100\nHello, world!\n\n2\n00:00:05,000 --> 00:00:06,000\nSecond caption.\n',
  extra: '-1250',
};
export const extraLabel = 'Offset in milliseconds';
export const extension = 'srt';
const pattern = /^(?<start>\d{2,}:\d{2}:\d{2},\d{3})[ \t]+-->[ \t]+(?<end>\d{2,}:\d{2}:\d{2},\d{3})(?<tail>[ \t].*)?$/;

function milliseconds(stamp) {
  const [hours, minutes, seconds, ms] = stamp.split(/[:,]/).map(Number);
  if (minutes > 59 || seconds > 59) throw new Error('Invalid timestamp ' + stamp);
  return ((hours * 60 + minutes) * 60 + seconds) * 1000 + ms;
}
function timestamp(ms) {
  const pad = (value, size = 2) => String(value).padStart(size, '0');
  return pad(Math.floor(ms / 3600000)) + ':' + pad(Math.floor(ms / 60000) % 60)
    + ':' + pad(Math.floor(ms / 1000) % 60) + ',' + pad(ms % 1000, 3);
}
export function run(input, extra) {
  const offset = Number(extra);
  if (!extra?.trim() || !Number.isSafeInteger(offset)) throw new Error('Enter a whole number of milliseconds.');
  const blocks = input.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trim().split(/\n[ \t]*\n/);
  return blocks.map((block, index) => {
    const lines = block.split('\n');
    const match = lines[1]?.match(pattern);
    if (!/^\d+$/.test(lines[0]) || !match || lines.length < 3) throw new Error('Invalid SRT cue ' + (index + 1));
    const start = milliseconds(match.groups.start) + offset;
    const end = milliseconds(match.groups.end) + offset;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end <= start) {
      throw new Error('Cue ' + lines[0] + ' would have an invalid start or end time.');
    }
    lines[1] = timestamp(start) + ' --> ' + timestamp(end) + (match.groups.tail ?? '');
    return lines.join('\n');
  }).join('\n\n') + '\n';
}
