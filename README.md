# Deborah Dada

Portfolio for [@deborah_dada_art](https://www.instagram.com/deborah_dada_art/), visual artist and muralist.
Next.js 16, React 19, plain CSS. No backend.

```bash
npm install
npm run dev
```

`npm run lint`, `npm run typecheck` and `npm run build` should all pass before pushing.

## The idea

Deborah opens every video with the back of a canvas, then turns it round. The site does the same: paintings
arrive back-first and turn to face you, and the details of each one are written on its back.

## Where things live

- `src/content/works.ts`: every painting (title, line, medium, year, wall colour, order)
- `src/content/site.ts`: name, bio line, social links
- `src/art/`: painting images and photos of Deborah
- `public/reveals/`: silent reveal clips and their posters

To add a painting, put the image in `src/art`, a clip in `public/reveals`, and add an entry to `works.ts`.

## To confirm with Deborah

- **Titles are working titles**, written for this site. None were given in the source videos.
- **Medium** is only known for *Between Them* (she calls it an oil painting). The rest say "Paint on ...".
- **Years** are only shown where her signature is dated. Sizes and prices are not listed.
- The view count on the home page comes from an Instagram screenshot taken on 22 December 2026.

## About the images

The paintings were recovered from her videos, not redrawn or AI-generated. Each one was flattened and fused from
up to 22 frames to bring back detail and remove hands and glare. Some edges are trimmed:

- *Someone Is Home*: a strip on the right, including the signature, was never fully in shot
- *Blowing a Kiss* and *Sideways Glance*: about 5 to 7% off the top, where her fingers covered the board
- *The Hill That Moves* and the other small canvases: a few percent, where the canvas edge curves

Flat photos or scans would be sharper. Drop them into `src/art` under the same file names.

## Contact

The form writes a message, copies it, and opens an Instagram chat with Deborah. Nothing is stored or sent by the site.
