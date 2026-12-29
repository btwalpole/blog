# Blog

Built with [Eleventy](https://www.11ty.dev). `npm run dev` serves it at http://localhost:8080, `npm run build` writes it to `_site`.

- **Your name and email:** `src/_data/site.json`
- **Posts:** one Markdown file each in `src/writing`. Set `title`, `description` and `date`; `readTime`, `image` and `imageAlt` are optional.
- **Boards:** one file each in `src/inspiration/boards`. `cover.photos` takes two image paths, plus an optional third that sits uncropped on the `colour` tile. Each list under `columns` is one column of pieces: `photo` (`ratio`, `src`, `alt`, and optionally `credit` and `creditUrl`), `note`, `palette` or `type`. The piece count is worked out for you.
- **Images:** put them in `src/images` and refer to them as `/images/name.jpg`. Anything without an image shows a labelled slot.
- **Colours and type:** the variables at the top of `src/css/site.css`.

## Editing on GitHub

Every change to the `main` branch is published to GitHub Pages, usually within a couple of minutes. The Actions tab shows progress; if a build fails, the live site stays as it was.

- **Edit:** open a file in `src/writing` or `src/inspiration/boards` and click the pencil, then commit to `main`.
- **Add a post:** in `src/writing`, choose Add file, then Create new file. Name it in lower case with hyphens, such as `my-new-post.md`; that becomes its address. Start it with:

  ```
  ---
  title: My new post
  description: One line for the home page.
  date: 2027-01-15
  ---

  Write here.
  ```

  Put quotes around a title or description that contains a colon followed by a space.
- **Add images:** upload them to `src/images`, then use `![What it shows](/images/name.jpg)` in a post.
