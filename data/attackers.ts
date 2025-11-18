export interface Artifact {
  title: string;
  description: string;
  imagePath: string;
  imageAlt: string;
  imagePrompt: string;
}

export interface TimelineStep {
  phase: string;
  description: string;
}

export interface SimulationConfig {
  type: string;
  description: string;
}

export interface AttackerProfile {
  id: string;
  displayName: string;
  oneLineCue: string;
  motive: string;
  tactics: string;
  targets: string;
  impact: string;
  artifacts: Artifact[];
  simulationConfig: SimulationConfig;
  timeline: TimelineStep[];
  defenderCountermeasures: string[];
  narration: string;
  declaration: string;
}

export const attackers: AttackerProfile[] = [
  {
    id: "hacktivist",
    displayName: "Hacktivist",
    oneLineCue: "Politically motivated digital protesters seeking public attention and policy change",
    motive: "Political expression, public attention, transparency advocacy, social reform",
    tactics: "Website defacement, DDoS attacks, data leaks, banner takeovers, social media campaigns",
    targets: "Government portals, corporate websites, public-facing services, media platforms",
    impact: "Temporary service disruption, embarrassment, public debate elevation, policy scrutiny",
    artifacts: [
      {
        title: "Protest Manifesto Banner",
        description: "A stylized digital banner displaying the group's demands and political message",
        imagePath: "/public/artifacts/hacktivist_manifesto.png",
        imageAlt: "Stylized protest manifesto banner in minimal flat illustration style",
        imagePrompt: "Minimal flat illustration of a protest manifesto banner with bold typography and subtle cyber-aesthetic, digital activism theme"
      },
      {
        title: "Leaked Communication Email",
        description: "Mock email communication showing coordination between activist members",
        imagePath: "/public/artifacts/hacktivist_email.png",
        imageAlt: "Stylized email interface showing protest coordination with dummy addresses",
        imagePrompt: "Clean email interface mockup with protest coordination message, anonymous sender names, minimalist design"
      },
      {
        title: "DDoS Traffic Spike Infographic",
        description: "Visual representation of orchestrated traffic surge during the protest action",
        imagePath: "/public/artifacts/hacktivist_traffic.png",
        imageAlt: "Traffic spike graph showing DDoS pattern in infographic style",
        imagePrompt: "Infographic showing traffic spike graph with dramatic increase, clean data visualization style, cyber protest theme"
      }
    ],
    simulationConfig: {
      type: "banner-takeover",
      description: "Watch as a simulated banner slowly replaces official content with protest messaging"
    },
    timeline: [
      {
        phase: "Recon",
        description: "Passive reconnaissance cataloging publicly available endpoints, administrator names, and content management system details"
      },
      {
        phase: "Delivery / Initial Access",
        description: "Non-destructive message payload delivered to public-facing content portal, replacing front-page banner with manifesto"
      },
      {
        phase: "Actions & Impact",
        description: "High-profile banner takeover causing short outage during rollback and elevated public debate about the policy"
      }
    ],
    defenderCountermeasures: [
      "Implement content security policies (CSP) to restrict unauthorized content modifications",
      "Deploy multi-layered monitoring for anomalous content changes and traffic patterns",
      "Maintain clear incident response runbook for rapid rollback procedures",
      "Regular security audits of public-facing CMS and portal configurations",
      "Educate staff on social engineering and credential protection"
    ],
    narration: "The group called Aurora Collective targeted the city council's public records portal to protest a policy they saw as unjust. Their motive was political expression and public attention, framed as a campaign for transparency and reform. Over several weeks they performed passive reconnaissance and cataloged publicly available endpoints and administrators, then delivered a non-destructive message payload to a public-facing content portal to replace a front-page banner with their manifesto. Their actions were designed to embarrass and to draw attention, not to permanently damage data. The visible impact was a high-profile banner takeover, a short outage during rollback, and an elevated public debate. The artifacts on this page are mockups: a protest manifesto banner, a stylized leak email with dummy addresses, and a DDoS-style traffic-spike infographic. The timeline below walks through Recon, Delivery and Impact. The defender box recommends practical controls such as content security policies, multi-layered monitoring and a clear incident response runbook. This narrative and the artifacts are fictional for educational demonstration.",
    declaration: "Our attacker type is: Hacktivist"
  },
  {
    id: "cybercriminal",
    displayName: "Cybercriminal",
    oneLineCue: "Financially motivated attackers seeking monetary gain through digital theft and extortion",
    motive: "Financial gain, cryptocurrency theft, ransomware payments, identity fraud",
    tactics: "Ransomware deployment, credential theft, payment card skimming, business email compromise",
    targets: "Financial institutions, e-commerce platforms, healthcare providers, small businesses",
    impact: "Data encryption, financial losses, identity theft, operational shutdown, reputation damage",
    artifacts: [
      {
        title: "Ransomware Payment Demand",
        description: "Mock ransom note with cryptocurrency wallet address and countdown timer",
        imagePath: "/public/artifacts/cybercriminal_ransom.png",
        imageAlt: "Ransomware payment demand screen with countdown timer and Bitcoin address",
        imagePrompt: "Dark themed ransomware payment screen with countdown timer, Bitcoin wallet address, threatening but fictional text, digital crime aesthetic"
      },
      {
        title: "Stolen Credit Card Database",
        description: "Fictional database export showing structure of harvested payment card data",
        imagePath: "/public/artifacts/cybercriminal_cards.png",
        imageAlt: "Database table mockup showing columns for stolen credit card information",
        imagePrompt: "Spreadsheet or database interface showing credit card data columns with dummy numbers, dark web marketplace aesthetic"
      },
      {
        title: "Phishing Landing Page",
        description: "Replica login page designed to harvest user credentials",
        imagePath: "/public/artifacts/cybercriminal_phish.png",
        imageAlt: "Fake login page mimicking a legitimate banking website",
        imagePrompt: "Realistic but fictional bank login page with subtle warning signs, credential harvesting theme, professional yet deceptive design"
      }
    ],
    simulationConfig: {
      type: "ransomware-encryption",
      description: "Simulated file encryption progress bar with harmless visual effects only"
    },
    timeline: [
      {
        phase: "Recon",
        description: "Scanning for vulnerable remote access services and collecting employee email addresses for targeted phishing"
      },
      {
        phase: "Initial Access",
        description: "Phishing email with malicious attachment delivers initial payload, establishing command and control connection"
      },
      {
        phase: "Actions & Impact",
        description: "Ransomware encrypts files across network shares, ransom note displayed, business operations halted pending payment decision"
      }
    ],
    defenderCountermeasures: [
      "Implement multi-factor authentication across all remote access points",
      "Regular offline backups with tested restoration procedures",
      "Email filtering and anti-phishing training for all employees",
      "Network segmentation to limit lateral movement",
      "Endpoint detection and response (EDR) tools with behavioral analysis"
    ],
    narration: "The fictional group Shadow Ledger targeted a regional healthcare provider seeking ransom payments in cryptocurrency. Their motive was purely financial: encrypt critical systems and demand payment for decryption keys. They conducted reconnaissance through public database scans and employee email harvesting, then gained initial access via a targeted phishing campaign with a malicious invoice attachment. Once inside, they deployed ransomware that encrypted patient records and operational databases. The impact included a multi-day operational shutdown, delayed patient care, and significant financial losses from both the ransom payment and recovery costs. The artifacts shown are mockups of the ransom demand screen, a stolen database export, and the phishing page used in the attack. This scenario demonstrates the importance of layered defenses and offline backup strategies.",
    declaration: "Our attacker type is: Cybercriminal"
  },
  {
    id: "insider-threat",
    displayName: "Insider Threat",
    oneLineCue: "Trusted employees or contractors who abuse legitimate access for malicious purposes",
    motive: "Revenge, financial gain, espionage, ideological disagreement, personal grievance",
    tactics: "Data exfiltration, privilege abuse, sabotage, intellectual property theft, access credential sharing",
    targets: "Corporate databases, source code repositories, customer records, trade secrets, HR systems",
    impact: "Data breach, competitive disadvantage, sabotaged operations, legal liability, trust erosion",
    artifacts: [
      {
        title: "Unauthorized Database Query Log",
        description: "Audit trail showing excessive and suspicious data access patterns",
        imagePath: "/public/artifacts/insider_querylogs.png",
        imageAlt: "Database audit log showing repeated unauthorized queries to sensitive tables",
        imagePrompt: "Terminal or log viewer showing database queries with timestamps, user IDs, suspicious access patterns highlighted"
      },
      {
        title: "USB Drive File Transfer",
        description: "Security camera still or file transfer log showing data moved to removable media",
        imagePath: "/public/artifacts/insider_usb.png",
        imageAlt: "File explorer window showing documents being copied to external USB drive",
        imagePrompt: "File explorer interface showing large file transfers to USB drive, metadata visible, corporate theft theme"
      },
      {
        title: "Email to Competitor",
        description: "Intercepted communication containing proprietary information sent to external party",
        imagePath: "/public/artifacts/insider_email.png",
        imageAlt: "Email client showing sensitive document attachment being sent to competitor",
        imagePrompt: "Email composition window with attachment of confidential files, external recipient address, corporate espionage aesthetic"
      }
    ],
    simulationConfig: {
      type: "data-exfiltration",
      description: "Animated visualization of files being copied to external storage with access logs updating"
    },
    timeline: [
      {
        phase: "Recon",
        description: "Disgruntled employee identifies valuable intellectual property and maps accessible repositories using legitimate credentials"
      },
      {
        phase: "Initial Access",
        description: "Using existing privileged access, employee begins systematic queries and downloads outside normal job responsibilities"
      },
      {
        phase: "Actions & Impact",
        description: "Mass exfiltration to personal USB drive before resignation, proprietary designs leaked to competitor, legal action initiated"
      }
    ],
    defenderCountermeasures: [
      "Implement data loss prevention (DLP) systems monitoring file transfers and email",
      "Regular access reviews ensuring principle of least privilege",
      "User and entity behavior analytics (UEBA) to detect anomalous access patterns",
      "Disable or monitor USB ports and removable media usage",
      "Robust offboarding procedures removing access immediately upon termination"
    ],
    narration: "Marcus Chen, a senior engineer at a fictional tech startup called Innovate Labs, became disgruntled after being passed over for promotion. His motive shifted from professional contribution to revenge and financial opportunity. Over three weeks, he used his legitimate database access to query customer lists, proprietary algorithms, and product roadmaps far beyond his normal responsibilities. He then exfiltrated gigabytes of intellectual property to a personal USB drive during late-night sessions. Days before his planned resignation, he sent key design documents to a competitor in exchange for a signing bonus. The company discovered the breach through anomalous query logs and initiated legal proceedings. The artifacts demonstrate audit trails, file transfers, and communications. This case highlights the challenge of defending against trusted insiders and the importance of behavioral monitoring.",
    declaration: "Our attacker type is: Insider Threat"
  },
  {
    id: "cyber-terrorist",
    displayName: "Cyber Terrorist",
    oneLineCue: "Ideologically driven groups seeking to cause fear, disruption, and physical harm through cyber attacks",
    motive: "Political ideology, religious extremism, creating fear and chaos, symbolic destruction",
    tactics: "Critical infrastructure targeting, destructive malware, SCADA attacks, propaganda campaigns, doxxing",
    targets: "Power grids, water treatment facilities, transportation systems, emergency services, government networks",
    impact: "Public safety risk, infrastructure damage, mass panic, economic disruption, loss of life potential",
    artifacts: [
      {
        title: "SCADA System Breach Alert",
        description: "Industrial control system dashboard showing unauthorized access and parameter changes",
        imagePath: "/public/artifacts/cyberterrorist_scada.png",
        imageAlt: "SCADA control panel with red warning indicators showing unauthorized modifications",
        imagePrompt: "Industrial control system interface with red alert indicators, pressure gauges, temperature controls, critical infrastructure theme"
      },
      {
        title: "Propaganda Video Thumbnail",
        description: "Screenshot of extremist recruitment and threat video posted online",
        imagePath: "/public/artifacts/cyberterrorist_propaganda.png",
        imageAlt: "Video thumbnail showing masked figure with threatening text overlay",
        imagePrompt: "Dark themed video thumbnail with masked silhouette, threatening but non-specific text, extremist aesthetic without real symbols"
      },
      {
        title: "Destructive Malware Code Sample",
        description: "Harmless pseudocode representing malware designed to corrupt critical system files",
        imagePath: "/public/artifacts/cyberterrorist_malware.png",
        imageAlt: "Code editor showing destructive malware logic with file deletion loops",
        imagePrompt: "Code editor interface showing pseudocode with destructive operations, dark theme, malicious logic visible but fictional"
      }
    ],
    simulationConfig: {
      type: "infrastructure-disruption",
      description: "Simulated power grid fluctuation animation showing cascading failures (harmless visual only)"
    },
    timeline: [
      {
        phase: "Recon",
        description: "Extended surveillance of critical infrastructure networks, identifying SCADA systems accessible via compromised vendor connections"
      },
      {
        phase: "Initial Access",
        description: "Exploit of unpatched remote access service on industrial control network, establishing persistent backdoor"
      },
      {
        phase: "Actions & Impact",
        description: "Manipulation of industrial control parameters causing temporary shutdown, public panic, and emergency response mobilization"
      }
    ],
    defenderCountermeasures: [
      "Air-gapped or heavily segmented critical infrastructure networks",
      "Continuous monitoring and anomaly detection on industrial control systems",
      "Regular patching and vulnerability management for SCADA/ICS environments",
      "Physical security controls and insider threat programs",
      "Coordinated incident response plans with law enforcement and emergency services"
    ],
    narration: "A fictional extremist group called Digital Caliphate targeted a regional water treatment facility to create fear and demonstrate their capabilities. Their motive was ideological: to disrupt Western infrastructure and spread their radical message. After months of reconnaissance through compromised supplier networks, they gained access to the facility's industrial control systems. They manipulated chemical dosing parameters and attempted to disable safety shutoffs, triggering automated emergency procedures. While physical safeguards prevented actual harm, the incident caused a temporary shutdown, water supply disruption for thousands of residents, and significant public fear. The artifacts show SCADA breach alerts, propaganda materials, and malware code samples. This fictional scenario emphasizes the critical importance of protecting industrial control systems from both cyber and physical threats.",
    declaration: "Our attacker type is: Cyber Terrorist"
  },
  {
    id: "script-kiddie",
    displayName: "Script Kiddie",
    oneLineCue: "Unskilled attackers using existing tools and exploits for recognition and thrill-seeking",
    motive: "Curiosity, recognition among peers, boredom, desire to appear skilled, vandalism",
    tactics: "Pre-built exploit kits, automated scanning tools, default password attacks, simple defacements, DDoS via botnets",
    targets: "Poorly secured websites, home routers, gaming servers, small business networks, educational institutions",
    impact: "Minor website defacement, temporary service disruption, data exposure, reputation damage, learning opportunity",
    artifacts: [
      {
        title: "Default Admin Panel Login",
        description: "Screenshot showing successful login using commonly known default credentials",
        imagePath: "/public/artifacts/scriptkiddie_admin.png",
        imageAlt: "Admin login panel with default username and password visible",
        imagePrompt: "Simple admin login interface showing 'admin/admin' credentials, success message, unsecured system theme"
      },
      {
        title: "Automated Scan Results",
        description: "Output from freely available vulnerability scanning tool showing discovered weaknesses",
        imagePath: "/public/artifacts/scriptkiddie_scan.png",
        imageAlt: "Terminal window showing nmap or similar scan results with open ports",
        imagePrompt: "Terminal interface with network scan results, open ports listed, vulnerability scanner output, beginner hacker aesthetic"
      },
      {
        title: "Website Defacement Screenshot",
        description: "Before/after comparison of simple homepage vandalism with hacker alias",
        imagePath: "/public/artifacts/scriptkiddie_defaced.png",
        imageAlt: "Defaced website showing replaced content with hacker signature",
        imagePrompt: "Split screen showing normal website and vandalized version with 'Hacked by XYZ' message, juvenile defacement style"
      }
    ],
    simulationConfig: {
      type: "port-scanning",
      description: "Animated port scan simulation showing discovery of open services with harmless visual feedback"
    },
    timeline: [
      {
        phase: "Recon",
        description: "Running freely available automated scanning tools against range of IP addresses to find targets with known vulnerabilities"
      },
      {
        phase: "Initial Access",
        description: "Using pre-built exploit downloaded from hacker forum to compromise outdated content management system with default credentials"
      },
      {
        phase: "Actions & Impact",
        description: "Simple website defacement with hacker alias, bragging on social media, site restored within hours, attacker traced via logs"
      }
    ],
    defenderCountermeasures: [
      "Change all default passwords and disable unnecessary services",
      "Regular patching and updates for all internet-facing systems",
      "Web application firewall (WAF) to block common exploit attempts",
      "Rate limiting and IP blocking for repeated failed authentication",
      "Security awareness training to recognize even basic attack patterns"
    ],
    narration: "A teenager using the alias CodeMasterX discovered a small business website running an outdated WordPress installation with default admin credentials. Their motive was simple: curiosity, peer recognition, and the thrill of breaking into a system. Using a freely downloaded exploit toolkit, they ran automated scans across IP ranges until they found the vulnerable target. Access was trivial—the admin password was still set to 'admin'. They replaced the homepage with a simple 'Hacked by CodeMasterX' message and posted screenshots to underground forums. The business owner discovered the defacement the next morning, restored from backup, and contacted authorities. Server logs provided clear evidence leading to the attacker's identification. The artifacts show the default admin panel, scan results, and the defaced page. This scenario demonstrates that even unsophisticated attacks succeed against unpatched systems with poor password hygiene.",
    declaration: "Our attacker type is: Script Kiddie"
  },
  {
    id: "nation-state",
    displayName: "Nation-State Actor",
    oneLineCue: "Government-sponsored highly sophisticated attackers conducting espionage and strategic operations",
    motive: "Political intelligence, military advantage, economic espionage, strategic disruption, long-term access",
    tactics: "Advanced persistent threats (APT), zero-day exploits, supply chain attacks, spear phishing, living-off-the-land techniques",
    targets: "Government agencies, defense contractors, critical infrastructure, telecommunications, research institutions",
    impact: "Long-term espionage, intellectual property theft, strategic intelligence loss, potential sabotage capabilities",
    artifacts: [
      {
        title: "Zero-Day Exploit Chain",
        description: "Technical diagram of multi-stage vulnerability exploitation sequence",
        imagePath: "/public/artifacts/nationstate_zeroday.png",
        imageAlt: "Technical flowchart showing multi-stage exploit chain with privilege escalation",
        imagePrompt: "Professional security diagram showing exploit chain steps, vulnerability names, privilege escalation flow, APT sophistication"
      },
      {
        title: "Covert Communication Protocol",
        description: "Network traffic pattern showing disguised command and control communications",
        imagePath: "/public/artifacts/nationstate_c2.png",
        imageAlt: "Network traffic visualization showing encrypted C2 communications hidden in legitimate protocols",
        imagePrompt: "Network packet analysis interface showing encrypted traffic patterns, steganography indicators, covert channel visualization"
      },
      {
        title: "Stolen Defense Blueprints",
        description: "Mockup of classified technical schematics exfiltrated over months",
        imagePath: "/public/artifacts/nationstate_blueprints.png",
        imageAlt: "Technical blueprint or schematic with 'CLASSIFIED' watermark showing stolen intellectual property",
        imagePrompt: "Technical engineering blueprint with classification markings, redacted sections, defense contractor aesthetic, stolen IP theme"
      }
    ],
    simulationConfig: {
      type: "apt-timeline",
      description: "Animated timeline showing months-long persistent access with periodic data exfiltration events"
    },
    timeline: [
      {
        phase: "Recon",
        description: "Multi-year intelligence gathering on target organization, personnel profiling, and supply chain analysis to identify optimal entry vectors"
      },
      {
        phase: "Initial Access",
        description: "Spear-phishing campaign using zero-day browser exploit against high-value targets, establishing multiple redundant backdoors"
      },
      {
        phase: "Actions & Impact",
        description: "Eighteen-month persistent presence exfiltrating classified research data, maintaining stealth through living-off-the-land techniques until discovered"
      }
    ],
    defenderCountermeasures: [
      "Threat intelligence sharing with government agencies and industry partners",
      "Hunt teams actively searching for indicators of advanced persistent threats",
      "Zero-trust architecture with continuous verification and micro-segmentation",
      "Advanced endpoint detection with behavioral analysis and memory scanning",
      "Classified data access controls with strict need-to-know enforcement"
    ],
    narration: "A sophisticated group believed to be sponsored by the fictional nation of Redacted State targeted a defense research institution working on next-generation communication systems. Their motive was strategic: steal cutting-edge technology to accelerate their own military capabilities. The operation began two years before detection, with careful profiling of researchers and their networks. Initial access came through a spear-phishing email containing a zero-day browser exploit targeting a senior scientist. Once inside, they established persistent access using multiple custom backdoors and living-off-the-land techniques to avoid detection. Over eighteen months, they exfiltrated terabytes of classified research data, design blueprints, and test results. Discovery came only when a routine threat hunt identified anomalous encrypted traffic. The artifacts demonstrate the exploit chain, covert communications, and stolen blueprints. This scenario illustrates the sophistication and patience of nation-state actors.",
    declaration: "Our attacker type is: Nation-State Actor"
  }
];

export function getAttackerById(id: string): AttackerProfile | undefined {
  return attackers.find(attacker => attacker.id === id);
}
