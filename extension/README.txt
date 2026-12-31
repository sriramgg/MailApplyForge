MAILAPPLYFORGE — VERSION 7.0.0
Professional job application studio | Edge / Chrome desktop

INSTALL
1. Extract the ZIP to a permanent folder.
2. Open edge://extensions/ (Edge) or chrome://extensions/ (Chrome).
3. Enable Developer mode, click Load unpacked, and select the folder with manifest.json.
4. Pin MailApplyForge and click its icon. The studio opens in a full browser tab.
5. Disable the old extension if you no longer need it. To preserve future V7 vault and
   library data, update the same unpacked folder and click Reload in Extensions.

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
5. Generate the token and paste it directly into the studio's token field.
   Never send it in email, chat, screenshots or repository files.
6. Create a master password (at least 12 characters), confirm it, then click Save
   encrypted connection. Use a unique strong password and keep it safe.
7. The token is encrypted on disk using AES-256-GCM with a randomized IV and
   a PBKDF2-SHA256 key (600,000 iterations, random salt). The unlocked token
   lives in trusted extension session memory until browser exit, extension
   reload or Lock. Unlock using your master password next session; no token
   copy/paste needed. Browser or extension restarts clear the session.
8. To replace an expired token or reset a forgotten password, remove the saved
   connection and save a new token. This does not delete published resumes.
   Removing an entry locally does not revoke access to a public PDF.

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

RESUME LIBRARY
- Verified publications are indexed locally with their original file name and hash.
- Choose a saved entry and click Verify & use saved PDF. The app checks the
  public exact bytes and selects the PDF for the email/EML. No token or upload.
- If a PDF was previously published in V6, select the original PDF and click
  Find selected PDF on GitHub. This also works without a token and adds the
  verified entry to the library. A mismatch never replaces your current links.
- Use the same browser profile and extension installation to retain the library.
  It is not synced or backed up. Each new PDF still requires approval to publish.

IMPORTANT PRIVACY
This public repository is not private cloud storage. Anyone can access a PDF you
approve for publication. Public Git history may retain older files even after
deletion. Upload only a resume you want to share publicly, without sensitive
information. Selecting a file alone never uploads it. When saved, your token is encrypted locally; when unlocked it is held in
extension session memory. Lock when finished on a shared computer. No analytics or external AI API.
No token is included in generated emails or repository files. Permissions are
requested on demand and released after use.

LIMITATIONS
Existing portfolio-hosted resumes remain supported; unknown files won't show
old links. Custom verified public URLs are still supported. A GitHub token and
network access are required for publishing new PDFs. Job sites vary, and missing
fields need manual review. The vault and publishing/reuse workflow were tested against simulated
GitHub responses and Web Crypto; actual Edge/Chrome live publishing requires your
own token and approval. This is not an independently audited security product.
