# DevKit
Five browser tools for working offline. Format JSON, generate passwords using Web Crypto, export QR codes as GIFs, preview Markdown and encode or decode URL components.

## Run locally
Extract the archive. In the DevKit directory run `python -m http.server 7134 --bind 127.0.0.1` and open http://127.0.0.1:7134 in a modern browser. No build or external services are required.

Try pasting {"region":"São Paulo"} into JSON and pressing Format. Copy the city into URL and press Encode to get S%C3%A3o%20Paulo.

## Privacy and limits
Inputs stay in page memory while switching tools. Reload to reset. Clipboard contents and downloaded files can persist. Following a Markdown link leaves the app. JSON parsing can round large numbers and discard duplicate keys. QR input is limited to 2,000 UTF-8 bytes.

## Contribute
With the server running, install Python Playwright and Chromium at /usr/bin/chromium on Linux. Run `python test.py` in another terminal. Include a regression test with bug fixes and use synthetic data in bug reports.

MIT licensed. Bundled markdown-it and qrcode-generator carry their own notices in NOTICES.txt.
