# Images and video

The repository holds no images. Every image and video is hosted on snesl.dk
and referenced by its full URL, `https://snesl.dk/media/<md5>.<ext>`. The name
is the MD5 hash of the file content, so the URL is known before the upload and
a changed file always gets a new URL.

`public/landing_video.mp4` is the one exception. It is the intro video for
2026, from before the videos moved to snesl.dk. Nothing references it, but
Vite copies it into every build, so every release uploads its 30 MB.

## Add an image

1. Convert the image to WebP. Keep the full width for a map or a poster.

   ```bash
   cwebp -q 86 kort.png -o kort.webp
   ```

2. Compute the name.

   ```bash
   md5sum kort.webp    # 8d8fdc88...  ->  8d8fdc88....webp
   ```

3. Reference `https://snesl.dk/media/<md5>.webp` in the component, with an `alt` text in Danish.
4. Ask the maintainer for a go, then upload. The response body is the file name.

   ```bash
   curl -sS --data-binary @kort.webp 'https://snesl.dk/api/media?path=kort.webp'
   ```

5. Check that the URL answers with 200.

On NixOS, `nix shell nixpkgs#libwebp nixpkgs#imagemagick -c` gives `cwebp` and
`magick`.

The upload needs no login, the file is public at once, and the API has no
delete. That is why step 4 needs a go. The server reads the whole upload into
memory, so keep a video well under 100 MB. Transcode it to H.264 in an MP4
container at 720p first.

The image for link previews (`og:image` in `index.html`) is a JPEG, 1200 px
wide. Not every preview service reads WebP.

## Check before the upload

A URL that is not uploaded yet gives a broken image in the dev server. To look
at the pages first, build the site, copy `build/` to a scratch directory,
put the new files there under `media/` with their hash names, replace
`https://snesl.dk/media/<md5>` with `/media/<md5>` in the copy, and serve the
copy with `python3 -m http.server`.

## Images in use

| File | Where | What |
|---|---|---|
| `7f3129d99fb471685992f9bb960868e0.png` | Top bar, Om, favicon | Logo |
| `65be6271bd54c5f4edb60ab6b6ccde9a.webp` | Hero | Wide poster 2027 |
| `df5b9dcc699d32a0968fa8b0af0394c2.jpg` | `og:image` | Wide poster 2027, 1200 px |
| `8d8fdc888479fe8d3e9189d4b916c4f2.webp` | Kort | Map of the grounds 2027 |
| `fcd71a73dc46e14931abb0c096ac8cde.webp` | Praktisk info | Route to the parking at Møllevej 52 |
| `5a423b285b69157619ee20c55ebf18fb.png` | Kontakt | Road sign |

The pages in `pending_pages` still reference their images from 2026.
