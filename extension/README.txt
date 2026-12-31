MAILAPPLYFORGE — VERSION 6.0.0
Professional job application studio | Edge / Chrome desktop

INSTALL
1. Extract the ZIP to a permanent folder.
2. Open edge://extensions/ (Edge) or chrome://extensions/ (Chrome).
3. Enable Developer mode, click Load unpacked, and select the folder with manifest.json.
4. Pin MailApplyForge and click its icon. The studio opens in a full browser tab.
5. Disable the old extension if you no longer need it.

JOB LINK ANALYSIS
Paste a specific HTTPS job listing and click Analyze link & autofill. Approve only
the site you trust. The extension reads structured job data and visible text, and
releases site permission afterward. Confirm each extracted field: missing data
is not guessed. If a site blocks access, paste the visible job description instead.

RESUME PUBLISHING (ONE-TIME SETUP)
1. Open https://github.com/settings/personal-access-tokens/new
2. Create a fine-grained personal access token with a short expiration.
3. Choose your account as resource owner; select ONLY MailApplyForge as repository.
4. In repository permissions, set Contents to Read and write. Metadata read is
   automatically included. Do not grant unnecessary permissions.
5. Generate the token and paste it directly into the studio's password field.
   Never send it in email, chat, screenshots or repository files.

FOR EACH RESUME
1. Select a PDF (up to 10 MB) from your computer.
2. In Publish selected PDF to GitHub, check the public-sharing consent box.
3. Click Publish PDF & update email. Allow the requested browser host access.
4. Wait for verification. The studio checks that the public file bytes exactly
   match your selected PDF and updates both resume links. Existing identical
   PDFs are reused; a changed PDF gets a new immutable SHA-256 filename.
5. GitHub Pages may take time to deploy. A verified GitHub viewer and raw PDF
   are used as a fallback. The browser may preview the raw PDF rather than
   force a download. Attach the PDF to your email too for recruiter convenience.
6. Review your recipient, role, text, and email preview before sending.
7. Copy formatted email (or Gmail-safe version), or export .eml with attachment.
   The extension never automatically sends email or applies to a job.

IMPORTANT PRIVACY
This public repository is not private cloud storage. Anyone can access a PDF you
approve for publication. Public Git history may retain older files even after
deletion. Upload only a resume you want to share publicly, without sensitive
information. Selecting a file alone never uploads it. Your token remains in
the current studio tab; clear it when finished. No analytics or external AI API.
No token is included in generated emails or repository files. Permissions are
requested on demand and released after use.

LIMITATIONS
Existing portfolio-hosted resumes remain supported; unknown files won't show
old links. Custom verified public URLs are still supported. A GitHub token and
network access are required for publishing new PDFs. Job sites vary, and missing
fields need manual review. The publishing workflow was tested against simulated
GitHub responses; live PDF publishing requires your own token and approval.
