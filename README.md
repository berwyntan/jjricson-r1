# J.J. Ricson (S) Pte Ltd

Static recreation of [jjricson.com](https://www.jjricson.com/), the site of J.J. Ricson (S) Pte Ltd, a Singapore interior design and build firm established in 1982.

The pages are hand-written HTML and CSS. Images and the favicon are stored in this repository. There is no build step and no Wix runtime.

## Pages

| File | Original |
| --- | --- |
| `index.html` | Residential (home), with Emerald Hill, Springleaf, Pandan Valley and Bukit Timah |
| `commercial.html` | Commercial galleries |
| `about.html` | About |
| `contact.html` | Contact — company name and Singapore |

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
