# Portray The Attacker

An educational Next.js application exploring threat actor profiles, tactics, and defenses through an interactive book-like interface.

## 📚 Overview

**Portray The Attacker** is a single-page educational demonstration showcasing six different types of cyber threat actors through fictional scenarios. The project uses a clean, book-like interface with accessible animations and interactive simulations to help students understand attacker motivations, tactics, targets, impacts, and corresponding defensive countermeasures.

**⚠️ Educational Purpose Only:** All content is fictional and designed for educational demonstration. No real attacks, tools, or exploitation methods are described.

## 🎯 Features

- **Six Threat Actor Profiles:**
  - Hacktivists
  - Cybercriminals
  - Insider Threats
  - Cyber Terrorists
  - Script Kiddies
  - Nation-State Actors

- **Interactive Components:**
  - Book-like opening animation
  - Table of contents with keyboard navigation
  - Detailed attacker pages with characteristics, artifacts, timelines, and simulations
  - Harmless interactive simulations demonstrating attack patterns
  - Narrative modals with detailed scenarios and declarations

- **Accessibility Features:**
  - Fully keyboard accessible
  - ARIA roles and semantic HTML
  - Clear focus states with enhanced outlines
  - `prefers-reduced-motion` support
  - High contrast mode compatibility
  - Accessible tooltips
  - Screen reader friendly

## 🛠️ Tech Stack

- **Framework:** Next.js 16.0.3 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Package Manager:** npm

## 📁 Project Structure

```
portray_the_attacker/
├── app/
│   ├── globals.css          # Global styles with accessibility enhancements
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main page with book navigation
├── components/
│   ├── AccessibleTooltip.tsx # Tooltip component with focus support
│   ├── ArtifactCard.tsx      # Artifact display with image placeholders
│   ├── AttackerPage.tsx      # Main attacker profile page
│   ├── BookShell.tsx         # Animated book container
│   ├── DefenderBox.tsx       # Countermeasures display
│   ├── SimulationPanel.tsx   # Interactive attack simulations
│   ├── Timeline.tsx          # Attack phase timeline
│   └── TOC.tsx               # Table of contents
├── data/
│   └── attackers.ts          # All attacker profile data
├── public/
│   └── artifacts/            # Placeholder directory for generated images
│       └── README.md         # Image generation instructions
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x or later
- npm (comes with Node.js)

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd portray_the_attacker
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Image Generation Instructions

**IMPORTANT:** This project uses image placeholders. You must generate images using AI tools to complete the visual experience.

### Steps to Generate Images:

1. **Run the application** and navigate to each attacker page
2. **Expand the "🎨 Image Generation Instructions"** section on each artifact card
3. **Use the provided AI prompt** with your preferred AI image generator:
   - DALL-E (OpenAI)
   - Midjourney
   - Stable Diffusion
   - Adobe Firefly
   - Any other AI image generation tool

4. **Save generated images** with the exact filename specified:
   - Example: `/public/artifacts/hacktivist_manifesto.png`

5. **Place images in** `/public/artifacts/` directory

### Required Images (18 total):

#### Hacktivist (3 images)
- `hacktivist_manifesto.png`
- `hacktivist_email.png`
- `hacktivist_traffic.png`

#### Cybercriminal (3 images)
- `cybercriminal_ransom.png`
- `cybercriminal_cards.png`
- `cybercriminal_phish.png`

#### Insider Threat (3 images)
- `insider_querylogs.png`
- `insider_usb.png`
- `insider_email.png`

#### Cyber Terrorist (3 images)
- `cyberterrorist_scada.png`
- `cyberterrorist_propaganda.png`
- `cyberterrorist_malware.png`

#### Script Kiddie (3 images)
- `scriptkiddie_admin.png`
- `scriptkiddie_scan.png`
- `scriptkiddie_defaced.png`

#### Nation-State Actor (3 images)
- `nationstate_zeroday.png`
- `nationstate_c2.png`
- `nationstate_blueprints.png`

**See `/public/artifacts/README.md` for detailed instructions and prompts.**

## ♿ Accessibility Guidelines

This project follows WCAG 2.1 Level AA guidelines:

- **Keyboard Navigation:** All interactive elements are accessible via keyboard (Tab, Enter, Escape)
- **Focus Management:** Clear focus indicators on all interactive elements
- **Semantic HTML:** Proper use of headings, landmarks, and ARIA roles
- **Color Contrast:** Text meets minimum contrast ratios
- **Reduced Motion:** Respects `prefers-reduced-motion` user preference
- **High Contrast:** Compatible with high contrast mode
- **Screen Readers:** Descriptive alt text and ARIA labels

### Testing Accessibility

- **Keyboard only:** Navigate using Tab, Shift+Tab, Enter, Escape
- **Screen reader:** Test with NVDA, JAWS, or VoiceOver
- **Reduce motion:** Enable in OS settings and verify animations are minimized

## 🧪 Interactive Simulations

Each attacker profile includes a harmless interactive simulation:

- **Banner Takeover** (Hacktivist): Visual banner replacement animation
- **Ransomware Encryption** (Cybercriminal): File encryption progress display
- **Data Exfiltration** (Insider Threat): File transfer progress bar
- **Infrastructure Disruption** (Cyber Terrorist): Power grid fluctuation visualization
- **Port Scanning** (Script Kiddie): Terminal-style scan output
- **APT Timeline** (Nation-State Actor): Long-term persistence timeline

**All simulations are purely visual and do not execute any harmful code.**

## 📖 Educational Content

### Example Narration (Hacktivist)

The application includes detailed narrations for each attacker type. Here's the Hacktivist example:

> "The group called Aurora Collective targeted the city council's public records portal to protest a policy they saw as unjust. Their motive was political expression and public attention, framed as a campaign for transparency and reform. Over several weeks they performed passive reconnaissance and cataloged publicly available endpoints and administrators, then delivered a non-destructive message payload to a public-facing content portal to replace a front-page banner with their manifesto. Their actions were designed to embarrass and to draw attention, not to permanently damage data. The visible impact was a high-profile banner takeover, a short outage during rollback, and an elevated public debate. The artifacts on this page are mockups: a protest manifesto banner, a stylized leak email with dummy addresses, and a DDoS-style traffic-spike infographic. The timeline below walks through Recon, Delivery and Impact. The defender box recommends practical controls such as content security policies, multi-layered monitoring and a clear incident response runbook. This narrative and the artifacts are fictional for educational demonstration."

**Declaration:** "Our attacker type is: Hacktivist"

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Key Dependencies

```json
{
  "next": "16.0.3",
  "react": "19.2.0",
  "react-dom": "19.2.0",
  "framer-motion": "^11.x",
  "tailwindcss": "^4",
  "typescript": "^5"
}
```

## 🎓 Learning Outcomes

Students using this project will gain understanding of:

1. **Threat Actor Taxonomy:** Different types of attackers and their characteristics
2. **Attack Lifecycle:** Reconnaissance, Initial Access, Actions on Objectives
3. **Motivations:** Why different actors target different systems
4. **Impact Assessment:** Understanding potential consequences of attacks
5. **Defense in Depth:** Layered countermeasures for different threats
6. **Accessibility in Web Development:** Building inclusive digital experiences

## 🤝 Contributing

This is an educational project. To extend it:

1. Add new attacker profiles in `/data/attackers.ts`
2. Create new simulation types in `SimulationPanel.tsx`
3. Enhance accessibility features in components
4. Add additional defensive countermeasures

## 📝 License

This project is for educational purposes. All content is fictional and should not be used for malicious purposes.

## ⚠️ Disclaimer

**NO REAL ATTACK TECHNIQUES ARE DESCRIBED.** This application:

- Does NOT contain operational exploitation instructions
- Does NOT execute any malicious code
- Does NOT provide real attack tools or methods
- Is intended ONLY for educational demonstration
- Uses entirely fictional scenarios and dummy content

All simulations are harmless visual animations with no actual security impact.

## 📞 Support

For questions about this educational project, refer to:

- `/public/artifacts/README.md` for image generation
- Component code comments for implementation details
- `/data/attackers.ts` for content structure

---

**Built with ❤️ for educational purposes | Next.js + TypeScript + Tailwind CSS + Framer Motion**

