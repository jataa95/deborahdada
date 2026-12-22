# Deborah Dada

Portfolio for [@deborah_dada_art](https://www.instagram.com/deborah_dada_art/), visual artist and muralist.
Next.js 16, React 19, plain CSS. No backend.

```bash
npm install
npm run dev
```

`npm run lint`, `npm run typecheck` and `npm run build` should all pass before pushing.

## The idea

Her surname makes a four-letter masthead. On the cover it runs behind the figure in each painting, like a magazine.
Below that, the home page is one long gallery wall you walk along by scrolling. Every painting page is set in a deep
colour taken from that painting.

To put another painting on the cover, make a transparent cut-out of its subject at the same size and position as the
painting, save it in `src/art` as `<name>-figure.webp`, and add it to `slides` in `src/components/Cover.tsx`.

## Where things live

- `src/content/works.ts`: every painting (title, line, medium, year, background colour, size on the wall, order)
- `src/content/site.ts`: name, bio line, social links
- `src/art/`: master images of the paintings and photos of Deborah (not served)
- `public/art/`: the WebP files the site serves, made by `npm run images`
- `public/reveals/`: silent reveal clips and their posters

To add or replace an image, put it in `src/art` and run `npm run images`, then commit the result. For a new
painting, also add a clip in `public/reveals` and an entry to `works.ts`.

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

Flat photos or scans would be sharper. Drop them into `src/art` under the same file names and run
`npm run images`.

## Image delivery

The site does not use the Vercel image optimiser. `npm run images` makes each image at 480, 800, 1200 and full width
as WebP, and the browser picks one. Use the `Picture` component, not `next/image`.

## Contact

The form writes a message, copies it, and opens an Instagram chat with Deborah. Nothing is stored or sent by the site.
