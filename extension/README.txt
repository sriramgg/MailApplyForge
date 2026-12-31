MAILAPPLYFORGE — VERSION 8.1.0
Professional job application studio | Edge / Chrome desktop

INSTALL
1. Extract the ZIP to a permanent folder.
2. Open edge://extensions/ (Edge) or chrome://extensions/ (Chrome).
3. Enable Developer mode, click Load unpacked, and select the folder with manifest.json.
4. Pin MailApplyForge and click its icon. The studio opens in a full browser tab.
5. Disable the old extension if you no longer need it. To preserve existing vault and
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
5. Open GitHub connection settings and paste the generated token into the token field.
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

EMAIL CONTENT EDITOR
The complete greeting, paragraphs and closing are in one auto-expanding editor
inside the branded email preview. Click Edit message in preview from the left
panel, or use Edit message / Preview final email in the preview toolbar.
Full-width editor hides the job details while editing; Show application details
restores the side-by-side layout. The preview editor moves as one text area,
so changes are preserved across modes. Only the email content is editable;
branding, technical section and signature remain generated. Exported emails
never contain editor controls.
When the draft is auto-generated, changes to company, role, recruiter or
resume update it automatically. Once manually edited, your text is preserved.
If job details change, review the warning and edit or Regenerate message.
Regenerating replaces the custom message only after confirmation.
Save message and Load saved message store one reusable message locally in the
same browser profile; review company and recruiter details when loading.
All rich/plain copies, Gmail compose and EML export use the text in the editor.
Technical skills, branding, signature and professional links are preserved.

RESUME
1. Choose or drop a PDF (up to 10 MB) into Resume.
2. Click Publish & use PDF. If the same PDF is in the local library, the
   button instead verifies and reuses it without uploading or using a token.
3. If a new PDF needs publishing, unlock the GitHub connection in Settings.
   Confirm the public-sharing prompt (the filename is shown) and approve
   the requested site access. Nothing is published merely by choosing a file.
4. Wait for the verified link update. GitHub Pages may take time to deploy,
   so a verified GitHub PDF viewer + raw PDF fallback is available.
5. Choose a previously saved resume and click Use saved resume to verify it,
   restore its PDF for EML attachment, and update both links without a token.
6. More resume options includes the exact-hash public lookup for old V6 PDFs,
   custom URLs, link visibility and local entry removal. Local removal does
   not delete public files.
7. Copy your formatted email, or export EML with your selected PDF. If copying
   into Gmail, attach the selected PDF manually as well.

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
fields need manual review. The editor, vault and publishing/reuse workflow were tested in a simulated
browser environment against mock GitHub responses and Web Crypto; actual Edge/Chrome live publishing requires your
own token and approval. This is not an independently audited security product.
