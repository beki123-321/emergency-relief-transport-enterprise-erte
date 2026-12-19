# Emergency Relief Transport Enterprise (ERTE)

![Version](https://img.shields.io/badge/version-1.0.0-2563eb?style=flat-square) ![License](https://img.shields.io/badge/license-Proprietary-10b981?style=flat-square) ![Category](https://img.shields.io/badge/category-website-6366f1?style=flat-square) ![Status](https://img.shields.io/badge/status-ready-0ea5e9?style=flat-square)

> Emergency Relief Transport Enterprise (ERTE) Offical Website

[Live Demo](https://erte.gov.et/)

## Technology Stack

- **JavaScript**
- **TypeScript**
- **React**
- **CSS3**
- **Node.js**
- **Next.js**
- **Tailwind CSS**
- **Prisma**

## Installation

```bash
git clone https://github.com/OWNER/emergency-relief-transport-enterprise-erte.git
cd emergency-relief-transport-enterprise-erte
npm install
npm run dev
```

## Usage

1. Configure any required environment variables (copy `.env.example` to `.env` if present).
2. Run the application using the installation steps above.
3. Open the local URL or CLI interface and explore the features.

## Project Structure

```text
.
├── app/
│   ├── (public)/
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── fleet/
│   │   │   └── page.tsx
│   │   ├── news/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   ├── NewsCard.tsx
│   │   │   └── page.tsx
│   │   ├── publications/
│   │   │   └── page.tsx
│   │   ├── services/
│   │   │   └── page.tsx
│   │   ├── tenders/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   ├── app/
│   │   │   │   └── tenders/
│   │   │   │       └── [id]/
│   │   │   │           └── page.tsx
│   │   │   └── page.tsx
│   │   ├── vacancies/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── page2.tsx
│   ├── admin/
│   │   ├── certificates/
│   │   │   └── page.tsx
│   │   ├── hero/
│   │   │   ├── HeroClient.tsx
│   │   │   ├── HeroContentForm.tsx
│   │   │   ├── HeroImagesManager.tsx
│   │   │   └── page.tsx
│   │   ├── messages/
│   │   │   ├── MessageModal.tsx
│   │   │   ├── MessagesClient.tsx
│   │   │   └── page.tsx
│   │   ├── news/
│   │   │   └── page.tsx
│   │   ├── premium-clients/
│   │   │   └── page.tsx
│   │   ├── publications/
│   │   │   └── page.tsx
│   │   ├── tenders/
│   │   │   ├── page.tsx
│   │   │   └── TendersClient.tsx
│   │   ├── users/
│   │   │   └── page.tsx
│   │   ├── vacancies/
│   │   │   ├── page.tsx
│   │   │   └── VacanciesClient.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── api/
│       ├── admin/
│       │   └── analytics/
│       │       └── route.ts
│       ├── auth/
│       │   ├── forgot-password/
│       │   │   └── route.ts
│       │   ├── login/
│       │   │   └── route.ts
│       │   ├── logout/
│       │   │   └── route.ts
│       │   └── reset-password/
│       │       └── route.ts
│       ├── certificates/
│       │   └── route.ts
│       ├── contact-messages/
│       │   └── route.ts
│       └── hero-content/
│           └── route.ts
├── AGENTS.md
├── CLAUDE.md
└── README.md
└── ... (193 more files)
```

## License

This project is licensed under the **Proprietary** License.

---

*Documentation generated and published with [ShipDeck](https://github.com/OWNER/emergency-relief-transport-enterprise-erte).*
