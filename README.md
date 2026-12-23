# Sneha Sharma — Portfolio

## Updating content

Everything shown on the site is in **`src/data/portfolio.ts`**. Edit that file only:

| To change | Edit |
| --- | --- |
| Links, email, tagline, typed roles | `profile` |
| Show the phone number | `profile.showPhone = true` |
| Project repo links | `projects[].github` (currently the GitHub profile) |
| Project screenshots | `projects[].image` (a URL; a generated preview shows until set) |
| Certificate links and dates | `certifications[].certificateUrl`, `.date` |
| Resume | replace `public/resume/Sneha_Sharma_Resume.pdf` |
| Profile photo | replace `public/images/sneha-sharma-portrait.webp` (square) and `public/favicon.png` |

Contact form messages are saved in the `contact_submissions` table of the project's backend.
