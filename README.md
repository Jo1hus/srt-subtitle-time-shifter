# SRT Subtitle Time Shifter

Shift every subtitle timestamp by a signed millisecond offset and download the corrected SRT.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Shift subtitles** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Enter a signed offset in milliseconds. For example, -1250 moves cues 1.25 seconds earlier. The tool rejects changes that would move the start before zero and keeps cue numbering, captions and supported timing suffixes.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

## License

MIT. See [LICENSE](LICENSE).
