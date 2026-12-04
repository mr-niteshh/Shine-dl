import express from 'express'

const app = express()
// Always the newest release's APK on GitHub (the file must be named app-release.apk in every release).
const APK = 'https://github.com/mrshinee/ShineMusic/releases/latest/download/app-release.apk'

// UptimeRobot pings this every 5 minutes so Render never spins the service down.
app.get('/health', (_req, res) => res.json({ ok: true }))

// Your own download link: opens -> redirects to GitHub -> download starts directly.
app.get('/shine_latest.apk', (_req, res) => res.redirect(302, APK))

app.get('/', (_req, res) => res.json({ service: 'shine-dl', download: '/shine_latest.apk' }))

app.listen(process.env.PORT || 3000, () => console.log('shine-dl up'))
