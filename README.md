# J.J. Ricson (S) Pte Ltd

Static recreation of [jjricson.com](https://www.jjricson.com/), the site of J.J. Ricson (S) Pte Ltd, a Singapore interior design and build firm established in 1982.

The pages are hand-written HTML and CSS. Images and the favicon are stored in this repository. There is no build step and no Wix runtime.

## Pages

| File | Original |
| --- | --- |
| `index.html` | Residential (home), with Emerald Hill, Springleaf, Pandan Valley and Bukit Timah |
| `commercial.html` | Commercial galleries |
| `about.html` | About |
| `contact.html` | Contact form and Singapore address |

## Preview locally

From the repository root:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/. Any static file server works (`npx serve .` is another option). Open the HTML files directly in a browser as well; paths are relative.

## Deploy

Publish the repository root. There is no build command and no framework.

**Netlify.** New site from Git, or drag the folder onto the Netlify drop. Build command: empty. Publish directory: `.` (the repository root).

**Vercel.** Import the repository. Framework preset: Other. Build command: empty. Output directory: `.`

**Cloudflare Pages.** Create a project from the repository. Build command: empty. Build output directory: `/` (the repository root).

## Contact form

The original form was a Wix form and posted to Wix. That endpoint does not work on a static host, and the site does not publish a recipient email address.

The form is rebuilt with the same fields (Name, Email, Subject, Message) and Send button. It does not send anywhere until you set a recipient:

1. Open `contact.html` and set `data-email` on the form, for example `data-email="hello@example.com"`.
2. Submit then opens the visitor's mail client with the fields filled in (`mailto`).

Until that address is set, Send shows a note that the form is not connected. The placeholder is commented in `contact.html` and in `js/main.js`.

To use a hosted form instead (Netlify Forms, Formspree, Getform, and similar), point the form `action` at that service and remove the script's `preventDefault` handling.
