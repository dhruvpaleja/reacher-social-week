# A social week for Reacher

A job sample by Dhruv Paleja for Reacher's remote Social Media Marketer role. Not Reacher's website or posts, and not affiliated with Reacher.

- Five customer wins from reacherapp.com turned into a Monday-to-Friday calendar
- A 9:16 short for each, rendered live on canvas, saveable as 1080x1920 WebM with a cover PNG and an .srt file
- Captions for TikTok, Instagram, LinkedIn, X and YouTube, each with its first line cut to what that feed shows before "more"

`kit/posts.js` holds the posts; `npm test` fails if a post uses a number reacherapp.com doesn't publish (read 10 Dec 2026) or a caption runs past the fold.

```
npm install
npm test
npm run dev
```
