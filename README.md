# MailApplyForge

Personal job application studio for Microsoft Edge and Google Chrome.

- Analyze job listings and review extracted company, role and recruiter details.
- Compose a centered, professionally branded email with custom colors and skill icons.
- Publish a selected resume only after explicit consent, using a repository-scoped token.
- Verify the public PDF bytes and preserve existing resume URLs with SHA-256 filenames.
- Export formatted email or EML; no automatic sending.

Install the unpacked browser extension from the `extension/` directory. Open its README.txt for instructions, permissions and limitations.

## V8.1: direct preview editing

The one message editor is now inside the branded email preview, expands to fit
the text, and supports a full-width mode. Toggle to the final email preview
without losing edits. Exported HTML/EML and clipboard output contain only the
message, never editing controls.

## V8: one editor and simpler resume flow

Edit the full email message in one field with live preview and local message
save/load. Manual edits are preserved when job details change, with a review
warning and explicit regeneration option. A simplified resume section handles
new publication or verified reuse; GitHub connection controls are collapsed
into Settings. New PDFs still require explicit public-sharing consent.

## Encrypted connection and Resume Library

Save a scoped token with a master password using PBKDF2-SHA256 and AES-256-GCM.
Unlock once per browser session; lock or remove the saved connection whenever
needed. The library stores public resume names and content hashes locally, and
re-verifies PDFs before selecting them for email. Existing PDF links are not
overwritten. Public verification and reuse do not require a token or another upload.

## Resume hosting

GitHub Pages serves approved public PDFs from `resumes/`. The studio verifies public access and falls back to a verified GitHub file viewer plus raw PDF link while Pages deploys.

**Privacy:** public PDFs are visible to anyone and may remain in Git history. Use a short-lived fine-grained token limited to this repository, with Contents read/write only. Never commit a token. Choosing a file does not publish it automatically.

The publisher was tested using simulated API responses; live publishing requires the user's token and approval.
