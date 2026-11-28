# MAIN AI Projects – website demo

A demo website for MAIN's AI projects team: what we build, how we work, our brochure and case studies, the team and a contact form. It uses the design system of [mainmaastricht.com](https://mainmaastricht.com/) (violet `#7A6CFF`, ink `#171329`, Inter, wide caps headlines) so both sites look like one family.

This is a **demo**. A bar at the top of the page says so, and the contact form sends nothing yet.

## What's in the repo

```
index.html               All page content (edit texts here)
styles.css               Look and feel, using MAIN's colour and type tokens
app.js                   Mobile menu, nav colour on scroll, brochure check, demo form
assets/favicon.svg       Tab icon
assets/brochure/         Put brochure.pdf here
.nojekyll                Lets GitHub Pages serve the files as they are
```

No build step and no dependencies: it's plain HTML, CSS and JavaScript.

## See it on your computer

Open `index.html` in a browser. To test the brochure button as well, run a small local server from this folder:

```
python3 -m http.server 8000
```

Then go to http://localhost:8000.

## Put it on GitHub and publish it

1. Create an empty repository on GitHub, for example `main-ai-projects-site`.
2. In this folder:
   ```
   git remote add origin https://github.com/<your-account>/main-ai-projects-site.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / root**. The site appears at `https://<your-account>.github.io/main-ai-projects-site/` within a few minutes.
4. Later, for `projects.mainmaastricht.com`: add the domain under Settings → Pages → Custom domain, and ask whoever manages mainmaastricht.com to add a CNAME record pointing `projects` to `<your-account>.github.io`.

## How to edit

| To change | Where |
| --- | --- |
| Headline, services, process steps, FAQ | `index.html`, search for the section comment (`<!-- SERVICES -->` and so on) |
| Case studies | `index.html`, section `<!-- WORK -->`; copy an `<article class="card case">` block |
| Team | `index.html`, section `<!-- TEAM -->`; one `<li>` per person |
| Brochure | Drop `brochure.pdf` into `assets/brochure/` |
| Colours and fonts | Top of `styles.css` (`:root`) |
| Headline font | The site asks for `Horizon` first. If MAIN shares the font files, add them with `@font-face`; until then Archivo Expanded is used |

## Before launch

- [ ] Remove the demo bar at the top of `index.html`
- [ ] Add the real brochure (and check every client in it agreed to be named)
- [ ] Confirm everyone on the Team list agrees to be shown, and add photos
- [ ] Replace the team initials with photos (`<img>` inside `.avatar`)
- [ ] Connect the contact form to Microsoft Forms or a shared inbox, and update `app.js`
- [ ] Write a short privacy notice and link it in the footer
- [ ] Get the MAIN board's OK on the name and the `projects.mainmaastricht.com` address
- [ ] Only publish client names or details with the client's written OK
