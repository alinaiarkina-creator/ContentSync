# ContentSync — Web Service for SMM Content Preparation and Validation

**ContentSync** is a lightweight web application designed for SMM specialists and marketing teams to prepare, validate, and approve social media content in a single click without connecting client OAuth tokens or passwords.

## Key Features (15-Week MVP)
- **Safe Zones Validator:** Interactive semi-transparent UI overlays for Instagram (Reels/Stories), TikTok, Facebook, and Threads to prevent UI elements from covering key visual content.
- **AI Tone-of-Voice Adaptation:** Automated post copy adaptation and character-limit optimization via LLM API.
- **Zero-Auth Guest Approval:** Generation of temporary, cryptographically secure 256-bit token links (with TTL) allowing clients to review and approve posts in one click without registration.
- **JSON Social Registry:** Hot-reloadable JSON configuration for social network dimensions and safe-zone masks.

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS (client-side media compression)
- **Backend:** Node.js, Express, REST API
- **AI Integration:** LLM API (Tone-of-Voice adapter)
- **Security:** 256-bit temporary guest tokens (Zero OAuth storage)

## Project Constraints & Team
- **Timeline:** 15 weeks
- **Budget:** 178,500 UAH
- **Team Roles:**
  - Project Manager (PM): Yarkina A. S.
  - Full-stack Developer
  - UX/UI Designer
  - QA Engineer
- Media Upload & Crop Module (CS-3): in progress
