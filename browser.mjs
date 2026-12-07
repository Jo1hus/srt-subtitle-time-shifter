import * as tool from './tool.mjs';
const form = document.querySelector('form');
const input = document.querySelector('#input');
const extra = document.querySelector('#extra');
const file = document.querySelector('#file');
const output = document.querySelector('#output');
const status = document.querySelector('#status');
const download = document.querySelector('#download');
const copy = document.querySelector('#copy');
let revision = 0;

function updateOutput(text = '', message = '') {
  output.value = text;
  status.textContent = message;
  download.disabled = copy.disabled = !text;
}

if (tool.extraLabel) {
  document.querySelector('#extra-label').textContent = tool.extraLabel;
  document.querySelector('#extra-box').hidden = false;
}

file.addEventListener('change', async () => {
  const selected = file.files[0];
  if (!selected) return;
  const current = ++revision;
  try {
    if (selected.size > 5 * 1024 * 1024) throw new Error('Choose a file smaller than 5 MiB.');
    const text = new TextDecoder('utf-8', { fatal: true }).decode(await selected.arrayBuffer());
    if (current !== revision) return;
    input.value = text;
    updateOutput('', 'Loaded ' + selected.name + '.');
  } catch (error) {
    if (current === revision) updateOutput('', error.message);
  }
});

document.querySelector('#example').addEventListener('click', () => {
  revision++;
  input.value = tool.sample.input;
  extra.value = tool.sample.extra ?? '';
  form.requestSubmit();
});
for (const field of [input, extra]) {
  field.addEventListener('input', () => {
    revision++;
    updateOutput();
  });
}
form.addEventListener('submit', (event) => {
  event.preventDefault();
  try {
    if (!input.value.trim()) throw new Error('Add the input or try the example.');
    if (input.value.length > 5 * 1024 * 1024) throw new Error('Use an input smaller than 5 MiB.');
    const result = tool.run(input.value, extra.value);
    const text = typeof result === 'string' ? result : result.text;
    updateOutput(text, (typeof result === 'object' && result.note) || 'Output ready.');
  } catch (error) {
    updateOutput('', error.message);
  }
});
download.addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([output.value], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'result.' + tool.extension;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    status.textContent = 'Copied.';
  } catch {
    output.select();
    status.textContent = 'Select Copy in your browser to copy the result.';
  }
});
