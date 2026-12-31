<p align="center">
  <img src="docs/mailapplyforge-banner.svg" alt="MailApplyForge — Write with confidence. Apply with intent." width="100%">
</p>

<p align="center">
  <img alt="Version 8.1" src="https://img.shields.io/badge/version-8.1.0-38634e?style=flat-square">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-406a58?style=flat-square">
  <img alt="Microsoft Edge and Google Chrome" src="https://img.shields.io/badge/Browser-Edge%20%7C%20Chrome-506779?style=flat-square">
  <img alt="Vanilla JavaScript" src="https://img.shields.io/badge/JavaScript-Vanilla-bb9252?style=flat-square">
</p>

<p align="center"><b>A personal application email studio designed to make every first impression count.</b></p>
<p align="center">
  <a href="#quick-start"><b>Quick start</b></a> &nbsp;·&nbsp;
  <a href="#features"><b>Features</b></a> &nbsp;·&nbsp;
  <a href="#workflow"><b>Workflow</b></a> &nbsp;·&nbsp;
  <a href="#privacy--security"><b>Security</b></a>
</p>

---

## Built for the job search

MailApplyForge turns job details into a professionally branded application email, without losing the personal touch. It combines a customizable email editor, recruiter-detail extraction, verified resume links and a reusable resume library in a single browser extension.

The candidate remains in control: **review, customize, and send the finished email yourself.** No automatic email sending or job submissions.

## Features

| | Capability | What it does |
| :--: | :-- | :-- |
| ✍️ | **Live email editor** | Edit the entire message directly in the branded preview; switch to full-width mode or final preview. |
| 🎨 | **Professional branding** | Customize brand colours, technical icon palettes, signature and professional links. |
| 🔎 | **Job listing analyzer** | Extract visible company, role and recruiter details from supported listings; manual review and corrections are always available. |
| 📎 | **Verified resume publisher** | Publish an approved PDF to GitHub, verify the exact file, and generate public View and Download links. |
| 🗂️ | **Resume Library** | Reuse previously verified resumes without another upload or token entry. |
| 🔐 | **Encrypted connection** | Save a scoped GitHub token in a local encrypted vault; unlock it for the browser session. |
| 📧 | **Flexible email export** | Copy formatted or plain text, open Gmail compose, or export HTML and EML with a selected PDF. |

## Workflow

```mermaid
flowchart LR
    A["Paste job link or enter details"] --> B["Review extracted details"]
    B --> C["Edit message in preview"]
    C --> D["Choose resume"]
    D --> E{"Already hosted?"}
    E -->|Yes| F["Verify and reuse"]
    E -->|No| G["Approve public upload"]
    G --> F
    F --> H["Final preview"]
    H --> I["Copy email or export EML"]
    I --> J["Review and send manually"]
    classDef main fill:#e7f0e6,stroke:#477159,color:#203d2e;
    classDef action fill:#f6edda,stroke:#c29b60,color:#614c2c;
    class A,B,C,D,F,H,I,J main;
    class E,G action;
```

> **New in V8.1:** The single email editor now lives inside the email preview. Expand the editor, enter full-width mode, and return to the final layout without losing your edits. The technical section and signature are preserved.

## Quick start

**1. Get the extension**

[Download repository ZIP](https://github.com/sriramgg/MailApplyForge/archive/refs/heads/main.zip), then extract it.

**2. Load the unpacked extension**

- Edge: open `edge://extensions/`
- Chrome: open `chrome://extensions/`
- Enable Developer mode, choose **Load unpacked**, and select the extracted `extension/` folder containing `manifest.json`.
- Pin MailApplyForge and open it from the browser toolbar.

**3. Create an application**

Enter a job link or paste job details. Review the auto-filled fields, customize the message, and select a resume. Copy the formatted email into your mail client or export the EML file. When copying into Gmail, attach the selected PDF manually.

> To preserve an existing vault and resume library when updating, replace the files in the same unpacked extension folder and click Reload.

### Enable resume publishing (optional)

This project is personally configured for **sriramgg/MailApplyForge**. Other forks must adapt the configured repository and candidate profile before using publishing.

For the repository owner:

1. [Create a fine-grained GitHub token](https://github.com/settings/personal-access-tokens/new) with a short expiry, limited to **MailApplyForge** and **Contents: Read and write**.
2. Open **GitHub connection settings** in the studio.
3. Paste the token locally, create a master password, and save the encrypted connection.
4. Select a new PDF, choose **Publish & use PDF**, and confirm public sharing. For an existing resume, use the saved library instead.

## Architecture

| Layer | Technology / responsibility |
| :-- | :-- |
| Browser extension | Manifest V3, HTML, CSS, vanilla JavaScript |
| User interface | Full-tab application studio, live inline editing, email template rendering |
| Job extraction | User-approved site access, structured job data and visible listing text |
| Local connection | Web Crypto API · AES-256-GCM · PBKDF2-SHA256 (600,000 iterations) |
| Resume hosting | GitHub Contents API, GitHub Pages and verified raw PDF fallback |
| Resume identity | SHA-256 content hashing; separate paths for different PDFs |

```text
MailApplyForge/
├── extension/
│   ├── manifest.json     # Browser extension configuration
│   ├── studio.html       # Application interface
│   ├── studio.js         # Editor, templates, job analyzer and publishing
│   ├── vault.js          # Encrypted connection and resume library
│   ├── background.js    # Opens the studio
│   └── README.txt       # Detailed setup guide
├── docs/                # Project visuals
├── resumes/             # Approved public PDF files (created when published)
└── README.md
```

## Privacy & security

- **Explicit consent:** selecting a PDF never publishes it automatically.
- **Public hosting:** approved resumes can be viewed by anyone and can remain in Git history after deletion.
- **Scoped credentials:** use a fine-grained token limited to the intended repository. Never commit or share a token.
- **Local vault:** the saved token is encrypted at rest; the unlocked connection is held in browser-session memory until locked or restarted.
- **Content verification:** public PDFs are verified against their expected SHA-256 hash before links are used.
- **Human review:** job-site extraction can be incomplete or inaccurate; review recruiter details, message, and recipient before sending.

## Project status

| Version | Milestone |
| :-- | :-- |
| V8.1 | Direct email preview editor and full-width focus mode |
| V8 | Single message editor, simpler publishing and local template save/load |
| V7 | Encrypted GitHub connection and reusable Resume Library |
| V6 | Explicit consent-based PDF publishing with immutable content-hashed URLs |

The core workflows have been tested with simulated API responses and browser state; the project author has confirmed the V8.1 editor works in their browser. Live publishing depends on the configured GitHub token, network, and repository settings. No automatic job applications or emails are sent.

---

<p align="center"><b>Designed and developed by Sriram G G</b><br>
Cloud Engineering · DevOps · AI-Powered Automation</p>
<p align="center">
  <a href="https://sriramgg.github.io/Sriram-Portfolio/">Portfolio</a> &nbsp;·&nbsp;
  <a href="https://github.com/sriramgg">GitHub</a> &nbsp;·&nbsp;
  <a href="https://linkedin.com/in/sriiram">LinkedIn</a>
</p>
