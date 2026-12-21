// Estrutura oficial dos 27 objetivos da CompTIA Security+ SY0-801 (V8), conforme o documento "Exam Objectives 2.0".
// Gerado a partir do PDF (títulos de grupos e itens em inglês, como na prova). `p` = página do site que cobre o item.
// Ao criar uma página nova, ligue-a aqui aos itens que ela cobre.
export const DOMINIOS = [
 {
  "n": 1,
  "nome": "Conceitos Gerais de Segurança",
  "ingles": "General Security Concepts",
  "peso": 16,
  "objetivos": [
   {
    "cod": "1.1",
    "titulo": "Explicar conceitos e controles de segurança.",
    "ingles": "Explain security concepts and controls.",
    "itens": [
     {
      "t": "Defense in depth",
      "p": "fundamentos/defesa-em-profundidade",
      "f": [
       {
        "t": "Confidentiality, integrity, and availability (CIA)",
        "p": "fundamentos/cia"
       },
       {
        "t": "Authentication, authorization, accounting (AAA)",
        "p": "fundamentos/aaa"
       },
       {
        "t": "Non-repudiation",
        "p": "fundamentos/nao-repudio"
       },
       {
        "t": "Zero Trust principles",
        "p": "fundamentos/zero-trust"
       },
       {
        "t": "Least privilege",
        "p": "fundamentos/menor-privilegio"
       }
      ]
     },
     {
      "t": "Control categories",
      "p": "fundamentos/controles",
      "f": [
       {
        "t": "Technical/logical",
        "p": "fundamentos/controles"
       },
       {
        "t": "Managerial/administrative",
        "p": "fundamentos/controles"
       },
       {
        "t": "Physical/environmental",
        "p": "fundamentos/controles"
       },
       {
        "t": "Operational",
        "p": "fundamentos/controles"
       }
      ]
     },
     {
      "t": "Control types",
      "p": "fundamentos/controles",
      "f": [
       {
        "t": "Preventive",
        "p": "fundamentos/controles"
       },
       {
        "t": "Deterring",
        "p": "fundamentos/controles"
       },
       {
        "t": "Corrective",
        "p": "fundamentos/controles"
       },
       {
        "t": "Detective",
        "p": "fundamentos/controles"
       },
       {
        "t": "Compensating",
        "p": "fundamentos/controles"
       },
       {
        "t": "Directive",
        "p": "fundamentos/controles"
       }
      ]
     }
    ]
   },
   {
    "cod": "1.2",
    "titulo": "Dado um cenário, demonstrar o impacto dos processos de gerenciamento de mudanças na segurança.",
    "ingles": "Given a scenario, demonstrate the impact of change management processes on security.",
    "itens": [
     {
      "t": "Business processes impacting security operations",
      "p": "fundamentos/mudancas-visao-geral",
      "f": [
       {
        "t": "Change advisory board (CAB)",
        "p": "fundamentos/mudancas-visao-geral",
        "f": [
         {
          "t": "Approval process",
          "p": "fundamentos/mudancas-visao-geral"
         }
        ]
       },
       {
        "t": "Ownership",
        "p": "fundamentos/mudancas-visao-geral"
       },
       {
        "t": "Stakeholders",
        "p": "fundamentos/mudancas-visao-geral"
       },
       {
        "t": "Impact analysis",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Test results",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Backout planning",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Fail forward",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Maintenance window",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Standard operating procedures (SOPs)",
        "p": "fundamentos/mudancas-processo"
       }
      ]
     },
     {
      "t": "Technical implications",
      "p": "fundamentos/mudancas-implicacoes-tecnicas",
      "f": [
       {
        "t": "Allow lists/deny lists",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Restricted activities",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Downtime",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Service restart",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Application restart",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Legacy applications",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Dependencies",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       }
      ]
     },
     {
      "t": "Documentation",
      "p": "fundamentos/mudancas-documentacao",
      "f": [
       {
        "t": "Updating diagrams",
        "p": "fundamentos/mudancas-documentacao"
       },
       {
        "t": "Updating policies/procedures",
        "p": "fundamentos/mudancas-documentacao"
       }
      ]
     },
     {
      "t": "Version control",
      "p": "fundamentos/mudancas-documentacao"
     }
    ]
   },
   {
    "cod": "1.3",
    "titulo": "Explicar a importância de usar soluções criptográficas adequadas.",
    "ingles": "Explain the importance of using appropriate cryptographic solutions.",
    "itens": [
     {
      "t": "Public key infrastructure (PKI)",
      "p": "fundamentos/cripto-fundamentos",
      "f": [
       {
        "t": "Public key",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Private key",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Key escrow",
        "p": "fundamentos/cripto-gestao-chaves"
       }
      ]
     },
     {
      "t": "Certificates",
      "p": "fundamentos/cripto-pki-certificados",
      "f": [
       {
        "t": "Certificate authorities",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Certificate revocation lists (CRLs)",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Online Certificate Status Protocol (OCSP)",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Self-signed",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Third-party",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Root of trust",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Certificate signing request (CSR) generation",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Wildcard",
        "p": "fundamentos/cripto-pki-certificados"
       }
      ]
     },
     {
      "t": "Encryption",
      "p": "fundamentos/cripto-fundamentos",
      "f": [
       {
        "t": "Protocols",
        "p": "fundamentos/cripto-niveis-transporte"
       },
       {
        "t": "Symmetric",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Asymmetric",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Level",
        "p": "fundamentos/cripto-niveis-transporte",
        "f": [
         {
          "t": "Full disk",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Partition",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "File",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Volume",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Database",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Record",
          "p": "fundamentos/cripto-niveis-transporte"
         }
        ]
       },
       {
        "t": "Transport/communication",
        "p": "fundamentos/cripto-niveis-transporte"
       },
       {
        "t": "Key exchange",
        "p": "fundamentos/cripto-algoritmos-chaves"
       },
       {
        "t": "Algorithms",
        "p": "fundamentos/cripto-algoritmos-chaves"
       },
       {
        "t": "Key length",
        "p": "fundamentos/cripto-algoritmos-chaves"
       }
      ]
     },
     {
      "t": "Digital signatures",
      "p": "fundamentos/cripto-assinatura-digital"
     },
     {
      "t": "Salting",
      "p": "fundamentos/cripto-hash-salting-ofuscacao"
     },
     {
      "t": "Tools",
      "p": "fundamentos/cripto-gestao-chaves"
     },
     {
      "t": "Obfuscation",
      "p": "fundamentos/cripto-hash-salting-ofuscacao"
     },
     {
      "t": "Hashing algorithms",
      "p": "fundamentos/cripto-hash-salting-ofuscacao"
     }
    ]
   }
  ]
 },
 {
  "n": 2,
  "nome": "Ameaças, Vulnerabilidades e Ataques",
  "ingles": "Threats, Vulnerabilities, and Attacks",
  "peso": 24,
  "objetivos": [
   {
    "cod": "2.1",
    "titulo": "Explicar as características de ameaças e vulnerabilidades.",
    "ingles": "Explain characteristics of threats and vulnerabilities.",
    "itens": [
     {
      "t": "Threats",
      "f": [
       {
        "t": "Threat feeds"
       },
       {
        "t": "Likelihood"
       },
       {
        "t": "Impact"
       },
       {
        "t": "Intelligence sources"
       },
       {
        "t": "Life cycle"
       }
      ]
     },
     {
      "t": "Vulnerabilities",
      "f": [
       {
        "t": "Scoring",
        "f": [
         {
          "t": "Common Vulnerability Scoring System (CVSS)"
         }
        ]
       },
       {
        "t": "Prioritization"
       },
       {
        "t": "Vulnerability types"
       },
       {
        "t": "Common Vulnerabilities and Exposures (CVE)"
       }
      ]
     }
    ]
   },
   {
    "cod": "2.2",
    "titulo": "Descrever atores de ameaça comuns e suas motivações.",
    "ingles": "Describe common threat actors and motivations.",
    "itens": [
     {
      "t": "Threat actors",
      "f": [
       {
        "t": "Crime syndicate/organized crime"
       },
       {
        "t": "Terrorist"
       },
       {
        "t": "Unskilled attacker"
       },
       {
        "t": "Hacktivist"
       },
       {
        "t": "Insider"
       },
       {
        "t": "Accidental/unintentional"
       },
       {
        "t": "Competitor"
       },
       {
        "t": "State-sponsored"
       }
      ]
     },
     {
      "t": "Motivations",
      "f": [
       {
        "t": "Financial"
       },
       {
        "t": "Influence"
       },
       {
        "t": "Intellectual property"
       },
       {
        "t": "Notoriety"
       },
       {
        "t": "Espionage"
       },
       {
        "t": "Fear/chaos"
       },
       {
        "t": "Extortion"
       },
       {
        "t": "General curiosity"
       },
       {
        "t": "Revenge"
       },
       {
        "t": "Ideological"
       },
       {
        "t": "Political"
       },
       {
        "t": "Ethical"
       }
      ]
     },
     {
      "t": "Attributes of actors",
      "f": [
       {
        "t": "Internal/external"
       },
       {
        "t": "Resources/funding"
       },
       {
        "t": "Level of sophistication/capability"
       }
      ]
     }
    ]
   },
   {
    "cod": "2.3",
    "titulo": "Descrever vetores e fontes de ameaça.",
    "ingles": "Describe threat vectors and sources.",
    "itens": [
     {
      "t": "Advanced persistent threat (APT)"
     },
     {
      "t": "Message-based",
      "f": [
       {
        "t": "Email"
       },
       {
        "t": "Short Message Service (SMS)"
       },
       {
        "t": "Rich Communication Services (RCS)"
       },
       {
        "t": "Instant messaging"
       },
       {
        "t": "Collaboration tools"
       }
      ]
     },
     {
      "t": "Image-based",
      "f": [
       {
        "t": "Quick response (QR) codes"
       },
       {
        "t": "Embedded content"
       },
       {
        "t": "Completely Automated Public Turing test to tell Computers and Humans Apart(CAPTCHA)"
       }
      ]
     },
     {
      "t": "Attachment-based",
      "f": [
       {
        "t": "Embedded macros"
       },
       {
        "t": "Rich Text Format (RTF) documents"
       },
       {
        "t": "Portable Document Formats (PDFs)"
       }
      ]
     },
     {
      "t": "Browser-based",
      "f": [
       {
        "t": "Extensions"
       },
       {
        "t": "JavaScript"
       },
       {
        "t": "Password managers"
       },
       {
        "t": "Cookies"
       },
       {
        "t": "Session tokens"
       }
      ]
     },
     {
      "t": "Network-based",
      "f": [
       {
        "t": "Infrastructure devices"
       },
       {
        "t": "Virtualized devices"
       },
       {
        "t": "Session keys"
       }
      ]
     },
     {
      "t": "Remote access",
      "f": [
       {
        "t": "Remote desktop"
       },
       {
        "t": "Virtual Network Computing (VNC)"
       },
       {
        "t": "Virtual private network (VPN)"
       }
      ]
     },
     {
      "t": "Endpoint-based",
      "f": [
       {
        "t": "Mobile devices"
       },
       {
        "t": "Workstations"
       },
       {
        "t": "Servers"
       },
       {
        "t": "Tablets"
       },
       {
        "t": "Trusted devices"
       },
       {
        "t": "Built-in tools"
       },
       {
        "t": "Living-off-the-land tools"
       }
      ]
     },
     {
      "t": "Supply chain-based",
      "f": [
       {
        "t": "Third-party providers"
       },
       {
        "t": "Managed service providers"
       },
       {
        "t": "Logistic providers"
       },
       {
        "t": "Software as a service (SaaS) providers"
       }
      ]
     },
     {
      "t": "External media-based",
      "f": [
       {
        "t": "Malicious Universal Serial Bus (USB)"
       }
      ]
     },
     {
      "t": "Human-based",
      "f": [
       {
        "t": "Impersonation"
       },
       {
        "t": "Contractor"
       },
       {
        "t": "Visitor"
       },
       {
        "t": "Biometric"
       },
       {
        "t": "Watering hole"
       }
      ]
     },
     {
      "t": "Internet of Things (IoT)-based",
      "f": [
       {
        "t": "Cameras"
       },
       {
        "t": "Sensors"
       },
       {
        "t": "Printers"
       }
      ]
     },
     {
      "t": "Operational technology (OT)-based"
     },
     {
      "t": "Physical-based",
      "f": [
       {
        "t": "Lock and key"
       },
       {
        "t": "Access vestibule"
       },
       {
        "t": "Access passes"
       }
      ]
     },
     {
      "t": "Signal-based",
      "f": [
       {
        "t": "Bluetooth"
       },
       {
        "t": "Radio frequency (RF)"
       },
       {
        "t": "Near-field communications (NFC)"
       }
      ]
     }
    ]
   },
   {
    "cod": "2.4",
    "titulo": "Explicar tipos de vulnerabilidades e superfícies de ataque.",
    "ingles": "Explain types of vulnerabilities and attack surfaces.",
    "itens": [
     {
      "t": "Unsupported products"
     },
     {
      "t": "Unpatched systems"
     },
     {
      "t": "Obsolete systems"
     },
     {
      "t": "Unmanaged systems"
     },
     {
      "t": "Ports and services"
     },
     {
      "t": "Applications",
      "f": [
       {
        "t": "Race conditions",
        "f": [
         {
          "t": "Time-of-check (TOC)"
         },
         {
          "t": "Time-of-use (TOU)"
         }
        ]
       },
       {
        "t": "Malicious update"
       }
      ]
     },
     {
      "t": "Code",
      "f": [
       {
        "t": "Hardcoded secrets"
       },
       {
        "t": "Unsafe exception handling"
       }
      ]
     },
     {
      "t": "Operating system (OS)-based"
     },
     {
      "t": "Virtualization"
     },
     {
      "t": "Zero-day"
     },
     {
      "t": "Cryptographic vulnerabilities"
     },
     {
      "t": "Unmanaged/stale credentials"
     },
     {
      "t": "Rogue devices"
     },
     {
      "t": "Shadow IT"
     },
     {
      "t": "Wireless and low-powered communications"
     },
     {
      "t": "Large language models (LLMs)"
     },
     {
      "t": "Identity providers"
     },
     {
      "t": "Mobile devices"
     },
     {
      "t": "Misconfiguration"
     },
     {
      "t": "Public repositories"
     },
     {
      "t": "Public object storage"
     }
    ]
   },
   {
    "cod": "2.5",
    "titulo": "Dado um cenário, analisar indicadores de atividade maliciosa.",
    "ingles": "Given a scenario, analyze indicators of malicious activity.",
    "itens": [
     {
      "t": "Malware attacks",
      "f": [
       {
        "t": "Ransomware"
       },
       {
        "t": "Trojan"
       },
       {
        "t": "Worm"
       },
       {
        "t": "Spyware"
       },
       {
        "t": "Adware"
       },
       {
        "t": "Virus"
       },
       {
        "t": "Rootkit"
       },
       {
        "t": "Keylogger"
       },
       {
        "t": "Logic bomb"
       },
       {
        "t": "Fileless malware"
       }
      ]
     },
     {
      "t": "Physical attacks",
      "f": [
       {
        "t": "Tailgating"
       },
       {
        "t": "Shoulder surfing"
       },
       {
        "t": "Skimming"
       },
       {
        "t": "Forced entry"
       }
      ]
     },
     {
      "t": "Network attacks",
      "f": [
       {
        "t": "Distributed denial of service (DDoS)"
       },
       {
        "t": "Protocol downgrade"
       },
       {
        "t": "Rogue"
       },
       {
        "t": "Sniffing"
       },
       {
        "t": "Spoofing"
       },
       {
        "t": "On-path"
       },
       {
        "t": "Domain Name System (DNS) attacks"
       },
       {
        "t": "Cache poisoning"
       }
      ]
     },
     {
      "t": "Social engineering attacks",
      "f": [
       {
        "t": "Smishing"
       },
       {
        "t": "Vishing"
       },
       {
        "t": "Phishing"
       },
       {
        "t": "Whaling"
       },
       {
        "t": "Spear phishing"
       },
       {
        "t": "Quishing"
       },
       {
        "t": "Impersonation"
       },
       {
        "t": "Deepfake"
       }
      ]
     },
     {
      "t": "Indicators of compromise",
      "f": [
       {
        "t": "Hash"
       },
       {
        "t": "Internet Protocol (IP) address"
       },
       {
        "t": "Domain"
       },
       {
        "t": "Malicious processes"
       },
       {
        "t": "File system artifacts"
       },
       {
        "t": "Timestamp"
       },
       {
        "t": "Log manipulation"
       },
       {
        "t": "Excessive resource consumption"
       },
       {
        "t": "Plaintext strings"
       },
       {
        "t": "Account lockout"
       },
       {
        "t": "Impossible travel"
       },
       {
        "t": "Concurrent sessions"
       }
      ]
     },
     {
      "t": "Application attacks",
      "f": [
       {
        "t": "Injection"
       },
       {
        "t": "Buffer overflow"
       },
       {
        "t": "Replay"
       },
       {
        "t": "Privilege escalation"
       },
       {
        "t": "Forgery"
       },
       {
        "t": "Directory traversal"
       }
      ]
     },
     {
      "t": "Credential attacks",
      "f": [
       {
        "t": "Password spraying"
       },
       {
        "t": "Brute force"
       },
       {
        "t": "User enumeration"
       },
       {
        "t": "Replay"
       },
       {
        "t": "Multifactor authentication (MFA) bypass"
       }
      ]
     }
    ]
   },
   {
    "cod": "2.6",
    "titulo": "Resumir ameaças e vulnerabilidades associadas ao uso de inteligência artificial (IA).",
    "ingles": "Summarize threats and vulnerabilities associated with artificial intelligence (AI) usage.",
    "itens": [
     {
      "t": "Model manipulation"
     },
     {
      "t": "Poisoning"
     },
     {
      "t": "Prompt injection"
     },
     {
      "t": "Data loss"
     },
     {
      "t": "Bias"
     },
     {
      "t": "Explainability"
     },
     {
      "t": "Hallucinations"
     },
     {
      "t": "Jailbreaking"
     },
     {
      "t": "Evasion"
     },
     {
      "t": "Privacy"
     },
     {
      "t": "Ethical considerations"
     },
     {
      "t": "Session hijacking"
     },
     {
      "t": "Code execution"
     }
    ]
   }
  ]
 },
 {
  "n": 3,
  "nome": "Arquitetura de Segurança",
  "ingles": "Security Architecture",
  "peso": 19,
  "objetivos": [
   {
    "cod": "3.1",
    "titulo": "Comparar e contrastar as implicações de segurança de diferentes modelos de arquitetura.",
    "ingles": "Compare and contrast security implications of different architecture models.",
    "itens": [
     {
      "t": "Architecture and infrastructure concepts",
      "f": [
       {
        "t": "Cloud",
        "f": [
         {
          "t": "Serverless"
         },
         {
          "t": "Multicloud"
         },
         {
          "t": "Deployment models",
          "f": [
           {
            "t": "Hybrid"
           },
           {
            "t": "Private"
           },
           {
            "t": "Public"
           },
           {
            "t": "Community"
           }
          ]
         },
         {
          "t": "Infrastructure as Code (IaC)"
         }
        ]
       },
       {
        "t": "OT"
       },
       {
        "t": "On-premises infrastructure"
       },
       {
        "t": "Air-gapped network"
       },
       {
        "t": "Microservices"
       },
       {
        "t": "Logical segmentation"
       },
       {
        "t": "Physical segmentation"
       }
      ]
     },
     {
      "t": "Technical considerations",
      "f": [
       {
        "t": "Availability"
       },
       {
        "t": "Resilience"
       },
       {
        "t": "Proprietary vs. open source"
       },
       {
        "t": "Usability"
       },
       {
        "t": "Responsibility"
       },
       {
        "t": "Compute"
       },
       {
        "t": "Power requirements"
       },
       {
        "t": "Ease of recovery"
       }
      ]
     },
     {
      "t": "Business considerations",
      "f": [
       {
        "t": "Data sovereignty"
       },
       {
        "t": "Data classification"
       },
       {
        "t": "Cost"
       },
       {
        "t": "Ownership"
       },
       {
        "t": "Environmental requirements"
       },
       {
        "t": "Scalability"
       },
       {
        "t": "Risk"
       }
      ]
     }
    ]
   },
   {
    "cod": "3.2",
    "titulo": "Dado um cenário, gerenciar a arquitetura de segurança para proteger melhor a infraestrutura.",
    "ingles": "Given a scenario, manage the security architecture to best protect the infrastructure.",
    "itens": [
     {
      "t": "Infrastructure considerations",
      "f": [
       {
        "t": "Device placement"
       },
       {
        "t": "Security zones"
       },
       {
        "t": "Attack surface"
       },
       {
        "t": "Diversity"
       }
      ]
     },
     {
      "t": "Zero Trust architecture",
      "f": [
       {
        "t": "User authentication"
       },
       {
        "t": "Device management",
        "f": [
         {
          "t": "Health"
         },
         {
          "t": "Inventory"
         }
        ]
       },
       {
        "t": "Application access control"
       }
      ]
     },
     {
      "t": "Secure communication/access",
      "f": [
       {
        "t": "Virtual private network (VPN)"
       },
       {
        "t": "Remote access"
       },
       {
        "t": "Tunneling"
       },
       {
        "t": "User management"
       },
       {
        "t": "User access",
        "f": [
         {
          "t": "Least privilege"
         }
        ]
       },
       {
        "t": "End-to-end encrypted messaging"
       },
       {
        "t": "Out-of-band management"
       },
       {
        "t": "File transfer"
       },
       {
        "t": "Security Service Edge (SSE)"
       }
      ]
     },
     {
      "t": "Identity management",
      "f": [
       {
        "t": "Group Managed Service Accounts (gMSAs)"
       },
       {
        "t": "Least privilege access accounts"
       },
       {
        "t": "Privilege creep"
       }
      ]
     },
     {
      "t": "Failure modes"
     }
    ]
   },
   {
    "cod": "3.3",
    "titulo": "Resumir conceitos e estratégias usados para proteger dados.",
    "ingles": "Summarize concepts and strategies used to protect data.",
    "itens": [
     {
      "t": "Data types",
      "f": [
       {
        "t": "Structured"
       },
       {
        "t": "Unstructured"
       }
      ]
     },
     {
      "t": "Data states",
      "f": [
       {
        "t": "Data at rest"
       },
       {
        "t": "Data in use"
       },
       {
        "t": "Data in transit"
       }
      ]
     },
     {
      "t": "Data classifications",
      "f": [
       {
        "t": "Sensitive"
       },
       {
        "t": "Secret"
       },
       {
        "t": "Critical"
       },
       {
        "t": "Confidential"
       },
       {
        "t": "Public"
       },
       {
        "t": "Top secret"
       },
       {
        "t": "Restricted"
       }
      ]
     },
     {
      "t": "Methods used to secure data",
      "f": [
       {
        "t": "Masking"
       },
       {
        "t": "Hashing"
       },
       {
        "t": "Filtering"
       },
       {
        "t": "Tokenization"
       },
       {
        "t": "Encryption"
       },
       {
        "t": "Data transpose"
       },
       {
        "t": "Deidentification"
       },
       {
        "t": "Obfuscation"
       }
      ]
     },
     {
      "t": "Data protection roles",
      "f": [
       {
        "t": "Data owner"
       },
       {
        "t": "Data custodian"
       },
       {
        "t": "Data steward"
       },
       {
        "t": "Data operator"
       },
       {
        "t": "Data controller"
       },
       {
        "t": "Data subprocessor"
       }
      ]
     },
     {
      "t": "Data handling",
      "f": [
       {
        "t": "Endpoints"
       },
       {
        "t": "Marking and labeling"
       },
       {
        "t": "Geofencing"
       },
       {
        "t": "Data location"
       },
       {
        "t": "Data placement"
       }
      ]
     },
     {
      "t": "Data management life cycle",
      "f": [
       {
        "t": "Creation"
       },
       {
        "t": "Management"
       },
       {
        "t": "Distribution"
       },
       {
        "t": "Retention"
       },
       {
        "t": "Disposal"
       }
      ]
     },
     {
      "t": "Data compliance",
      "f": [
       {
        "t": "Standards"
       },
       {
        "t": "Health data"
       },
       {
        "t": "Personal information"
       },
       {
        "t": "Financial"
       },
       {
        "t": "Child/minor data"
       },
       {
        "t": "Intellectual property"
       },
       {
        "t": "Legal data"
       }
      ]
     }
    ]
   },
   {
    "cod": "3.4",
    "titulo": "Explicar a importância de resiliência e recuperação na arquitetura de segurança.",
    "ingles": "Explain the importance of resilience and recovery in security architecture.",
    "itens": [
     {
      "t": "Site considerations",
      "f": [
       {
        "t": "Hot"
       },
       {
        "t": "Cold"
       },
       {
        "t": "Warm"
       },
       {
        "t": "Environmental"
       }
      ]
     },
     {
      "t": "Platform diversity",
      "f": [
       {
        "t": "Vendor platform"
       },
       {
        "t": "Hardware"
       },
       {
        "t": "Virtualization"
       }
      ]
     },
     {
      "t": "Redundancy strategies and solutions",
      "f": [
       {
        "t": "Load balancing"
       },
       {
        "t": "Clustering"
       },
       {
        "t": "Autoscaling"
       },
       {
        "t": "High availability"
       },
       {
        "t": "Multicloud systems"
       },
       {
        "t": "Power",
        "f": [
         {
          "t": "Uninterruptible power supply (UPS)"
         },
         {
          "t": "Redundant power supply (RPS)"
         },
         {
          "t": "Power generator"
         },
         {
          "t": "Surge protector"
         }
        ]
       }
      ]
     },
     {
      "t": "Storage"
     },
     {
      "t": "Backups",
      "f": [
       {
        "t": "Retention"
       },
       {
        "t": "Immutability"
       },
       {
        "t": "Scope"
       },
       {
        "t": "Restoration testing"
       }
      ]
     },
     {
      "t": "Testing",
      "f": [
       {
        "t": "Failover"
       },
       {
        "t": "Simulation"
       },
       {
        "t": "Parallel processing"
       }
      ]
     },
     {
      "t": "Disaster recovery"
     },
     {
      "t": "Business continuity"
     },
     {
      "t": "Capacity planning"
     },
     {
      "t": "Recovery metrics",
      "f": [
       {
        "t": "Recovery time objective (RTO)"
       },
       {
        "t": "Recovery point objective (RPO)"
       },
       {
        "t": "Mean time to repair (MTTR)"
       },
       {
        "t": "Mean time between failures (MTBF)"
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "n": 4,
  "nome": "Operações de Segurança",
  "ingles": "Security Operations",
  "peso": 27,
  "objetivos": [
   {
    "cod": "4.1",
    "titulo": "Dado um cenário, aplicar controles de mitigação, técnicas e soluções para proteger o ambiente.",
    "ingles": "Given a scenario, apply mitigating controls, techniques, and solutions to secure the environment.",
    "itens": [
     {
      "t": "Segmentation"
     },
     {
      "t": "Access controls"
     },
     {
      "t": "Hardening"
     },
     {
      "t": "Sandboxing"
     },
     {
      "t": "Deception and disruption technology",
      "f": [
       {
        "t": "Honeypot"
       },
       {
        "t": "Honeynet"
       },
       {
        "t": "Honeyfile"
       },
       {
        "t": "Honeytoken"
       },
       {
        "t": "Canary account"
       }
      ]
     },
     {
      "t": "Monitoring/alerting"
     },
     {
      "t": "Mobile device management (MDM)"
     },
     {
      "t": "Application control",
      "f": [
       {
        "t": "Allow lists"
       },
       {
        "t": "Block lists"
       }
      ]
     },
     {
      "t": "Intrusion detection/prevention systems",
      "f": [
       {
        "t": "Network-based intrusion detection system (NIDS)/Network-based intrusion prevention system (NIPS)"
       },
       {
        "t": "Host-based intrusion detection system (HIDS)/Host-based Intrusion prevention system (HIPS)"
       },
       {
        "t": "Wireless intrusion prevention system (WIPS)"
       }
      ]
     },
     {
      "t": "Firewalls",
      "f": [
       {
        "t": "Rate-limiting requests"
       },
       {
        "t": "Web application firewall (WAF)"
       },
       {
        "t": "Rule-based"
       },
       {
        "t": "Unified threat management (UTM)"
       },
       {
        "t": "Layer 4/Layer 7"
       }
      ]
     },
     {
      "t": "Content filter",
      "f": [
       {
        "t": "Data loss prevention (DLP)"
       },
       {
        "t": "Agent-based"
       },
       {
        "t": "Centralized proxy"
       }
      ]
     },
     {
      "t": "Endpoint security",
      "f": [
       {
        "t": "Endpoint detection and response (EDR)"
       },
       {
        "t": "Extended detection and response (XDR)"
       },
       {
        "t": "Antivirus"
       }
      ]
     },
     {
      "t": "Network access control",
      "f": [
       {
        "t": "Captive portals"
       },
       {
        "t": "802.1X"
       },
       {
        "t": "Endpoint posture/compliance"
       }
      ]
     },
     {
      "t": "Repositories",
      "f": [
       {
        "t": "Secrets scanning"
       }
      ]
     },
     {
      "t": "Application security",
      "f": [
       {
        "t": "Input validation"
       },
       {
        "t": "Secure cookies"
       },
       {
        "t": "Static code analysis"
       },
       {
        "t": "Code signing"
       }
      ]
     },
     {
      "t": "Email security",
      "f": [
       {
        "t": "Domain-based Message Authentication, Reporting, and Conformance (DMARC)"
       },
       {
        "t": "Sender Policy Framework (SPF)"
       },
       {
        "t": "DomainKeys Identified Mail (DKIM)"
       },
       {
        "t": "Brand Indicators for Message Identification (BIMI)"
       }
      ]
     },
     {
      "t": "Operating systems security",
      "f": [
       {
        "t": "Group Policy"
       },
       {
        "t": "Security-enhanced Linux (SELinux)"
       }
      ]
     }
    ]
   },
   {
    "cod": "4.2",
    "titulo": "Explicar as implicações de segurança do gerenciamento adequado de ativos de hardware, software e dados.",
    "ingles": "Explain the security implications of proper hardware, software, and data asset management.",
    "itens": [
     {
      "t": "Asset management life cycle"
     },
     {
      "t": "Planning/scoping"
     },
     {
      "t": "Acquisition/procurement process"
     },
     {
      "t": "Assignment/accounting"
     },
     {
      "t": "Monitoring/asset tracking"
     },
     {
      "t": "Disposal/decommissioning"
     }
    ]
   },
   {
    "cod": "4.3",
    "titulo": "Dado um cenário, executar tarefas de gerenciamento de vulnerabilidades.",
    "ingles": "Given a scenario, perform tasks associated with vulnerability management.",
    "itens": [
     {
      "t": "Identification methods",
      "f": [
       {
        "t": "Scanning"
       },
       {
        "t": "Internet Protocol Address Management (IPAM)"
       },
       {
        "t": "Cloud security posture management (CSPM)"
       },
       {
        "t": "Source code review"
       }
      ]
     },
     {
      "t": "Prioritization",
      "f": [
       {
        "t": "Severity assessment"
       },
       {
        "t": "Penetration test report review"
       }
      ]
     },
     {
      "t": "Remediation"
     },
     {
      "t": "Verification"
     },
     {
      "t": "Reporting",
      "f": [
       {
        "t": "Internal"
       },
       {
        "t": "External",
        "f": [
         {
          "t": "Bounty program"
         },
         {
          "t": "Responsible disclosure policies"
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "cod": "4.4",
    "titulo": "Explicar conceitos e ferramentas de alerta e monitoramento de segurança.",
    "ingles": "Explain security alerting and monitoring concepts and tools.",
    "itens": [
     {
      "t": "Monitoring computing resources",
      "f": [
       {
        "t": "Systems"
       },
       {
        "t": "Application"
       },
       {
        "t": "Infrastructure"
       }
      ]
     },
     {
      "t": "Activities",
      "f": [
       {
        "t": "Log aggregation"
       },
       {
        "t": "Alerting"
       },
       {
        "t": "Scanning"
       },
       {
        "t": "Archiving"
       },
       {
        "t": "Reporting"
       },
       {
        "t": "Alert tuning"
       }
      ]
     },
     {
      "t": "Tools",
      "f": [
       {
        "t": "Benchmarks"
       },
       {
        "t": "Agents/agentless"
       },
       {
        "t": "Security information and event management (SIEM)"
       },
       {
        "t": "Antivirus"
       },
       {
        "t": "DLP"
       },
       {
        "t": "Vulnerability scanners"
       },
       {
        "t": "Orchestration"
       },
       {
        "t": "Packet analyzer"
       }
      ]
     },
     {
      "t": "Protocols",
      "f": [
       {
        "t": "NetFlow"
       },
       {
        "t": "Simple Network Management Protocol (SNMP)"
       },
       {
        "t": "syslog"
       },
       {
        "t": "Security Content Automation Protocol (SCAP)"
       }
      ]
     },
     {
      "t": "Automated alerts"
     },
     {
      "t": "Port mirroring"
     },
     {
      "t": "Dashboards"
     },
     {
      "t": "Network management systems"
     }
    ]
   },
   {
    "cod": "4.5",
    "titulo": "Dado um cenário, aplicar conceitos de gerenciamento de identidade e acesso.",
    "ingles": "Given a scenario, apply concepts related to identity and access management.",
    "itens": [
     {
      "t": "Provisioning/deprovisioning user accounts"
     },
     {
      "t": "Permissions assignments and implications"
     },
     {
      "t": "Identity proofing"
     },
     {
      "t": "Federation"
     },
     {
      "t": "Single sign-on (SSO)",
      "f": [
       {
        "t": "Security Assertions Markup Language (SAML)"
       },
       {
        "t": "Lightweight Directory Access Protocol (LDAP)"
       },
       {
        "t": "Open authorization (OAuth)"
       }
      ]
     },
     {
      "t": "Account types",
      "f": [
       {
        "t": "User"
       },
       {
        "t": "Privileged",
        "f": [
         {
          "t": "Global"
         },
         {
          "t": "Local"
         }
        ]
       },
       {
        "t": "Service"
       },
       {
        "t": "Third-party"
       },
       {
        "t": "Emergency access"
       }
      ]
     },
     {
      "t": "MFA",
      "f": [
       {
        "t": "Hard token"
       },
       {
        "t": "Soft token"
       },
       {
        "t": "Biometrics"
       },
       {
        "t": "One-time password (OTP)"
       },
       {
        "t": "Backup code"
       }
      ]
     },
     {
      "t": "Access control models",
      "f": [
       {
        "t": "Rule-based"
       },
       {
        "t": "Role-based"
       },
       {
        "t": "Time-based"
       },
       {
        "t": "Mandatory"
       },
       {
        "t": "Discretionary"
       },
       {
        "t": "Just-in-time"
       }
      ]
     },
     {
      "t": "Access management",
      "f": [
       {
        "t": "Authentication"
       },
       {
        "t": "Policies",
        "f": [
         {
          "t": "Logical/technical"
         },
         {
          "t": "Administrative/business"
         }
        ]
       }
      ]
     },
     {
      "t": "Access review"
     },
     {
      "t": "Password concepts",
      "f": [
       {
        "t": "Passkey"
       },
       {
        "t": "Password managers"
       },
       {
        "t": "Passwordless"
       },
       {
        "t": "Password best practices",
        "f": [
         {
          "t": "Length"
         },
         {
          "t": "Complexity"
         },
         {
          "t": "Reuse"
         },
         {
          "t": "Expiration"
         },
         {
          "t": "Age"
         },
         {
          "t": "Compromised credential monitoring"
         },
         {
          "t": "Account auditing"
         },
         {
          "t": "Policy report"
         }
        ]
       }
      ]
     }
    ]
   },
   {
    "cod": "4.6",
    "titulo": "Dado um cenário, aplicar soluções de automação e orquestração para proteger as operações.",
    "ingles": "Given a scenario, apply automation and orchestration solutions to secure operations.",
    "itens": [
     {
      "t": "Use cases of automation and scripting",
      "f": [
       {
        "t": "User provisioning"
       },
       {
        "t": "Resource provisioning"
       },
       {
        "t": "Desired state management"
       },
       {
        "t": "Anomaly detection"
       },
       {
        "t": "Ticket management"
       }
      ]
     },
     {
      "t": "Considerations",
      "f": [
       {
        "t": "Guardrails"
       },
       {
        "t": "Automation logic"
       },
       {
        "t": "Process engineering"
       },
       {
        "t": "Complexity"
       },
       {
        "t": "Financial"
       },
       {
        "t": "Process risks"
       },
       {
        "t": "Deployment"
       }
      ]
     },
     {
      "t": "AI",
      "f": [
       {
        "t": "Capabilities",
        "f": [
         {
          "t": "Agentic"
         },
         {
          "t": "Chatbot"
         },
         {
          "t": "Predictive analysis"
         },
         {
          "t": "AI-augmented baselines"
         }
        ]
       }
      ]
     },
     {
      "t": "Intended outcomes",
      "f": [
       {
        "t": "Efficiency/time saving"
       },
       {
        "t": "Enforcing baselines"
       },
       {
        "t": "Continuous improvements"
       },
       {
        "t": "Productivity improvements"
       },
       {
        "t": "Reduced downtime"
       },
       {
        "t": "Increased proactivity"
       }
      ]
     },
     {
      "t": "SecOps",
      "f": [
       {
        "t": "Continuous integration and continuous deployment (CI/CD)"
       }
      ]
     },
     {
      "t": "Workflows",
      "f": [
       {
        "t": "Automation"
       },
       {
        "t": "Integrations"
       }
      ]
     }
    ]
   },
   {
    "cod": "4.7",
    "titulo": "Resumir conceitos associados às atividades de resposta a incidentes.",
    "ingles": "Summarize concepts associated with incident response activities.",
    "itens": [
     {
      "t": "Preparation",
      "f": [
       {
        "t": "Training"
       },
       {
        "t": "Testing"
       },
       {
        "t": "Tabletop exercises"
       },
       {
        "t": "Playbooks"
       },
       {
        "t": "Simulation"
       },
       {
        "t": "Roles"
       }
      ]
     },
     {
      "t": "Identification",
      "f": [
       {
        "t": "Detection"
       },
       {
        "t": "Internal advisory"
       },
       {
        "t": "External advisory"
       },
       {
        "t": "Threat hunting"
       }
      ]
     },
     {
      "t": "Investigation",
      "f": [
       {
        "t": "Digital forensics"
       },
       {
        "t": "Chain of custody"
       },
       {
        "t": "E-discovery"
       },
       {
        "t": "Preservation"
       }
      ]
     },
     {
      "t": "Containment",
      "f": [
       {
        "t": "Quarantine/isolation"
       }
      ]
     },
     {
      "t": "Negotiation"
     },
     {
      "t": "Eradication/recovery"
     },
     {
      "t": "Notification/external reporting",
      "f": [
       {
        "t": "Stakeholders"
       },
       {
        "t": "Customers"
       },
       {
        "t": "Law enforcement"
       },
       {
        "t": "Mandatory"
       }
      ]
     },
     {
      "t": "Post-incident",
      "f": [
       {
        "t": "Lessons learned"
       },
       {
        "t": "Root cause analysis"
       },
       {
        "t": "Post-incident reporting (PIR)"
       }
      ]
     }
    ]
   },
   {
    "cod": "4.8",
    "titulo": "Dado um cenário, usar dados, artefatos e fontes para apoiar uma investigação de segurança.",
    "ingles": "Given a scenario, use data, artifacts and sources to support a security investigation.",
    "itens": [
     {
      "t": "Log and trace data types",
      "f": [
       {
        "t": "Access and accounting",
        "f": [
         {
          "t": "Logical"
         },
         {
          "t": "Physical"
         }
        ]
       },
       {
        "t": "Device"
       },
       {
        "t": "Server"
       },
       {
        "t": "Application"
       },
       {
        "t": "Authentication"
       },
       {
        "t": "Communication"
       },
       {
        "t": "Audit"
       },
       {
        "t": "Endpoint"
       },
       {
        "t": "Network"
       },
       {
        "t": "Metadata"
       }
      ]
     },
     {
      "t": "Data sources",
      "f": [
       {
        "t": "Vulnerability scans"
       },
       {
        "t": "Automated reports"
       },
       {
        "t": "NetFlow/Internet Protocol Flow Information Export (IPFIX)"
       },
       {
        "t": "Surveillance footage"
       },
       {
        "t": "Security tools"
       },
       {
        "t": "Dashboards"
       },
       {
        "t": "Packet captures"
       }
      ]
     },
     {
      "t": "File/log integrity"
     },
     {
      "t": "System image",
      "f": [
       {
        "t": "Memory dump"
       },
       {
        "t": "Bit-level copy"
       },
       {
        "t": "Snapshot"
       }
      ]
     },
     {
      "t": "Stakeholders",
      "f": [
       {
        "t": "Human Resources (HR)"
       },
       {
        "t": "Accounts"
       },
       {
        "t": "Legal"
       }
      ]
     },
     {
      "t": "Log-parsing techniques"
     }
    ]
   }
  ]
 },
 {
  "n": 5,
  "nome": "Gestão e Supervisão do Programa de Segurança",
  "ingles": "Security Program Management and Oversight",
  "peso": 14,
  "objetivos": [
   {
    "cod": "5.1",
    "titulo": "Explicar a importância de governança, risco e conformidade (artefatos).",
    "ingles": "Explain the importance of governance, risk, and compliance artifacts.",
    "itens": [
     {
      "t": "Guidelines",
      "f": [
       {
        "t": "Benchmarks"
       },
       {
        "t": "Advisories"
       },
       {
        "t": "Implementation guides"
       },
       {
        "t": "Reference architecture"
       }
      ]
     },
     {
      "t": "Standards",
      "f": [
       {
        "t": "Baselines"
       },
       {
        "t": "Passwords"
       },
       {
        "t": "Physical security"
       },
       {
        "t": "Request for comments (RFC)"
       },
       {
        "t": "Encryption"
       }
      ]
     },
     {
      "t": "Procedures",
      "f": [
       {
        "t": "Standard operating procedure (SOP)"
       },
       {
        "t": "Runbooks"
       }
      ]
     },
     {
      "t": "Plans",
      "f": [
       {
        "t": "Business continuity"
       },
       {
        "t": "Disaster recovery"
       }
      ]
     },
     {
      "t": "Policies",
      "f": [
       {
        "t": "Bring your own device (BYOD)"
       },
       {
        "t": "Acceptable use policy (AUP)"
       },
       {
        "t": "Clean desk"
       },
       {
        "t": "Information security"
       },
       {
        "t": "Incident response"
       },
       {
        "t": "Data classification and retention"
       },
       {
        "t": "Access control"
       },
       {
        "t": "Data disposal"
       },
       {
        "t": "Vulnerability disclosure"
       },
       {
        "t": "Privacy"
       }
      ]
     }
    ]
   },
   {
    "cod": "5.2",
    "titulo": "Explicar o impacto dos processos de gerenciamento de risco na segurança da organização.",
    "ingles": "Explain the impact of risk management processes on the security of the organization.",
    "itens": [
     {
      "t": "Risk identification",
      "f": [
       {
        "t": "Asset identification"
       },
       {
        "t": "Stakeholder ownership"
       }
      ]
     },
     {
      "t": "Risk assessment",
      "f": [
       {
        "t": "Scoring"
       },
       {
        "t": "Categorization"
       }
      ]
     },
     {
      "t": "Risk analysis",
      "f": [
       {
        "t": "Impact"
       },
       {
        "t": "Likelihood/probability"
       },
       {
        "t": "Owner"
       },
       {
        "t": "Current mitigations"
       },
       {
        "t": "Qualitative vs. quantitative"
       }
      ]
     },
     {
      "t": "Risk register",
      "f": [
       {
        "t": "Communication"
       },
       {
        "t": "Reviews"
       }
      ]
     },
     {
      "t": "Risk treatment",
      "f": [
       {
        "t": "Transferring"
       },
       {
        "t": "Accepting"
       },
       {
        "t": "Avoiding"
       },
       {
        "t": "Mitigating"
       }
      ]
     },
     {
      "t": "Business-level considerations",
      "f": [
       {
        "t": "Business impact analysis"
       },
       {
        "t": "Risk appetite"
       },
       {
        "t": "Residual risk"
       },
       {
        "t": "Stakeholder involvement"
       },
       {
        "t": "Management oversight"
       },
       {
        "t": "Regulatory"
       },
       {
        "t": "Legal"
       },
       {
        "t": "Single loss expectancy (SLE)"
       },
       {
        "t": "Annualized loss expectancy (ALE)"
       },
       {
        "t": "Annualized rate of occurrence (ARO)"
       }
      ]
     }
    ]
   },
   {
    "cod": "5.3",
    "titulo": "Explicar os processos de avaliação e gestão associados ao risco de terceiros.",
    "ingles": "Explain the assessment and management processes associated with third- party risk.",
    "itens": [
     {
      "t": "Vendor selection",
      "f": [
       {
        "t": "Request for proposal (RFP)"
       },
       {
        "t": "Request for information (RFI)"
       },
       {
        "t": "Request for quote (RFQ)"
       },
       {
        "t": "Expression of interest (EOI)"
       },
       {
        "t": "Due diligence"
       },
       {
        "t": "Conflict of interest"
       }
      ]
     },
     {
      "t": "Agreement types",
      "f": [
       {
        "t": "Service-level agreement (SLA)"
       },
       {
        "t": "Service-level objective (SLO)"
       },
       {
        "t": "Memorandum of understanding (MOU)"
       },
       {
        "t": "Memorandum of agreement (MOA)"
       },
       {
        "t": "Non-disclosure agreement (NDA)"
       },
       {
        "t": "Master services agreement (MSA)"
       },
       {
        "t": "Statement of work (SOW)"
       }
      ]
     },
     {
      "t": "Vendor monitoring",
      "f": [
       {
        "t": "Right to audit"
       },
       {
        "t": "Service-level monitoring"
       },
       {
        "t": "Vendor registry"
       },
       {
        "t": "Vendor assessment"
       },
       {
        "t": "Compliance attestation"
       },
       {
        "t": "Penetration testing"
       }
      ]
     },
     {
      "t": "Limitations/constraints",
      "f": [
       {
        "t": "Staffing limitations"
       },
       {
        "t": "Resource availability"
       },
       {
        "t": "Environment"
       },
       {
        "t": "Legal and regulatory factors"
       },
       {
        "t": "Geography/jurisdiction"
       },
       {
        "t": "Financial/return on investment (ROI)"
       },
       {
        "t": "Vendor lock-in"
       },
       {
        "t": "Assurance mechanisms"
       }
      ]
     },
     {
      "t": "Rules of engagement"
     }
    ]
   },
   {
    "cod": "5.4",
    "titulo": "Resumir elementos de uma conformidade de segurança eficaz.",
    "ingles": "Summarize elements of effective security compliance.",
    "itens": [
     {
      "t": "Compliance training",
      "f": [
       {
        "t": "Data handling"
       },
       {
        "t": "Anti-money laundering/counter- terrorism financing (AML/CTF)"
       },
       {
        "t": "Anti-bribery"
       }
      ]
     },
     {
      "t": "Compliance monitoring",
      "f": [
       {
        "t": "Attestations"
       },
       {
        "t": "Acknowledgements"
       }
      ]
     },
     {
      "t": "Consequences of non-compliance",
      "f": [
       {
        "t": "Reputational damage"
       },
       {
        "t": "Financial"
       },
       {
        "t": "Legal"
       },
       {
        "t": "Contractual"
       },
       {
        "t": "Sanctions"
       },
       {
        "t": "Loss of license"
       }
      ]
     },
     {
      "t": "Privacy",
      "f": [
       {
        "t": "Right to be forgotten"
       },
       {
        "t": "Opt-in or opt-out"
       },
       {
        "t": "Data correction"
       },
       {
        "t": "Processing restrictions"
       },
       {
        "t": "Processing prevention"
       },
       {
        "t": "Controller vs. processor"
       },
       {
        "t": "Ownership"
       }
      ]
     },
     {
      "t": "Legal compliance",
      "f": [
       {
        "t": "Legal hold"
       },
       {
        "t": "Legal orders"
       },
       {
        "t": "Data retention requirements"
       }
      ]
     }
    ]
   },
   {
    "cod": "5.5",
    "titulo": "Explicar conceitos associados às atividades de auditoria e avaliação.",
    "ingles": "Explain concepts associated with audit and assessment activities.",
    "itens": [
     {
      "t": "Data gathering",
      "f": [
       {
        "t": "Sampling"
       },
       {
        "t": "Questionnaires/surveys"
       },
       {
        "t": "Interviews"
       },
       {
        "t": "Assertion"
       },
       {
        "t": "Reference sources",
        "f": [
         {
          "t": "MITRE ATT&CK"
         },
         {
          "t": "Cyber Kill Chain"
         },
         {
          "t": "Diamond Model of Intrusion Analysis"
         }
        ]
       }
      ]
     },
     {
      "t": "Scoping",
      "f": [
       {
        "t": "Audit charter"
       },
       {
        "t": "Frequency"
       }
      ]
     },
     {
      "t": "Engagement types",
      "f": [
       {
        "t": "Gap analysis"
       },
       {
        "t": "Internal",
        "f": [
         {
          "t": "Compliance"
         },
         {
          "t": "Audit committee"
         },
         {
          "t": "Self-assessments"
         }
        ]
       },
       {
        "t": "External",
        "f": [
         {
          "t": "Examinations"
         },
         {
          "t": "Assessments"
         },
         {
          "t": "Regulatory"
         },
         {
          "t": "Independent third-party audits"
         }
        ]
       },
       {
        "t": "Benchmarking"
       }
      ]
     },
     {
      "t": "Penetration testing",
      "f": [
       {
        "t": "Known environment"
       },
       {
        "t": "Unknown environment"
       },
       {
        "t": "Partially known environment"
       },
       {
        "t": "Physical"
       },
       {
        "t": "Offensive"
       },
       {
        "t": "Defensive"
       },
       {
        "t": "Integrated"
       },
       {
        "t": "Reconnaissance",
        "f": [
         {
          "t": "Passive"
         },
         {
          "t": "Active"
         }
        ]
       }
      ]
     },
     {
      "t": "Frameworks and standards",
      "f": [
       {
        "t": "Industry-based standards"
       },
       {
        "t": "International standards"
       },
       {
        "t": "Region-specific standards"
       }
      ]
     },
     {
      "t": "Functional testing"
     },
     {
      "t": "Behavioral testing"
     }
    ]
   },
   {
    "cod": "5.6",
    "titulo": "Dado um cenário, aplicar conceitos de conscientização de segurança para melhorar a segurança organizacional.",
    "ingles": "Given a scenario, apply security awareness concepts to improve organizational security.",
    "itens": [
     {
      "t": "Types of training",
      "f": [
       {
        "t": "Initial/onboarding"
       },
       {
        "t": "Ongoing"
       },
       {
        "t": "Targeted"
       },
       {
        "t": "Corrective"
       }
      ]
     },
     {
      "t": "Delivery mechanisms",
      "f": [
       {
        "t": "Learning management system (LMS)"
       },
       {
        "t": "Self-service portals"
       },
       {
        "t": "One-to-one"
       },
       {
        "t": "One-to-many"
       }
      ]
     },
     {
      "t": "Reporting and monitoring of effectiveness",
      "f": [
       {
        "t": "Metrics"
       },
       {
        "t": "Managerial reports"
       },
       {
        "t": "Personnel behavior risk scoring"
       }
      ]
     },
     {
      "t": "Common training topics",
      "f": [
       {
        "t": "Social engineering"
       },
       {
        "t": "Emerging security topics"
       },
       {
        "t": "Password and credential management"
       },
       {
        "t": "Remote work/teleworking/hybrid"
       },
       {
        "t": "BYOD"
       },
       {
        "t": "Business email compromise (BEC)"
       },
       {
        "t": "Removable media and cables"
       },
       {
        "t": "Situational awareness"
       },
       {
        "t": "Operational security"
       }
      ]
     }
    ]
   }
  ]
 }
];
