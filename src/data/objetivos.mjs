// Estrutura oficial dos 27 objetivos da CompTIA Security+ SY0-801 (V8), conforme o documento "Exam Objectives 2.0".
// Gerado a partir do PDF (`t` = texto em português; `en` = termo oficial em inglês, quando difere). `p` = página do site que cobre o item.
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
      "t": "Defesa em profundidade",
      "en": "Defense in depth",
      "p": "fundamentos/defesa-em-profundidade",
      "f": [
       {
        "t": "Confidencialidade, integridade e disponibilidade (CID)",
        "en": "Confidentiality, integrity, and availability (CIA)",
        "p": "fundamentos/cia"
       },
       {
        "t": "Autenticação, autorização e contabilização (AAA)",
        "en": "Authentication, authorization, accounting (AAA)",
        "p": "fundamentos/aaa"
       },
       {
        "t": "Não repúdio",
        "en": "Non-repudiation",
        "p": "fundamentos/nao-repudio"
       },
       {
        "t": "Princípios do Zero Trust",
        "en": "Zero Trust principles",
        "p": "fundamentos/zero-trust"
       },
       {
        "t": "Menor privilégio",
        "en": "Least privilege",
        "p": "fundamentos/menor-privilegio"
       }
      ]
     },
     {
      "t": "Categorias de controles",
      "en": "Control categories",
      "p": "fundamentos/controles",
      "f": [
       {
        "t": "Técnico/lógico",
        "en": "Technical/logical",
        "p": "fundamentos/controles"
       },
       {
        "t": "Gerencial/administrativo",
        "en": "Managerial/administrative",
        "p": "fundamentos/controles"
       },
       {
        "t": "Físico/ambiental",
        "en": "Physical/environmental",
        "p": "fundamentos/controles"
       },
       {
        "t": "Operacional",
        "en": "Operational",
        "p": "fundamentos/controles"
       }
      ]
     },
     {
      "t": "Tipos de controles",
      "en": "Control types",
      "p": "fundamentos/controles",
      "f": [
       {
        "t": "Preventivo",
        "en": "Preventive",
        "p": "fundamentos/controles"
       },
       {
        "t": "Dissuasivo",
        "en": "Deterring",
        "p": "fundamentos/controles"
       },
       {
        "t": "Corretivo",
        "en": "Corrective",
        "p": "fundamentos/controles"
       },
       {
        "t": "Detectivo",
        "en": "Detective",
        "p": "fundamentos/controles"
       },
       {
        "t": "Compensatório",
        "en": "Compensating",
        "p": "fundamentos/controles"
       },
       {
        "t": "Diretivo",
        "en": "Directive",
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
      "t": "Processos de negócio que afetam as operações de segurança",
      "en": "Business processes impacting security operations",
      "p": "fundamentos/mudancas-visao-geral",
      "f": [
       {
        "t": "Comitê consultivo de mudanças (CAB)",
        "en": "Change advisory board (CAB)",
        "p": "fundamentos/mudancas-visao-geral",
        "f": [
         {
          "t": "Processo de aprovação",
          "en": "Approval process",
          "p": "fundamentos/mudancas-visao-geral"
         }
        ]
       },
       {
        "t": "Propriedade (responsável)",
        "en": "Ownership",
        "p": "fundamentos/mudancas-visao-geral"
       },
       {
        "t": "Partes interessadas",
        "en": "Stakeholders",
        "p": "fundamentos/mudancas-visao-geral"
       },
       {
        "t": "Análise de impacto",
        "en": "Impact analysis",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Resultados de testes",
        "en": "Test results",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Planejamento de retorno (backout)",
        "en": "Backout planning",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Corrigir adiante (fail forward)",
        "en": "Fail forward",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Janela de manutenção",
        "en": "Maintenance window",
        "p": "fundamentos/mudancas-processo"
       },
       {
        "t": "Procedimentos operacionais padrão (POPs)",
        "en": "Standard operating procedures (SOPs)",
        "p": "fundamentos/mudancas-processo"
       }
      ]
     },
     {
      "t": "Implicações técnicas",
      "en": "Technical implications",
      "p": "fundamentos/mudancas-implicacoes-tecnicas",
      "f": [
       {
        "t": "Listas de permissão e de negação",
        "en": "Allow lists/deny lists",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Atividades restritas",
        "en": "Restricted activities",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Indisponibilidade (downtime)",
        "en": "Downtime",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Reinício de serviço",
        "en": "Service restart",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Reinício de aplicação",
        "en": "Application restart",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Aplicações legadas",
        "en": "Legacy applications",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       },
       {
        "t": "Dependências",
        "en": "Dependencies",
        "p": "fundamentos/mudancas-implicacoes-tecnicas"
       }
      ]
     },
     {
      "t": "Documentação",
      "en": "Documentation",
      "p": "fundamentos/mudancas-documentacao",
      "f": [
       {
        "t": "Atualização de diagramas",
        "en": "Updating diagrams",
        "p": "fundamentos/mudancas-documentacao"
       },
       {
        "t": "Atualização de políticas e procedimentos",
        "en": "Updating policies/procedures",
        "p": "fundamentos/mudancas-documentacao"
       }
      ]
     },
     {
      "t": "Controle de versão",
      "en": "Version control",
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
      "t": "Infraestrutura de chaves públicas (PKI)",
      "en": "Public key infrastructure (PKI)",
      "p": "fundamentos/cripto-fundamentos",
      "f": [
       {
        "t": "Chave pública",
        "en": "Public key",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Chave privada",
        "en": "Private key",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Custódia de chaves (key escrow)",
        "en": "Key escrow",
        "p": "fundamentos/cripto-gestao-chaves"
       }
      ]
     },
     {
      "t": "Certificados",
      "en": "Certificates",
      "p": "fundamentos/cripto-pki-certificados",
      "f": [
       {
        "t": "Autoridades certificadoras",
        "en": "Certificate authorities",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Listas de revogação de certificados (CRLs)",
        "en": "Certificate revocation lists (CRLs)",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Protocolo de status de certificado online (OCSP)",
        "en": "Online Certificate Status Protocol (OCSP)",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Autoassinado",
        "en": "Self-signed",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "De terceiros",
        "en": "Third-party",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Raiz de confiança",
        "en": "Root of trust",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Geração de pedido de assinatura de certificado (CSR)",
        "en": "Certificate signing request (CSR) generation",
        "p": "fundamentos/cripto-pki-certificados"
       },
       {
        "t": "Curinga (wildcard)",
        "en": "Wildcard",
        "p": "fundamentos/cripto-pki-certificados"
       }
      ]
     },
     {
      "t": "Criptografia",
      "en": "Encryption",
      "p": "fundamentos/cripto-fundamentos",
      "f": [
       {
        "t": "Protocolos",
        "en": "Protocols",
        "p": "fundamentos/cripto-niveis-transporte"
       },
       {
        "t": "Simétrica",
        "en": "Symmetric",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Assimétrica",
        "en": "Asymmetric",
        "p": "fundamentos/cripto-fundamentos"
       },
       {
        "t": "Nível",
        "en": "Level",
        "p": "fundamentos/cripto-niveis-transporte",
        "f": [
         {
          "t": "Disco inteiro",
          "en": "Full disk",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Partição",
          "en": "Partition",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Arquivo",
          "en": "File",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Volume",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Banco de dados",
          "en": "Database",
          "p": "fundamentos/cripto-niveis-transporte"
         },
         {
          "t": "Registro",
          "en": "Record",
          "p": "fundamentos/cripto-niveis-transporte"
         }
        ]
       },
       {
        "t": "Transporte/comunicação",
        "en": "Transport/communication",
        "p": "fundamentos/cripto-niveis-transporte"
       },
       {
        "t": "Troca de chaves",
        "en": "Key exchange",
        "p": "fundamentos/cripto-algoritmos-chaves"
       },
       {
        "t": "Algoritmos",
        "en": "Algorithms",
        "p": "fundamentos/cripto-algoritmos-chaves"
       },
       {
        "t": "Tamanho da chave",
        "en": "Key length",
        "p": "fundamentos/cripto-algoritmos-chaves"
       }
      ]
     },
     {
      "t": "Assinaturas digitais",
      "en": "Digital signatures",
      "p": "fundamentos/cripto-assinatura-digital"
     },
     {
      "t": "Salting (sal)",
      "en": "Salting",
      "p": "fundamentos/cripto-hash-salting-ofuscacao"
     },
     {
      "t": "Ferramentas",
      "en": "Tools",
      "p": "fundamentos/cripto-gestao-chaves"
     },
     {
      "t": "Ofuscação",
      "en": "Obfuscation",
      "p": "fundamentos/cripto-hash-salting-ofuscacao"
     },
     {
      "t": "Algoritmos de hash",
      "en": "Hashing algorithms",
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
      "t": "Ameaças",
      "en": "Threats",
      "f": [
       {
        "t": "Feeds de ameaças (threat feeds)",
        "en": "Threat feeds",
        "p": "ameacas/ameacas-probabilidade-inteligencia"
       },
       {
        "t": "Probabilidade",
        "en": "Likelihood",
        "p": "ameacas/ameacas-probabilidade-inteligencia"
       },
       {
        "t": "Impacto",
        "en": "Impact",
        "p": "ameacas/ameacas-probabilidade-inteligencia"
       },
       {
        "t": "Fontes de inteligência",
        "en": "Intelligence sources",
        "p": "ameacas/ameacas-probabilidade-inteligencia"
       },
       {
        "t": "Ciclo de vida",
        "en": "Life cycle",
        "p": "ameacas/ameacas-probabilidade-inteligencia"
       }
      ],
      "p": "ameacas/ameacas-probabilidade-inteligencia"
     },
     {
      "t": "Vulnerabilidades",
      "en": "Vulnerabilities",
      "f": [
       {
        "t": "Pontuação",
        "en": "Scoring",
        "f": [
         {
          "t": "Sistema comum de pontuação de vulnerabilidades (CVSS)",
          "en": "Common Vulnerability Scoring System (CVSS)",
          "p": "ameacas/vulnerabilidades-pontuacao"
         }
        ],
        "p": "ameacas/vulnerabilidades-pontuacao"
       },
       {
        "t": "Priorização",
        "en": "Prioritization",
        "p": "ameacas/vulnerabilidades-pontuacao"
       },
       {
        "t": "Tipos de vulnerabilidades",
        "en": "Vulnerability types",
        "p": "ameacas/vulnerabilidades-pontuacao"
       },
       {
        "t": "Vulnerabilidades e exposições comuns (CVE)",
        "en": "Common Vulnerabilities and Exposures (CVE)",
        "p": "ameacas/vulnerabilidades-pontuacao"
       }
      ],
      "p": "ameacas/vulnerabilidades-pontuacao"
     }
    ]
   },
   {
    "cod": "2.2",
    "titulo": "Descrever atores de ameaça comuns e suas motivações.",
    "ingles": "Describe common threat actors and motivations.",
    "itens": [
     {
      "t": "Atores de ameaça",
      "en": "Threat actors",
      "f": [
       {
        "t": "Sindicato do crime / crime organizado",
        "en": "Crime syndicate/organized crime",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Terrorista",
        "en": "Terrorist",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Atacante sem habilidade (script kiddie)",
        "en": "Unskilled attacker",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Hacktivista",
        "en": "Hacktivist",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Agente interno (insider)",
        "en": "Insider",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Acidental/não intencional",
        "en": "Accidental/unintentional",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Concorrente",
        "en": "Competitor",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Patrocinado por Estado",
        "en": "State-sponsored",
        "p": "ameacas/atores-de-ameaca"
       }
      ],
      "p": "ameacas/atores-de-ameaca"
     },
     {
      "t": "Motivações",
      "en": "Motivations",
      "f": [
       {
        "t": "Financeira",
        "en": "Financial",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Influência",
        "en": "Influence",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Propriedade intelectual",
        "en": "Intellectual property",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Notoriedade",
        "en": "Notoriety",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Espionagem",
        "en": "Espionage",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Medo/caos",
        "en": "Fear/chaos",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Extorsão",
        "en": "Extortion",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Curiosidade geral",
        "en": "General curiosity",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Vingança",
        "en": "Revenge",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Ideológica",
        "en": "Ideological",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Política",
        "en": "Political",
        "p": "ameacas/motivacoes"
       },
       {
        "t": "Ética",
        "en": "Ethical",
        "p": "ameacas/motivacoes"
       }
      ],
      "p": "ameacas/motivacoes"
     },
     {
      "t": "Atributos dos atores",
      "en": "Attributes of actors",
      "f": [
       {
        "t": "Interno/externo",
        "en": "Internal/external",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Recursos/financiamento",
        "en": "Resources/funding",
        "p": "ameacas/atores-de-ameaca"
       },
       {
        "t": "Nível de sofisticação e capacidade",
        "en": "Level of sophistication/capability",
        "p": "ameacas/atores-de-ameaca"
       }
      ],
      "p": "ameacas/atores-de-ameaca"
     }
    ]
   },
   {
    "cod": "2.3",
    "titulo": "Descrever vetores e fontes de ameaça.",
    "ingles": "Describe threat vectors and sources.",
    "itens": [
     {
      "t": "Ameaça persistente avançada (APT)",
      "en": "Advanced persistent threat (APT)",
      "p": "ameacas/atores-de-ameaca"
     },
     {
      "t": "Baseados em mensagens",
      "en": "Message-based",
      "f": [
       {
        "t": "E-mail",
        "en": "Email",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Serviço de mensagens curtas (SMS)",
        "en": "Short Message Service (SMS)",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Serviços de comunicação avançada (RCS)",
        "en": "Rich Communication Services (RCS)",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Mensagens instantâneas",
        "en": "Instant messaging",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Ferramentas de colaboração",
        "en": "Collaboration tools",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       }
      ],
      "p": "ameacas/vetores-mensagem-imagem-anexo"
     },
     {
      "t": "Baseados em imagens",
      "en": "Image-based",
      "f": [
       {
        "t": "Códigos QR (resposta rápida)",
        "en": "Quick response (QR) codes",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Conteúdo incorporado",
        "en": "Embedded content",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Teste de Turing público totalmente automatizado para diferenciar computadores de humanos (CAPTCHA)",
        "en": "Completely Automated Public Turing test to tell Computers and Humans Apart(CAPTCHA)",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       }
      ],
      "p": "ameacas/vetores-mensagem-imagem-anexo"
     },
     {
      "t": "Baseados em anexos",
      "en": "Attachment-based",
      "f": [
       {
        "t": "Macros incorporadas",
        "en": "Embedded macros",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Documentos em formato de texto rico (RTF)",
        "en": "Rich Text Format (RTF) documents",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       },
       {
        "t": "Formatos de documento portátil (PDF)",
        "en": "Portable Document Formats (PDFs)",
        "p": "ameacas/vetores-mensagem-imagem-anexo"
       }
      ],
      "p": "ameacas/vetores-mensagem-imagem-anexo"
     },
     {
      "t": "Baseados em navegador",
      "en": "Browser-based",
      "f": [
       {
        "t": "Extensões",
        "en": "Extensions",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "JavaScript",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Gerenciadores de senhas",
        "en": "Password managers",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Cookies",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Tokens de sessão",
        "en": "Session tokens",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       }
      ],
      "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
     },
     {
      "t": "Baseados em rede",
      "en": "Network-based",
      "f": [
       {
        "t": "Dispositivos de infraestrutura",
        "en": "Infrastructure devices",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Dispositivos virtualizados",
        "en": "Virtualized devices",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Chaves de sessão",
        "en": "Session keys",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       }
      ],
      "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
     },
     {
      "t": "Acesso remoto",
      "en": "Remote access",
      "f": [
       {
        "t": "Área de trabalho remota",
        "en": "Remote desktop",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Computação em rede virtual (VNC)",
        "en": "Virtual Network Computing (VNC)",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Rede privada virtual (VPN)",
        "en": "Virtual private network (VPN)",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       }
      ],
      "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
     },
     {
      "t": "Baseados em estações finais (endpoints)",
      "en": "Endpoint-based",
      "f": [
       {
        "t": "Dispositivos móveis",
        "en": "Mobile devices",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Estações de trabalho",
        "en": "Workstations",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Servidores",
        "en": "Servers",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Tablets",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Dispositivos confiáveis",
        "en": "Trusted devices",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Ferramentas nativas",
        "en": "Built-in tools",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       },
       {
        "t": "Ferramentas já presentes no sistema (living off the land)",
        "en": "Living-off-the-land tools",
        "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
       }
      ],
      "p": "ameacas/vetores-navegador-rede-acesso-endpoint"
     },
     {
      "t": "Baseados na cadeia de suprimentos",
      "en": "Supply chain-based",
      "f": [
       {
        "t": "Provedores terceiros",
        "en": "Third-party providers",
        "p": "ameacas/vetores-cadeia-midia-humano"
       },
       {
        "t": "Provedores de serviços gerenciados (MSP)",
        "en": "Managed service providers",
        "p": "ameacas/vetores-cadeia-midia-humano"
       },
       {
        "t": "Provedores de logística",
        "en": "Logistic providers",
        "p": "ameacas/vetores-cadeia-midia-humano"
       },
       {
        "t": "Provedores de software como serviço (SaaS)",
        "en": "Software as a service (SaaS) providers",
        "p": "ameacas/vetores-cadeia-midia-humano"
       }
      ],
      "p": "ameacas/vetores-cadeia-midia-humano"
     },
     {
      "t": "Baseados em mídia externa",
      "en": "External media-based",
      "f": [
       {
        "t": "USB (Universal Serial Bus) malicioso",
        "en": "Malicious Universal Serial Bus (USB)",
        "p": "ameacas/vetores-cadeia-midia-humano"
       }
      ],
      "p": "ameacas/vetores-cadeia-midia-humano"
     },
     {
      "t": "Baseados em pessoas",
      "en": "Human-based",
      "f": [
       {
        "t": "Falsa identidade (impersonation)",
        "en": "Impersonation",
        "p": "ameacas/vetores-cadeia-midia-humano"
       },
       {
        "t": "Prestador de serviço",
        "en": "Contractor",
        "p": "ameacas/vetores-cadeia-midia-humano"
       },
       {
        "t": "Visitante",
        "en": "Visitor",
        "p": "ameacas/vetores-cadeia-midia-humano"
       },
       {
        "t": "Biometria",
        "en": "Biometric",
        "p": "ameacas/vetores-cadeia-midia-humano"
       },
       {
        "t": "Ataque de poço d'água (watering hole)",
        "en": "Watering hole",
        "p": "ameacas/vetores-cadeia-midia-humano"
       }
      ],
      "p": "ameacas/vetores-cadeia-midia-humano"
     },
     {
      "t": "Baseados em Internet das Coisas (IoT)",
      "en": "Internet of Things (IoT)-based",
      "f": [
       {
        "t": "Câmeras",
        "en": "Cameras",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       },
       {
        "t": "Sensores",
        "en": "Sensors",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       },
       {
        "t": "Impressoras",
        "en": "Printers",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       }
      ],
      "p": "ameacas/vetores-iot-ot-fisico-sinal"
     },
     {
      "t": "Baseados em tecnologia operacional (OT)",
      "en": "Operational technology (OT)-based",
      "p": "ameacas/vetores-iot-ot-fisico-sinal"
     },
     {
      "t": "Baseados em meios físicos",
      "en": "Physical-based",
      "f": [
       {
        "t": "Fechadura e chave",
        "en": "Lock and key",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       },
       {
        "t": "Vestíbulo de acesso (eclusa)",
        "en": "Access vestibule",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       },
       {
        "t": "Cartões de acesso",
        "en": "Access passes",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       }
      ],
      "p": "ameacas/vetores-iot-ot-fisico-sinal"
     },
     {
      "t": "Baseados em sinais",
      "en": "Signal-based",
      "f": [
       {
        "t": "Bluetooth",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       },
       {
        "t": "Radiofrequência (RF)",
        "en": "Radio frequency (RF)",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       },
       {
        "t": "Comunicação por campo de proximidade (NFC)",
        "en": "Near-field communications (NFC)",
        "p": "ameacas/vetores-iot-ot-fisico-sinal"
       }
      ],
      "p": "ameacas/vetores-iot-ot-fisico-sinal"
     }
    ]
   },
   {
    "cod": "2.4",
    "titulo": "Explicar tipos de vulnerabilidades e superfícies de ataque.",
    "ingles": "Explain types of vulnerabilities and attack surfaces.",
    "itens": [
     {
      "t": "Produtos sem suporte",
      "en": "Unsupported products",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Sistemas sem correções (patches)",
      "en": "Unpatched systems",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Sistemas obsoletos",
      "en": "Obsolete systems",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Sistemas não gerenciados",
      "en": "Unmanaged systems",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Portas e serviços",
      "en": "Ports and services",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Aplicações",
      "en": "Applications",
      "f": [
       {
        "t": "Condições de corrida",
        "en": "Race conditions",
        "f": [
         {
          "t": "Momento da verificação (TOC)",
          "en": "Time-of-check (TOC)",
          "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
         },
         {
          "t": "Momento do uso (TOU)",
          "en": "Time-of-use (TOU)",
          "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
         }
        ],
        "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
       },
       {
        "t": "Atualização maliciosa",
        "en": "Malicious update",
        "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
       }
      ],
      "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
     },
     {
      "t": "Código",
      "en": "Code",
      "f": [
       {
        "t": "Segredos fixos no código (hardcoded)",
        "en": "Hardcoded secrets",
        "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
       },
       {
        "t": "Tratamento inseguro de exceções",
        "en": "Unsafe exception handling",
        "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
       }
      ],
      "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
     },
     {
      "t": "Baseadas no sistema operacional (SO)",
      "en": "Operating system (OS)-based",
      "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
     },
     {
      "t": "Virtualização",
      "en": "Virtualization",
      "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
     },
     {
      "t": "Dia zero (zero-day)",
      "en": "Zero-day",
      "p": "ameacas/vulnerabilidades-aplicacao-codigo-so"
     },
     {
      "t": "Vulnerabilidades criptográficas",
      "en": "Cryptographic vulnerabilities",
      "p": "ameacas/vulnerabilidades-cripto-credenciais-identidade"
     },
     {
      "t": "Credenciais não gerenciadas ou obsoletas",
      "en": "Unmanaged/stale credentials",
      "p": "ameacas/vulnerabilidades-cripto-credenciais-identidade"
     },
     {
      "t": "Dispositivos não autorizados (rogue)",
      "en": "Rogue devices",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "TI paralela (shadow IT)",
      "en": "Shadow IT",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Comunicações sem fio e de baixa potência",
      "en": "Wireless and low-powered communications",
      "p": "ameacas/vulnerabilidades-semfio-movel-llm"
     },
     {
      "t": "Grandes modelos de linguagem (LLMs)",
      "en": "Large language models (LLMs)",
      "p": "ameacas/vulnerabilidades-semfio-movel-llm"
     },
     {
      "t": "Provedores de identidade",
      "en": "Identity providers",
      "p": "ameacas/vulnerabilidades-cripto-credenciais-identidade"
     },
     {
      "t": "Dispositivos móveis",
      "en": "Mobile devices",
      "p": "ameacas/vulnerabilidades-semfio-movel-llm"
     },
     {
      "t": "Configuração incorreta",
      "en": "Misconfiguration",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Repositórios públicos",
      "en": "Public repositories",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     },
     {
      "t": "Armazenamento de objetos público",
      "en": "Public object storage",
      "p": "ameacas/vulnerabilidades-sistemas-configuracao"
     }
    ]
   },
   {
    "cod": "2.5",
    "titulo": "Dado um cenário, analisar indicadores de atividade maliciosa.",
    "ingles": "Given a scenario, analyze indicators of malicious activity.",
    "itens": [
     {
      "t": "Ataques de malware",
      "en": "Malware attacks",
      "f": [
       {
        "t": "Ransomware (sequestro de dados)",
        "en": "Ransomware",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Cavalo de Troia (trojan)",
        "en": "Trojan",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Verme (worm)",
        "en": "Worm",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Spyware",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Adware",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Vírus",
        "en": "Virus",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Rootkit",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Keylogger (registrador de teclas)",
        "en": "Keylogger",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Bomba lógica",
        "en": "Logic bomb",
        "p": "ameacas/ataques-malware"
       },
       {
        "t": "Malware sem arquivo (fileless)",
        "en": "Fileless malware",
        "p": "ameacas/ataques-malware"
       }
      ],
      "p": "ameacas/ataques-malware"
     },
     {
      "t": "Ataques físicos",
      "en": "Physical attacks",
      "f": [
       {
        "t": "Carona na entrada (tailgating)",
        "en": "Tailgating",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Espiar por cima do ombro (shoulder surfing)",
        "en": "Shoulder surfing",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Clonagem de cartão (skimming)",
        "en": "Skimming",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Arrombamento",
        "en": "Forced entry",
        "p": "ameacas/ataques-fisicos-e-rede"
       }
      ],
      "p": "ameacas/ataques-fisicos-e-rede"
     },
     {
      "t": "Ataques de rede",
      "en": "Network attacks",
      "f": [
       {
        "t": "Negação de serviço distribuída (DDoS)",
        "en": "Distributed denial of service (DDoS)",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Rebaixamento de protocolo (downgrade)",
        "en": "Protocol downgrade",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Não autorizado (rogue)",
        "en": "Rogue",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Interceptação de tráfego (sniffing)",
        "en": "Sniffing",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Falsificação (spoofing)",
        "en": "Spoofing",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "No caminho (on-path)",
        "en": "On-path",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Ataques ao DNS (sistema de nomes de domínio)",
        "en": "Domain Name System (DNS) attacks",
        "p": "ameacas/ataques-fisicos-e-rede"
       },
       {
        "t": "Envenenamento de cache",
        "en": "Cache poisoning",
        "p": "ameacas/ataques-fisicos-e-rede"
       }
      ],
      "p": "ameacas/ataques-fisicos-e-rede"
     },
     {
      "t": "Ataques de engenharia social",
      "en": "Social engineering attacks",
      "f": [
       {
        "t": "Smishing (phishing por SMS)",
        "en": "Smishing",
        "p": "ameacas/ataques-engenharia-social"
       },
       {
        "t": "Vishing (phishing por voz)",
        "en": "Vishing",
        "p": "ameacas/ataques-engenharia-social"
       },
       {
        "t": "Phishing",
        "p": "ameacas/ataques-engenharia-social"
       },
       {
        "t": "Whaling (alvo: executivos)",
        "en": "Whaling",
        "p": "ameacas/ataques-engenharia-social"
       },
       {
        "t": "Spear phishing (phishing direcionado)",
        "en": "Spear phishing",
        "p": "ameacas/ataques-engenharia-social"
       },
       {
        "t": "Quishing (phishing por QR code)",
        "en": "Quishing",
        "p": "ameacas/ataques-engenharia-social"
       },
       {
        "t": "Falsa identidade (impersonation)",
        "en": "Impersonation",
        "p": "ameacas/ataques-engenharia-social"
       },
       {
        "t": "Deepfake",
        "p": "ameacas/ataques-engenharia-social"
       }
      ],
      "p": "ameacas/ataques-engenharia-social"
     },
     {
      "t": "Indicadores de comprometimento",
      "en": "Indicators of compromise",
      "f": [
       {
        "t": "Hash",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Endereço IP (Internet Protocol)",
        "en": "Internet Protocol (IP) address",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Domínio",
        "en": "Domain",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Processos maliciosos",
        "en": "Malicious processes",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Artefatos do sistema de arquivos",
        "en": "File system artifacts",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Carimbo de data e hora (timestamp)",
        "en": "Timestamp",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Manipulação de logs",
        "en": "Log manipulation",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Consumo excessivo de recursos",
        "en": "Excessive resource consumption",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Textos em claro (plaintext)",
        "en": "Plaintext strings",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Bloqueio de conta",
        "en": "Account lockout",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Viagem impossível",
        "en": "Impossible travel",
        "p": "ameacas/ataques-indicadores-comprometimento"
       },
       {
        "t": "Sessões simultâneas",
        "en": "Concurrent sessions",
        "p": "ameacas/ataques-indicadores-comprometimento"
       }
      ],
      "p": "ameacas/ataques-indicadores-comprometimento"
     },
     {
      "t": "Ataques a aplicações",
      "en": "Application attacks",
      "f": [
       {
        "t": "Injeção",
        "en": "Injection",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Estouro de buffer",
        "en": "Buffer overflow",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Repetição (replay)",
        "en": "Replay",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Escalada de privilégios",
        "en": "Privilege escalation",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Falsificação de requisição (forgery)",
        "en": "Forgery",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Travessia de diretórios",
        "en": "Directory traversal",
        "p": "ameacas/ataques-aplicacao-credenciais"
       }
      ],
      "p": "ameacas/ataques-aplicacao-credenciais"
     },
     {
      "t": "Ataques a credenciais",
      "en": "Credential attacks",
      "f": [
       {
        "t": "Pulverização de senhas (password spraying)",
        "en": "Password spraying",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Força bruta",
        "en": "Brute force",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Enumeração de usuários",
        "en": "User enumeration",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Repetição (replay)",
        "en": "Replay",
        "p": "ameacas/ataques-aplicacao-credenciais"
       },
       {
        "t": "Contorno da autenticação multifator (MFA)",
        "en": "Multifactor authentication (MFA) bypass",
        "p": "ameacas/ataques-aplicacao-credenciais"
       }
      ],
      "p": "ameacas/ataques-aplicacao-credenciais"
     }
    ]
   },
   {
    "cod": "2.6",
    "titulo": "Resumir ameaças e vulnerabilidades associadas ao uso de inteligência artificial (IA).",
    "ingles": "Summarize threats and vulnerabilities associated with artificial intelligence (AI) usage.",
    "itens": [
     {
      "t": "Manipulação do modelo",
      "en": "Model manipulation",
      "p": "ameacas/ia-ataques-ao-modelo"
     },
     {
      "t": "Envenenamento (poisoning)",
      "en": "Poisoning",
      "p": "ameacas/ia-ataques-ao-modelo"
     },
     {
      "t": "Injeção de prompt",
      "en": "Prompt injection",
      "p": "ameacas/ia-ataques-ao-modelo"
     },
     {
      "t": "Perda de dados",
      "en": "Data loss",
      "p": "ameacas/ia-riscos-de-uso"
     },
     {
      "t": "Viés",
      "en": "Bias",
      "p": "ameacas/ia-riscos-de-uso"
     },
     {
      "t": "Explicabilidade",
      "en": "Explainability",
      "p": "ameacas/ia-riscos-de-uso"
     },
     {
      "t": "Alucinações",
      "en": "Hallucinations",
      "p": "ameacas/ia-riscos-de-uso"
     },
     {
      "t": "Jailbreak (burlar restrições do modelo)",
      "en": "Jailbreaking",
      "p": "ameacas/ia-ataques-ao-modelo"
     },
     {
      "t": "Evasão",
      "en": "Evasion",
      "p": "ameacas/ia-ataques-ao-modelo"
     },
     {
      "t": "Privacidade",
      "en": "Privacy",
      "p": "ameacas/ia-riscos-de-uso"
     },
     {
      "t": "Considerações éticas",
      "en": "Ethical considerations",
      "p": "ameacas/ia-riscos-de-uso"
     },
     {
      "t": "Sequestro de sessão",
      "en": "Session hijacking",
      "p": "ameacas/ia-ataques-ao-modelo"
     },
     {
      "t": "Execução de código",
      "en": "Code execution",
      "p": "ameacas/ia-ataques-ao-modelo"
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
      "t": "Conceitos de arquitetura e infraestrutura",
      "en": "Architecture and infrastructure concepts",
      "f": [
       {
        "t": "Nuvem",
        "en": "Cloud",
        "f": [
         {
          "t": "Sem servidor (serverless)",
          "en": "Serverless",
          "p": "arquitetura/modelos-nuvem"
         },
         {
          "t": "Multinuvem",
          "en": "Multicloud",
          "p": "arquitetura/modelos-nuvem"
         },
         {
          "t": "Modelos de implantação",
          "en": "Deployment models",
          "f": [
           {
            "t": "Híbrida",
            "en": "Hybrid",
            "p": "arquitetura/modelos-nuvem"
           },
           {
            "t": "Privada",
            "en": "Private",
            "p": "arquitetura/modelos-nuvem"
           },
           {
            "t": "Pública",
            "en": "Public",
            "p": "arquitetura/modelos-nuvem"
           },
           {
            "t": "Comunitária",
            "en": "Community",
            "p": "arquitetura/modelos-nuvem"
           }
          ],
          "p": "arquitetura/modelos-nuvem"
         },
         {
          "t": "Infraestrutura como código (IaC)",
          "en": "Infrastructure as Code (IaC)",
          "p": "arquitetura/iac-microsservicos-ot"
         }
        ],
        "p": "arquitetura/modelos-nuvem"
       },
       {
        "t": "Tecnologia operacional (OT)",
        "en": "OT",
        "p": "arquitetura/iac-microsservicos-ot"
       },
       {
        "t": "Infraestrutura local (on-premises)",
        "en": "On-premises infrastructure",
        "p": "arquitetura/iac-microsservicos-ot"
       },
       {
        "t": "Rede isolada fisicamente (air gap)",
        "en": "Air-gapped network",
        "p": "arquitetura/iac-microsservicos-ot"
       },
       {
        "t": "Microsserviços",
        "en": "Microservices",
        "p": "arquitetura/iac-microsservicos-ot"
       },
       {
        "t": "Segmentação lógica",
        "en": "Logical segmentation",
        "p": "arquitetura/segmentacao"
       },
       {
        "t": "Segmentação física",
        "en": "Physical segmentation",
        "p": "arquitetura/segmentacao"
       }
      ]
     },
     {
      "t": "Considerações técnicas",
      "en": "Technical considerations",
      "f": [
       {
        "t": "Disponibilidade",
        "en": "Availability",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Resiliência",
        "en": "Resilience",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Proprietário × código aberto",
        "en": "Proprietary vs. open source",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Usabilidade",
        "en": "Usability",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Responsabilidade",
        "en": "Responsibility",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Capacidade de processamento",
        "en": "Compute",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Requisitos de energia",
        "en": "Power requirements",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Facilidade de recuperação",
        "en": "Ease of recovery",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       }
      ],
      "p": "arquitetura/consideracoes-tecnicas-negocio"
     },
     {
      "t": "Considerações de negócio",
      "en": "Business considerations",
      "f": [
       {
        "t": "Soberania de dados",
        "en": "Data sovereignty",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Classificação de dados",
        "en": "Data classification",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Custo",
        "en": "Cost",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Propriedade (responsável)",
        "en": "Ownership",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Requisitos ambientais",
        "en": "Environmental requirements",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Escalabilidade",
        "en": "Scalability",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       },
       {
        "t": "Risco",
        "en": "Risk",
        "p": "arquitetura/consideracoes-tecnicas-negocio"
       }
      ],
      "p": "arquitetura/consideracoes-tecnicas-negocio"
     }
    ]
   },
   {
    "cod": "3.2",
    "titulo": "Dado um cenário, gerenciar a arquitetura de segurança para proteger melhor a infraestrutura.",
    "ingles": "Given a scenario, manage the security architecture to best protect the infrastructure.",
    "itens": [
     {
      "t": "Considerações de infraestrutura",
      "en": "Infrastructure considerations",
      "f": [
       {
        "t": "Posicionamento de dispositivos",
        "en": "Device placement",
        "p": "arquitetura/infraestrutura-zonas"
       },
       {
        "t": "Zonas de segurança",
        "en": "Security zones",
        "p": "arquitetura/infraestrutura-zonas"
       },
       {
        "t": "Superfície de ataque",
        "en": "Attack surface",
        "p": "arquitetura/infraestrutura-zonas"
       },
       {
        "t": "Diversidade",
        "en": "Diversity",
        "p": "arquitetura/infraestrutura-zonas"
       }
      ]
     },
     {
      "t": "Arquitetura Zero Trust",
      "en": "Zero Trust architecture",
      "f": [
       {
        "t": "Autenticação de usuários",
        "en": "User authentication",
        "p": "arquitetura/zero-trust-arquitetura"
       },
       {
        "t": "Gerenciamento de dispositivos",
        "en": "Device management",
        "f": [
         {
          "t": "Integridade (saúde) do dispositivo",
          "en": "Health",
          "p": "arquitetura/zero-trust-arquitetura"
         },
         {
          "t": "Inventário",
          "en": "Inventory",
          "p": "arquitetura/zero-trust-arquitetura"
         }
        ],
        "p": "arquitetura/zero-trust-arquitetura"
       },
       {
        "t": "Controle de acesso a aplicações",
        "en": "Application access control",
        "p": "arquitetura/zero-trust-arquitetura"
       }
      ],
      "p": "arquitetura/zero-trust-arquitetura"
     },
     {
      "t": "Comunicação e acesso seguros",
      "en": "Secure communication/access",
      "f": [
       {
        "t": "Rede privada virtual (VPN)",
        "en": "Virtual private network (VPN)",
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Acesso remoto",
        "en": "Remote access",
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Tunelamento",
        "en": "Tunneling",
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Gerenciamento de usuários",
        "en": "User management",
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Acesso de usuários",
        "en": "User access",
        "f": [
         {
          "t": "Menor privilégio",
          "en": "Least privilege",
          "p": "arquitetura/comunicacao-acesso-seguro"
         }
        ],
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Mensagens com criptografia de ponta a ponta",
        "en": "End-to-end encrypted messaging",
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Gerenciamento fora de banda",
        "en": "Out-of-band management",
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Transferência de arquivos",
        "en": "File transfer",
        "p": "arquitetura/comunicacao-acesso-seguro"
       },
       {
        "t": "Borda de serviços de segurança (SSE)",
        "en": "Security Service Edge (SSE)",
        "p": "arquitetura/comunicacao-acesso-seguro"
       }
      ],
      "p": "arquitetura/comunicacao-acesso-seguro"
     },
     {
      "t": "Gerenciamento de identidades",
      "en": "Identity management",
      "f": [
       {
        "t": "Contas de serviço gerenciadas por grupo (gMSAs)",
        "en": "Group Managed Service Accounts (gMSAs)",
        "p": "arquitetura/gestao-identidade"
       },
       {
        "t": "Contas de acesso com menor privilégio",
        "en": "Least privilege access accounts",
        "p": "arquitetura/gestao-identidade"
       },
       {
        "t": "Acúmulo de privilégios (privilege creep)",
        "en": "Privilege creep",
        "p": "arquitetura/gestao-identidade"
       }
      ],
      "p": "arquitetura/gestao-identidade"
     },
     {
      "t": "Modos de falha",
      "en": "Failure modes",
      "p": "arquitetura/infraestrutura-zonas"
     }
    ]
   },
   {
    "cod": "3.3",
    "titulo": "Resumir conceitos e estratégias usados para proteger dados.",
    "ingles": "Summarize concepts and strategies used to protect data.",
    "itens": [
     {
      "t": "Tipos de dados",
      "en": "Data types",
      "f": [
       {
        "t": "Estruturados",
        "en": "Structured",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Não estruturados",
        "en": "Unstructured",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       }
      ],
      "p": "arquitetura/dados-tipos-estados-classificacao"
     },
     {
      "t": "Estados dos dados",
      "en": "Data states",
      "f": [
       {
        "t": "Dados em repouso",
        "en": "Data at rest",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Dados em uso",
        "en": "Data in use",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Dados em trânsito",
        "en": "Data in transit",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       }
      ],
      "p": "arquitetura/dados-tipos-estados-classificacao"
     },
     {
      "t": "Classificações de dados",
      "en": "Data classifications",
      "f": [
       {
        "t": "Sensível",
        "en": "Sensitive",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Secreto",
        "en": "Secret",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Crítico",
        "en": "Critical",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Confidencial",
        "en": "Confidential",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Público",
        "en": "Public",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Ultrassecreto",
        "en": "Top secret",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       },
       {
        "t": "Restrito",
        "en": "Restricted",
        "p": "arquitetura/dados-tipos-estados-classificacao"
       }
      ],
      "p": "arquitetura/dados-tipos-estados-classificacao"
     },
     {
      "t": "Métodos para proteger dados",
      "en": "Methods used to secure data",
      "f": [
       {
        "t": "Mascaramento",
        "en": "Masking",
        "p": "arquitetura/dados-metodos-protecao"
       },
       {
        "t": "Hash",
        "en": "Hashing",
        "p": "arquitetura/dados-metodos-protecao"
       },
       {
        "t": "Filtragem",
        "en": "Filtering",
        "p": "arquitetura/dados-metodos-protecao"
       },
       {
        "t": "Tokenização",
        "en": "Tokenization",
        "p": "arquitetura/dados-metodos-protecao"
       },
       {
        "t": "Criptografia",
        "en": "Encryption",
        "p": "arquitetura/dados-metodos-protecao"
       },
       {
        "t": "Transposição de dados",
        "en": "Data transpose",
        "p": "arquitetura/dados-metodos-protecao"
       },
       {
        "t": "Desidentificação",
        "en": "Deidentification",
        "p": "arquitetura/dados-metodos-protecao"
       },
       {
        "t": "Ofuscação",
        "en": "Obfuscation",
        "p": "arquitetura/dados-metodos-protecao"
       }
      ],
      "p": "arquitetura/dados-metodos-protecao"
     },
     {
      "t": "Papéis na proteção de dados",
      "en": "Data protection roles",
      "f": [
       {
        "t": "Proprietário dos dados",
        "en": "Data owner",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Custodiante dos dados",
        "en": "Data custodian",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Curador dos dados (steward)",
        "en": "Data steward",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Operador dos dados",
        "en": "Data operator",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Controlador dos dados",
        "en": "Data controller",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Suboperador dos dados",
        "en": "Data subprocessor",
        "p": "arquitetura/dados-papeis-manuseio"
       }
      ],
      "p": "arquitetura/dados-papeis-manuseio"
     },
     {
      "t": "Tratamento de dados",
      "en": "Data handling",
      "f": [
       {
        "t": "Estações finais (endpoints)",
        "en": "Endpoints",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Marcação e rotulagem",
        "en": "Marking and labeling",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Cerca geográfica (geofencing)",
        "en": "Geofencing",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Localização dos dados",
        "en": "Data location",
        "p": "arquitetura/dados-papeis-manuseio"
       },
       {
        "t": "Posicionamento dos dados",
        "en": "Data placement",
        "p": "arquitetura/dados-papeis-manuseio"
       }
      ],
      "p": "arquitetura/dados-papeis-manuseio"
     },
     {
      "t": "Ciclo de vida do gerenciamento de dados",
      "en": "Data management life cycle",
      "f": [
       {
        "t": "Criação",
        "en": "Creation",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Gestão",
        "en": "Management",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Distribuição",
        "en": "Distribution",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Retenção",
        "en": "Retention",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Descarte",
        "en": "Disposal",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       }
      ],
      "p": "arquitetura/dados-ciclo-vida-conformidade"
     },
     {
      "t": "Conformidade de dados",
      "en": "Data compliance",
      "f": [
       {
        "t": "Padrões",
        "en": "Standards",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Dados de saúde",
        "en": "Health data",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Informações pessoais",
        "en": "Personal information",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Financeiros",
        "en": "Financial",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Dados de crianças e menores",
        "en": "Child/minor data",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Propriedade intelectual",
        "en": "Intellectual property",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       },
       {
        "t": "Dados jurídicos",
        "en": "Legal data",
        "p": "arquitetura/dados-ciclo-vida-conformidade"
       }
      ],
      "p": "arquitetura/dados-ciclo-vida-conformidade"
     }
    ]
   },
   {
    "cod": "3.4",
    "titulo": "Explicar a importância de resiliência e recuperação na arquitetura de segurança.",
    "ingles": "Explain the importance of resilience and recovery in security architecture.",
    "itens": [
     {
      "t": "Considerações sobre sites (locais)",
      "en": "Site considerations",
      "f": [
       {
        "t": "Quente (hot)",
        "en": "Hot",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Frio (cold)",
        "en": "Cold",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Morno (warm)",
        "en": "Warm",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Ambiental",
        "en": "Environmental",
        "p": "arquitetura/resiliencia-sites-redundancia"
       }
      ],
      "p": "arquitetura/resiliencia-sites-redundancia"
     },
     {
      "t": "Diversidade de plataformas",
      "en": "Platform diversity",
      "f": [
       {
        "t": "Plataforma de fornecedor",
        "en": "Vendor platform",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Hardware",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Virtualização",
        "en": "Virtualization",
        "p": "arquitetura/resiliencia-sites-redundancia"
       }
      ],
      "p": "arquitetura/resiliencia-sites-redundancia"
     },
     {
      "t": "Estratégias e soluções de redundância",
      "en": "Redundancy strategies and solutions",
      "f": [
       {
        "t": "Balanceamento de carga",
        "en": "Load balancing",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Agrupamento (cluster)",
        "en": "Clustering",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Escalonamento automático",
        "en": "Autoscaling",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Alta disponibilidade",
        "en": "High availability",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Sistemas multinuvem",
        "en": "Multicloud systems",
        "p": "arquitetura/resiliencia-sites-redundancia"
       },
       {
        "t": "Energia",
        "en": "Power",
        "f": [
         {
          "t": "Fonte ininterrupta de energia (UPS/nobreak)",
          "en": "Uninterruptible power supply (UPS)",
          "p": "arquitetura/resiliencia-sites-redundancia"
         },
         {
          "t": "Fonte de alimentação redundante (RPS)",
          "en": "Redundant power supply (RPS)",
          "p": "arquitetura/resiliencia-sites-redundancia"
         },
         {
          "t": "Gerador de energia",
          "en": "Power generator",
          "p": "arquitetura/resiliencia-sites-redundancia"
         },
         {
          "t": "Protetor contra surtos",
          "en": "Surge protector",
          "p": "arquitetura/resiliencia-sites-redundancia"
         }
        ],
        "p": "arquitetura/resiliencia-sites-redundancia"
       }
      ],
      "p": "arquitetura/resiliencia-sites-redundancia"
     },
     {
      "t": "Armazenamento",
      "en": "Storage",
      "p": "arquitetura/resiliencia-sites-redundancia"
     },
     {
      "t": "Backups",
      "f": [
       {
        "t": "Retenção",
        "en": "Retention",
        "p": "arquitetura/resiliencia-backups"
       },
       {
        "t": "Imutabilidade",
        "en": "Immutability",
        "p": "arquitetura/resiliencia-backups"
       },
       {
        "t": "Escopo",
        "en": "Scope",
        "p": "arquitetura/resiliencia-backups"
       },
       {
        "t": "Testes de restauração",
        "en": "Restoration testing",
        "p": "arquitetura/resiliencia-backups"
       }
      ],
      "p": "arquitetura/resiliencia-backups"
     },
     {
      "t": "Testes",
      "en": "Testing",
      "f": [
       {
        "t": "Chaveamento para o reserva (failover)",
        "en": "Failover",
        "p": "arquitetura/resiliencia-testes-dr-bc"
       },
       {
        "t": "Simulação",
        "en": "Simulation",
        "p": "arquitetura/resiliencia-testes-dr-bc"
       },
       {
        "t": "Processamento paralelo",
        "en": "Parallel processing",
        "p": "arquitetura/resiliencia-testes-dr-bc"
       }
      ],
      "p": "arquitetura/resiliencia-testes-dr-bc"
     },
     {
      "t": "Recuperação de desastres",
      "en": "Disaster recovery",
      "p": "arquitetura/resiliencia-testes-dr-bc"
     },
     {
      "t": "Continuidade de negócios",
      "en": "Business continuity",
      "p": "arquitetura/resiliencia-testes-dr-bc"
     },
     {
      "t": "Planejamento de capacidade",
      "en": "Capacity planning",
      "p": "arquitetura/resiliencia-testes-dr-bc"
     },
     {
      "t": "Métricas de recuperação",
      "en": "Recovery metrics",
      "f": [
       {
        "t": "Objetivo de tempo de recuperação (RTO)",
        "en": "Recovery time objective (RTO)",
        "p": "arquitetura/resiliencia-metricas"
       },
       {
        "t": "Objetivo de ponto de recuperação (RPO)",
        "en": "Recovery point objective (RPO)",
        "p": "arquitetura/resiliencia-metricas"
       },
       {
        "t": "Tempo médio de reparo (MTTR)",
        "en": "Mean time to repair (MTTR)",
        "p": "arquitetura/resiliencia-metricas"
       },
       {
        "t": "Tempo médio entre falhas (MTBF)",
        "en": "Mean time between failures (MTBF)",
        "p": "arquitetura/resiliencia-metricas"
       }
      ],
      "p": "arquitetura/resiliencia-metricas"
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
      "t": "Segmentação",
      "en": "Segmentation",
      "p": "operacoes/controles-acesso-hardening-sandbox"
     },
     {
      "t": "Controles de acesso",
      "en": "Access controls",
      "p": "operacoes/controles-acesso-hardening-sandbox"
     },
     {
      "t": "Hardening (endurecimento)",
      "en": "Hardening",
      "p": "operacoes/controles-acesso-hardening-sandbox"
     },
     {
      "t": "Sandbox (ambiente isolado)",
      "en": "Sandboxing",
      "p": "operacoes/controles-acesso-hardening-sandbox"
     },
     {
      "t": "Tecnologias de engano e interrupção",
      "en": "Deception and disruption technology",
      "f": [
       {
        "t": "Honeypot",
        "p": "operacoes/controles-engano-monitoramento"
       },
       {
        "t": "Honeynet",
        "p": "operacoes/controles-engano-monitoramento"
       },
       {
        "t": "Honeyfile",
        "p": "operacoes/controles-engano-monitoramento"
       },
       {
        "t": "Honeytoken",
        "p": "operacoes/controles-engano-monitoramento"
       },
       {
        "t": "Conta isca (canary)",
        "en": "Canary account",
        "p": "operacoes/controles-engano-monitoramento"
       }
      ],
      "p": "operacoes/controles-engano-monitoramento"
     },
     {
      "t": "Monitoramento e alertas",
      "en": "Monitoring/alerting",
      "p": "operacoes/controles-engano-monitoramento"
     },
     {
      "t": "Gerenciamento de dispositivos móveis (MDM)",
      "en": "Mobile device management (MDM)",
      "p": "operacoes/controles-endpoint-nac-mdm"
     },
     {
      "t": "Controle de aplicações",
      "en": "Application control",
      "f": [
       {
        "t": "Listas de permissão",
        "en": "Allow lists",
        "p": "operacoes/controles-endpoint-nac-mdm"
       },
       {
        "t": "Listas de bloqueio",
        "en": "Block lists",
        "p": "operacoes/controles-endpoint-nac-mdm"
       }
      ],
      "p": "operacoes/controles-endpoint-nac-mdm"
     },
     {
      "t": "Sistemas de detecção e prevenção de intrusão",
      "en": "Intrusion detection/prevention systems",
      "f": [
       {
        "t": "IDS/IPS de rede (NIDS/NIPS)",
        "en": "Network-based intrusion detection system (NIDS)/Network-based intrusion prevention system (NIPS)",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "IDS/IPS de host (HIDS/HIPS)",
        "en": "Host-based intrusion detection system (HIDS)/Host-based Intrusion prevention system (HIPS)",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "Prevenção de intrusão em redes sem fio (WIPS)",
        "en": "Wireless intrusion prevention system (WIPS)",
        "p": "operacoes/controles-ids-firewall-filtro"
       }
      ],
      "p": "operacoes/controles-ids-firewall-filtro"
     },
     {
      "t": "Firewalls",
      "f": [
       {
        "t": "Limitação de taxa de requisições (rate limiting)",
        "en": "Rate-limiting requests",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "Firewall de aplicações web (WAF)",
        "en": "Web application firewall (WAF)",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "Baseado em regras",
        "en": "Rule-based",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "Gerenciamento unificado de ameaças (UTM)",
        "en": "Unified threat management (UTM)",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "Camada 4 / camada 7",
        "en": "Layer 4/Layer 7",
        "p": "operacoes/controles-ids-firewall-filtro"
       }
      ],
      "p": "operacoes/controles-ids-firewall-filtro"
     },
     {
      "t": "Filtro de conteúdo",
      "en": "Content filter",
      "f": [
       {
        "t": "Prevenção contra perda de dados (DLP)",
        "en": "Data loss prevention (DLP)",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "Baseado em agente",
        "en": "Agent-based",
        "p": "operacoes/controles-ids-firewall-filtro"
       },
       {
        "t": "Proxy centralizado",
        "en": "Centralized proxy",
        "p": "operacoes/controles-ids-firewall-filtro"
       }
      ],
      "p": "operacoes/controles-ids-firewall-filtro"
     },
     {
      "t": "Segurança de endpoints",
      "en": "Endpoint security",
      "f": [
       {
        "t": "Detecção e resposta em endpoints (EDR)",
        "en": "Endpoint detection and response (EDR)",
        "p": "operacoes/controles-endpoint-nac-mdm"
       },
       {
        "t": "Detecção e resposta estendidas (XDR)",
        "en": "Extended detection and response (XDR)",
        "p": "operacoes/controles-endpoint-nac-mdm"
       },
       {
        "t": "Antivírus",
        "en": "Antivirus",
        "p": "operacoes/controles-endpoint-nac-mdm"
       }
      ],
      "p": "operacoes/controles-endpoint-nac-mdm"
     },
     {
      "t": "Controle de acesso à rede (NAC)",
      "en": "Network access control",
      "f": [
       {
        "t": "Portais cativos",
        "en": "Captive portals",
        "p": "operacoes/controles-endpoint-nac-mdm"
       },
       {
        "t": "802.1X",
        "p": "operacoes/controles-endpoint-nac-mdm"
       },
       {
        "t": "Postura e conformidade do endpoint",
        "en": "Endpoint posture/compliance",
        "p": "operacoes/controles-endpoint-nac-mdm"
       }
      ],
      "p": "operacoes/controles-endpoint-nac-mdm"
     },
     {
      "t": "Repositórios",
      "en": "Repositories",
      "f": [
       {
        "t": "Varredura de segredos",
        "en": "Secrets scanning",
        "p": "operacoes/controles-aplicacao-email-so"
       }
      ],
      "p": "operacoes/controles-aplicacao-email-so"
     },
     {
      "t": "Segurança de aplicações",
      "en": "Application security",
      "f": [
       {
        "t": "Validação de entrada",
        "en": "Input validation",
        "p": "operacoes/controles-aplicacao-email-so"
       },
       {
        "t": "Cookies seguros",
        "en": "Secure cookies",
        "p": "operacoes/controles-aplicacao-email-so"
       },
       {
        "t": "Análise estática de código",
        "en": "Static code analysis",
        "p": "operacoes/controles-aplicacao-email-so"
       },
       {
        "t": "Assinatura de código",
        "en": "Code signing",
        "p": "operacoes/controles-aplicacao-email-so"
       }
      ],
      "p": "operacoes/controles-aplicacao-email-so"
     },
     {
      "t": "Segurança de e-mail",
      "en": "Email security",
      "f": [
       {
        "t": "DMARC (autenticação, relatórios e conformidade de mensagens baseada em domínio)",
        "en": "Domain-based Message Authentication, Reporting, and Conformance (DMARC)",
        "p": "operacoes/controles-aplicacao-email-so"
       },
       {
        "t": "SPF (política de remetentes)",
        "en": "Sender Policy Framework (SPF)",
        "p": "operacoes/controles-aplicacao-email-so"
       },
       {
        "t": "DKIM (e-mail identificado por chaves de domínio)",
        "en": "DomainKeys Identified Mail (DKIM)",
        "p": "operacoes/controles-aplicacao-email-so"
       },
       {
        "t": "BIMI (indicadores de marca para identificação de mensagens)",
        "en": "Brand Indicators for Message Identification (BIMI)",
        "p": "operacoes/controles-aplicacao-email-so"
       }
      ],
      "p": "operacoes/controles-aplicacao-email-so"
     },
     {
      "t": "Segurança de sistemas operacionais",
      "en": "Operating systems security",
      "f": [
       {
        "t": "Política de grupo (Group Policy)",
        "en": "Group Policy",
        "p": "operacoes/controles-aplicacao-email-so"
       },
       {
        "t": "Linux com segurança aprimorada (SELinux)",
        "en": "Security-enhanced Linux (SELinux)",
        "p": "operacoes/controles-aplicacao-email-so"
       }
      ],
      "p": "operacoes/controles-aplicacao-email-so"
     }
    ]
   },
   {
    "cod": "4.2",
    "titulo": "Explicar as implicações de segurança do gerenciamento adequado de ativos de hardware, software e dados.",
    "ingles": "Explain the security implications of proper hardware, software, and data asset management.",
    "itens": [
     {
      "t": "Ciclo de vida da gestão de ativos",
      "en": "Asset management life cycle",
      "p": "operacoes/ativos-ciclo-de-vida"
     },
     {
      "t": "Planejamento e definição de escopo",
      "en": "Planning/scoping",
      "p": "operacoes/ativos-ciclo-de-vida"
     },
     {
      "t": "Processo de aquisição e compra",
      "en": "Acquisition/procurement process",
      "p": "operacoes/ativos-ciclo-de-vida"
     },
     {
      "t": "Atribuição e contabilização",
      "en": "Assignment/accounting",
      "p": "operacoes/ativos-ciclo-de-vida"
     },
     {
      "t": "Monitoramento e rastreamento de ativos",
      "en": "Monitoring/asset tracking",
      "p": "operacoes/ativos-ciclo-de-vida"
     },
     {
      "t": "Descarte e desativação",
      "en": "Disposal/decommissioning",
      "p": "operacoes/ativos-ciclo-de-vida"
     }
    ]
   },
   {
    "cod": "4.3",
    "titulo": "Dado um cenário, executar tarefas de gerenciamento de vulnerabilidades.",
    "ingles": "Given a scenario, perform tasks associated with vulnerability management.",
    "itens": [
     {
      "t": "Métodos de identificação",
      "en": "Identification methods",
      "f": [
       {
        "t": "Varredura (scanning)",
        "en": "Scanning",
        "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
       },
       {
        "t": "Gerenciamento de endereços IP (IPAM)",
        "en": "Internet Protocol Address Management (IPAM)",
        "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
       },
       {
        "t": "Gerenciamento da postura de segurança em nuvem (CSPM)",
        "en": "Cloud security posture management (CSPM)",
        "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
       },
       {
        "t": "Revisão de código-fonte",
        "en": "Source code review",
        "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
       }
      ],
      "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
     },
     {
      "t": "Priorização",
      "en": "Prioritization",
      "f": [
       {
        "t": "Avaliação de severidade",
        "en": "Severity assessment",
        "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
       },
       {
        "t": "Revisão de relatório de teste de intrusão",
        "en": "Penetration test report review",
        "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
       }
      ],
      "p": "operacoes/vulnerabilidades-identificacao-priorizacao"
     },
     {
      "t": "Remediação",
      "en": "Remediation",
      "p": "operacoes/vulnerabilidades-remediacao-relatorio"
     },
     {
      "t": "Verificação",
      "en": "Verification",
      "p": "operacoes/vulnerabilidades-remediacao-relatorio"
     },
     {
      "t": "Relatórios",
      "en": "Reporting",
      "f": [
       {
        "t": "Interno",
        "en": "Internal",
        "p": "operacoes/vulnerabilidades-remediacao-relatorio"
       },
       {
        "t": "Externo",
        "en": "External",
        "f": [
         {
          "t": "Programa de recompensas (bug bounty)",
          "en": "Bounty program",
          "p": "operacoes/vulnerabilidades-remediacao-relatorio"
         },
         {
          "t": "Políticas de divulgação responsável",
          "en": "Responsible disclosure policies",
          "p": "operacoes/vulnerabilidades-remediacao-relatorio"
         }
        ],
        "p": "operacoes/vulnerabilidades-remediacao-relatorio"
       }
      ],
      "p": "operacoes/vulnerabilidades-remediacao-relatorio"
     }
    ]
   },
   {
    "cod": "4.4",
    "titulo": "Explicar conceitos e ferramentas de alerta e monitoramento de segurança.",
    "ingles": "Explain security alerting and monitoring concepts and tools.",
    "itens": [
     {
      "t": "Monitoramento de recursos computacionais",
      "en": "Monitoring computing resources",
      "f": [
       {
        "t": "Sistemas",
        "en": "Systems",
        "p": "operacoes/monitoramento-atividades"
       },
       {
        "t": "Aplicação",
        "en": "Application",
        "p": "operacoes/monitoramento-atividades"
       },
       {
        "t": "Infraestrutura",
        "en": "Infrastructure",
        "p": "operacoes/monitoramento-atividades"
       }
      ],
      "p": "operacoes/monitoramento-atividades"
     },
     {
      "t": "Atividades",
      "en": "Activities",
      "f": [
       {
        "t": "Agregação de logs",
        "en": "Log aggregation",
        "p": "operacoes/monitoramento-atividades"
       },
       {
        "t": "Alertas",
        "en": "Alerting",
        "p": "operacoes/monitoramento-atividades"
       },
       {
        "t": "Varredura (scanning)",
        "en": "Scanning",
        "p": "operacoes/monitoramento-atividades"
       },
       {
        "t": "Arquivamento",
        "en": "Archiving",
        "p": "operacoes/monitoramento-atividades"
       },
       {
        "t": "Relatórios",
        "en": "Reporting",
        "p": "operacoes/monitoramento-atividades"
       },
       {
        "t": "Ajuste de alertas",
        "en": "Alert tuning",
        "p": "operacoes/monitoramento-atividades"
       }
      ],
      "p": "operacoes/monitoramento-atividades"
     },
     {
      "t": "Ferramentas",
      "en": "Tools",
      "f": [
       {
        "t": "Benchmarks (referenciais de comparação)",
        "en": "Benchmarks",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Com agente / sem agente",
        "en": "Agents/agentless",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Gerenciamento de eventos e informações de segurança (SIEM)",
        "en": "Security information and event management (SIEM)",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Antivírus",
        "en": "Antivirus",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "DLP",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Scanners de vulnerabilidades",
        "en": "Vulnerability scanners",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Orquestração",
        "en": "Orchestration",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Analisador de pacotes",
        "en": "Packet analyzer",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       }
      ],
      "p": "operacoes/monitoramento-ferramentas-protocolos"
     },
     {
      "t": "Protocolos",
      "en": "Protocols",
      "f": [
       {
        "t": "NetFlow",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Protocolo simples de gerenciamento de rede (SNMP)",
        "en": "Simple Network Management Protocol (SNMP)",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "syslog",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       },
       {
        "t": "Protocolo de automação de conteúdo de segurança (SCAP)",
        "en": "Security Content Automation Protocol (SCAP)",
        "p": "operacoes/monitoramento-ferramentas-protocolos"
       }
      ],
      "p": "operacoes/monitoramento-ferramentas-protocolos"
     },
     {
      "t": "Alertas automatizados",
      "en": "Automated alerts",
      "p": "operacoes/monitoramento-atividades"
     },
     {
      "t": "Espelhamento de portas",
      "en": "Port mirroring",
      "p": "operacoes/monitoramento-ferramentas-protocolos"
     },
     {
      "t": "Painéis (dashboards)",
      "en": "Dashboards",
      "p": "operacoes/monitoramento-ferramentas-protocolos"
     },
     {
      "t": "Sistemas de gerenciamento de rede",
      "en": "Network management systems",
      "p": "operacoes/monitoramento-ferramentas-protocolos"
     }
    ]
   },
   {
    "cod": "4.5",
    "titulo": "Dado um cenário, aplicar conceitos de gerenciamento de identidade e acesso.",
    "ingles": "Given a scenario, apply concepts related to identity and access management.",
    "itens": [
     {
      "t": "Provisionamento e desprovisionamento de contas de usuário",
      "en": "Provisioning/deprovisioning user accounts",
      "p": "operacoes/iam-provisionamento-contas"
     },
     {
      "t": "Atribuição de permissões e suas implicações",
      "en": "Permissions assignments and implications",
      "p": "operacoes/iam-provisionamento-contas"
     },
     {
      "t": "Comprovação de identidade",
      "en": "Identity proofing",
      "p": "operacoes/iam-provisionamento-contas"
     },
     {
      "t": "Federação",
      "en": "Federation",
      "p": "operacoes/iam-federacao-sso"
     },
     {
      "t": "Login único (SSO)",
      "en": "Single sign-on (SSO)",
      "f": [
       {
        "t": "SAML (linguagem de marcação de asserções de segurança)",
        "en": "Security Assertions Markup Language (SAML)",
        "p": "operacoes/iam-federacao-sso"
       },
       {
        "t": "Protocolo leve de acesso a diretórios (LDAP)",
        "en": "Lightweight Directory Access Protocol (LDAP)",
        "p": "operacoes/iam-federacao-sso"
       },
       {
        "t": "Autorização aberta (OAuth)",
        "en": "Open authorization (OAuth)",
        "p": "operacoes/iam-federacao-sso"
       }
      ],
      "p": "operacoes/iam-federacao-sso"
     },
     {
      "t": "Tipos de conta",
      "en": "Account types",
      "f": [
       {
        "t": "Usuário",
        "en": "User",
        "p": "operacoes/iam-provisionamento-contas"
       },
       {
        "t": "Privilegiada",
        "en": "Privileged",
        "f": [
         {
          "t": "Global",
          "p": "operacoes/iam-provisionamento-contas"
         },
         {
          "t": "Local",
          "p": "operacoes/iam-provisionamento-contas"
         }
        ],
        "p": "operacoes/iam-provisionamento-contas"
       },
       {
        "t": "De serviço",
        "en": "Service",
        "p": "operacoes/iam-provisionamento-contas"
       },
       {
        "t": "De terceiros",
        "en": "Third-party",
        "p": "operacoes/iam-provisionamento-contas"
       },
       {
        "t": "Acesso de emergência",
        "en": "Emergency access",
        "p": "operacoes/iam-provisionamento-contas"
       }
      ],
      "p": "operacoes/iam-provisionamento-contas"
     },
     {
      "t": "Autenticação multifator (MFA)",
      "en": "MFA",
      "f": [
       {
        "t": "Token físico (hard token)",
        "en": "Hard token",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       },
       {
        "t": "Token por software (soft token)",
        "en": "Soft token",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       },
       {
        "t": "Biometria",
        "en": "Biometrics",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       },
       {
        "t": "Senha de uso único (OTP)",
        "en": "One-time password (OTP)",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       },
       {
        "t": "Código de backup",
        "en": "Backup code",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       }
      ],
      "p": "operacoes/iam-autenticacao-mfa-senhas"
     },
     {
      "t": "Modelos de controle de acesso",
      "en": "Access control models",
      "f": [
       {
        "t": "Baseado em regras",
        "en": "Rule-based",
        "p": "operacoes/iam-modelos-acesso-revisao"
       },
       {
        "t": "Baseado em papéis",
        "en": "Role-based",
        "p": "operacoes/iam-modelos-acesso-revisao"
       },
       {
        "t": "Baseado em tempo",
        "en": "Time-based",
        "p": "operacoes/iam-modelos-acesso-revisao"
       },
       {
        "t": "Mandatório",
        "en": "Mandatory",
        "p": "operacoes/iam-modelos-acesso-revisao"
       },
       {
        "t": "Discricionário",
        "en": "Discretionary",
        "p": "operacoes/iam-modelos-acesso-revisao"
       },
       {
        "t": "Just-in-time (acesso sob demanda)",
        "en": "Just-in-time",
        "p": "operacoes/iam-modelos-acesso-revisao"
       }
      ],
      "p": "operacoes/iam-modelos-acesso-revisao"
     },
     {
      "t": "Gerenciamento de acesso",
      "en": "Access management",
      "f": [
       {
        "t": "Autenticação",
        "en": "Authentication",
        "p": "operacoes/iam-modelos-acesso-revisao"
       },
       {
        "t": "Políticas",
        "en": "Policies",
        "f": [
         {
          "t": "Lógicas/técnicas",
          "en": "Logical/technical",
          "p": "operacoes/iam-modelos-acesso-revisao"
         },
         {
          "t": "Administrativas/de negócio",
          "en": "Administrative/business",
          "p": "operacoes/iam-modelos-acesso-revisao"
         }
        ],
        "p": "operacoes/iam-modelos-acesso-revisao"
       }
      ],
      "p": "operacoes/iam-modelos-acesso-revisao"
     },
     {
      "t": "Revisão de acessos",
      "en": "Access review",
      "p": "operacoes/iam-modelos-acesso-revisao"
     },
     {
      "t": "Conceitos de senha",
      "en": "Password concepts",
      "f": [
       {
        "t": "Passkey (chave de acesso)",
        "en": "Passkey",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       },
       {
        "t": "Gerenciadores de senhas",
        "en": "Password managers",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       },
       {
        "t": "Sem senha (passwordless)",
        "en": "Passwordless",
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       },
       {
        "t": "Boas práticas de senha",
        "en": "Password best practices",
        "f": [
         {
          "t": "Tamanho",
          "en": "Length",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         },
         {
          "t": "Complexidade",
          "en": "Complexity",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         },
         {
          "t": "Reutilização",
          "en": "Reuse",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         },
         {
          "t": "Expiração",
          "en": "Expiration",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         },
         {
          "t": "Idade da senha",
          "en": "Age",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         },
         {
          "t": "Monitoramento de credenciais comprometidas",
          "en": "Compromised credential monitoring",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         },
         {
          "t": "Auditoria de contas",
          "en": "Account auditing",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         },
         {
          "t": "Relatório de política",
          "en": "Policy report",
          "p": "operacoes/iam-autenticacao-mfa-senhas"
         }
        ],
        "p": "operacoes/iam-autenticacao-mfa-senhas"
       }
      ],
      "p": "operacoes/iam-autenticacao-mfa-senhas"
     }
    ]
   },
   {
    "cod": "4.6",
    "titulo": "Dado um cenário, aplicar soluções de automação e orquestração para proteger as operações.",
    "ingles": "Given a scenario, apply automation and orchestration solutions to secure operations.",
    "itens": [
     {
      "t": "Casos de uso de automação e scripts",
      "en": "Use cases of automation and scripting",
      "f": [
       {
        "t": "Provisionamento de usuários",
        "en": "User provisioning",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Provisionamento de recursos",
        "en": "Resource provisioning",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Gerenciamento do estado desejado",
        "en": "Desired state management",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Detecção de anomalias",
        "en": "Anomaly detection",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Gerenciamento de chamados (tickets)",
        "en": "Ticket management",
        "p": "operacoes/automacao-orquestracao"
       }
      ],
      "p": "operacoes/automacao-orquestracao"
     },
     {
      "t": "Considerações",
      "en": "Considerations",
      "f": [
       {
        "t": "Barreiras de proteção (guardrails)",
        "en": "Guardrails",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Lógica de automação",
        "en": "Automation logic",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Engenharia de processos",
        "en": "Process engineering",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Complexidade",
        "en": "Complexity",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Financeiro",
        "en": "Financial",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Riscos do processo",
        "en": "Process risks",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Implantação",
        "en": "Deployment",
        "p": "operacoes/automacao-orquestracao"
       }
      ],
      "p": "operacoes/automacao-orquestracao"
     },
     {
      "t": "Inteligência artificial (IA)",
      "en": "AI",
      "f": [
       {
        "t": "Capacidades",
        "en": "Capabilities",
        "f": [
         {
          "t": "Agêntica (agentes autônomos)",
          "en": "Agentic",
          "p": "operacoes/automacao-orquestracao"
         },
         {
          "t": "Chatbot",
          "p": "operacoes/automacao-orquestracao"
         },
         {
          "t": "Análise preditiva",
          "en": "Predictive analysis",
          "p": "operacoes/automacao-orquestracao"
         },
         {
          "t": "Linhas de base ampliadas por IA",
          "en": "AI-augmented baselines",
          "p": "operacoes/automacao-orquestracao"
         }
        ],
        "p": "operacoes/automacao-orquestracao"
       }
      ],
      "p": "operacoes/automacao-orquestracao"
     },
     {
      "t": "Resultados esperados",
      "en": "Intended outcomes",
      "f": [
       {
        "t": "Eficiência e economia de tempo",
        "en": "Efficiency/time saving",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Aplicação de linhas de base",
        "en": "Enforcing baselines",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Melhorias contínuas",
        "en": "Continuous improvements",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Ganhos de produtividade",
        "en": "Productivity improvements",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Menos indisponibilidade",
        "en": "Reduced downtime",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Mais proatividade",
        "en": "Increased proactivity",
        "p": "operacoes/automacao-orquestracao"
       }
      ],
      "p": "operacoes/automacao-orquestracao"
     },
     {
      "t": "SecOps (operações de segurança)",
      "en": "SecOps",
      "f": [
       {
        "t": "Integração e entrega contínuas (CI/CD)",
        "en": "Continuous integration and continuous deployment (CI/CD)",
        "p": "operacoes/automacao-orquestracao"
       }
      ],
      "p": "operacoes/automacao-orquestracao"
     },
     {
      "t": "Fluxos de trabalho",
      "en": "Workflows",
      "f": [
       {
        "t": "Automação",
        "en": "Automation",
        "p": "operacoes/automacao-orquestracao"
       },
       {
        "t": "Integrações",
        "en": "Integrations",
        "p": "operacoes/automacao-orquestracao"
       }
      ],
      "p": "operacoes/automacao-orquestracao"
     }
    ]
   },
   {
    "cod": "4.7",
    "titulo": "Resumir conceitos associados às atividades de resposta a incidentes.",
    "ingles": "Summarize concepts associated with incident response activities.",
    "itens": [
     {
      "t": "Preparação",
      "en": "Preparation",
      "f": [
       {
        "t": "Treinamento",
        "en": "Training",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Testes",
        "en": "Testing",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Exercícios de mesa (tabletop)",
        "en": "Tabletop exercises",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Playbooks (roteiros de resposta)",
        "en": "Playbooks",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Simulação",
        "en": "Simulation",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Papéis",
        "en": "Roles",
        "p": "operacoes/incidentes-preparacao-deteccao"
       }
      ],
      "p": "operacoes/incidentes-preparacao-deteccao"
     },
     {
      "t": "Identificação",
      "en": "Identification",
      "f": [
       {
        "t": "Detecção",
        "en": "Detection",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Aviso interno",
        "en": "Internal advisory",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Aviso externo",
        "en": "External advisory",
        "p": "operacoes/incidentes-preparacao-deteccao"
       },
       {
        "t": "Caça a ameaças (threat hunting)",
        "en": "Threat hunting",
        "p": "operacoes/incidentes-preparacao-deteccao"
       }
      ],
      "p": "operacoes/incidentes-preparacao-deteccao"
     },
     {
      "t": "Investigação",
      "en": "Investigation",
      "f": [
       {
        "t": "Forense digital",
        "en": "Digital forensics",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "Cadeia de custódia",
        "en": "Chain of custody",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "E-discovery (descoberta eletrônica)",
        "en": "E-discovery",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "Preservação",
        "en": "Preservation",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       }
      ],
      "p": "operacoes/incidentes-contencao-recuperacao-pos"
     },
     {
      "t": "Contenção",
      "en": "Containment",
      "f": [
       {
        "t": "Quarentena e isolamento",
        "en": "Quarantine/isolation",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       }
      ],
      "p": "operacoes/incidentes-contencao-recuperacao-pos"
     },
     {
      "t": "Negociação",
      "en": "Negotiation",
      "p": "operacoes/incidentes-contencao-recuperacao-pos"
     },
     {
      "t": "Erradicação e recuperação",
      "en": "Eradication/recovery",
      "p": "operacoes/incidentes-contencao-recuperacao-pos"
     },
     {
      "t": "Notificação e comunicação externa",
      "en": "Notification/external reporting",
      "f": [
       {
        "t": "Partes interessadas",
        "en": "Stakeholders",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "Clientes",
        "en": "Customers",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "Autoridades policiais",
        "en": "Law enforcement",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "Obrigatória por lei ou contrato",
        "en": "Mandatory",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       }
      ],
      "p": "operacoes/incidentes-contencao-recuperacao-pos"
     },
     {
      "t": "Pós-incidente",
      "en": "Post-incident",
      "f": [
       {
        "t": "Lições aprendidas",
        "en": "Lessons learned",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "Análise de causa raiz",
        "en": "Root cause analysis",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       },
       {
        "t": "Relatório pós-incidente (PIR)",
        "en": "Post-incident reporting (PIR)",
        "p": "operacoes/incidentes-contencao-recuperacao-pos"
       }
      ],
      "p": "operacoes/incidentes-contencao-recuperacao-pos"
     }
    ]
   },
   {
    "cod": "4.8",
    "titulo": "Dado um cenário, usar dados, artefatos e fontes para apoiar uma investigação de segurança.",
    "ingles": "Given a scenario, use data, artifacts and sources to support a security investigation.",
    "itens": [
     {
      "t": "Tipos de dados de log e rastreamento",
      "en": "Log and trace data types",
      "f": [
       {
        "t": "Acesso e contabilização",
        "en": "Access and accounting",
        "f": [
         {
          "t": "Lógico",
          "en": "Logical",
          "p": "operacoes/investigacao-logs-fontes"
         },
         {
          "t": "Físico",
          "en": "Physical",
          "p": "operacoes/investigacao-logs-fontes"
         }
        ],
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Dispositivo",
        "en": "Device",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Servidor",
        "en": "Server",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Aplicação",
        "en": "Application",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Autenticação",
        "en": "Authentication",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Comunicação",
        "en": "Communication",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Auditoria",
        "en": "Audit",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Endpoint (estação final)",
        "en": "Endpoint",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Rede",
        "en": "Network",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Metadados",
        "en": "Metadata",
        "p": "operacoes/investigacao-logs-fontes"
       }
      ],
      "p": "operacoes/investigacao-logs-fontes"
     },
     {
      "t": "Fontes de dados",
      "en": "Data sources",
      "f": [
       {
        "t": "Varreduras de vulnerabilidades",
        "en": "Vulnerability scans",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Relatórios automatizados",
        "en": "Automated reports",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "NetFlow / IPFIX (exportação de informações de fluxo IP)",
        "en": "NetFlow/Internet Protocol Flow Information Export (IPFIX)",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Imagens de vigilância",
        "en": "Surveillance footage",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Ferramentas de segurança",
        "en": "Security tools",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Painéis (dashboards)",
        "en": "Dashboards",
        "p": "operacoes/investigacao-logs-fontes"
       },
       {
        "t": "Capturas de pacotes",
        "en": "Packet captures",
        "p": "operacoes/investigacao-logs-fontes"
       }
      ],
      "p": "operacoes/investigacao-logs-fontes"
     },
     {
      "t": "Integridade de arquivos e logs",
      "en": "File/log integrity",
      "p": "operacoes/investigacao-forense-evidencias"
     },
     {
      "t": "Imagem do sistema",
      "en": "System image",
      "f": [
       {
        "t": "Despejo de memória (memory dump)",
        "en": "Memory dump",
        "p": "operacoes/investigacao-forense-evidencias"
       },
       {
        "t": "Cópia bit a bit",
        "en": "Bit-level copy",
        "p": "operacoes/investigacao-forense-evidencias"
       },
       {
        "t": "Snapshot (instantâneo)",
        "en": "Snapshot",
        "p": "operacoes/investigacao-forense-evidencias"
       }
      ],
      "p": "operacoes/investigacao-forense-evidencias"
     },
     {
      "t": "Partes interessadas",
      "en": "Stakeholders",
      "f": [
       {
        "t": "Recursos Humanos (RH)",
        "en": "Human Resources (HR)",
        "p": "operacoes/investigacao-forense-evidencias"
       },
       {
        "t": "Contabilidade",
        "en": "Accounts",
        "p": "operacoes/investigacao-forense-evidencias"
       },
       {
        "t": "Jurídico",
        "en": "Legal",
        "p": "operacoes/investigacao-forense-evidencias"
       }
      ],
      "p": "operacoes/investigacao-forense-evidencias"
     },
     {
      "t": "Técnicas de análise de logs (parsing)",
      "en": "Log-parsing techniques",
      "p": "operacoes/investigacao-logs-fontes"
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
      "t": "Diretrizes",
      "en": "Guidelines",
      "f": [
       {
        "t": "Benchmarks (referenciais de comparação)",
        "en": "Benchmarks"
       },
       {
        "t": "Avisos",
        "en": "Advisories"
       },
       {
        "t": "Guias de implementação",
        "en": "Implementation guides"
       },
       {
        "t": "Arquitetura de referência",
        "en": "Reference architecture"
       }
      ],
      "p": "programa/governanca-diretrizes-padroes-planos"
     },
     {
      "t": "Padrões",
      "en": "Standards",
      "f": [
       {
        "t": "Linhas de base (baselines)",
        "en": "Baselines"
       },
       {
        "t": "Senhas",
        "en": "Passwords"
       },
       {
        "t": "Segurança física",
        "en": "Physical security"
       },
       {
        "t": "Pedido de comentários (RFC)",
        "en": "Request for comments (RFC)"
       },
       {
        "t": "Criptografia",
        "en": "Encryption"
       }
      ],
      "p": "programa/governanca-diretrizes-padroes-planos"
     },
     {
      "t": "Procedimentos",
      "en": "Procedures",
      "f": [
       {
        "t": "Procedimento operacional padrão (POP)",
        "en": "Standard operating procedure (SOP)"
       },
       {
        "t": "Runbooks (manuais operacionais)",
        "en": "Runbooks"
       }
      ],
      "p": "programa/governanca-diretrizes-padroes-planos"
     },
     {
      "t": "Planos",
      "en": "Plans",
      "f": [
       {
        "t": "Continuidade de negócios",
        "en": "Business continuity"
       },
       {
        "t": "Recuperação de desastres",
        "en": "Disaster recovery"
       }
      ],
      "p": "programa/governanca-diretrizes-padroes-planos"
     },
     {
      "t": "Políticas",
      "en": "Policies",
      "f": [
       {
        "t": "Traga seu próprio dispositivo (BYOD)",
        "en": "Bring your own device (BYOD)"
       },
       {
        "t": "Política de uso aceitável (AUP)",
        "en": "Acceptable use policy (AUP)"
       },
       {
        "t": "Mesa limpa (clean desk)",
        "en": "Clean desk"
       },
       {
        "t": "Segurança da informação",
        "en": "Information security"
       },
       {
        "t": "Resposta a incidentes",
        "en": "Incident response"
       },
       {
        "t": "Classificação e retenção de dados",
        "en": "Data classification and retention"
       },
       {
        "t": "Controle de acesso",
        "en": "Access control"
       },
       {
        "t": "Descarte de dados",
        "en": "Data disposal"
       },
       {
        "t": "Divulgação de vulnerabilidades",
        "en": "Vulnerability disclosure"
       },
       {
        "t": "Privacidade",
        "en": "Privacy"
       }
      ],
      "p": "programa/governanca-politicas"
     }
    ]
   },
   {
    "cod": "5.2",
    "titulo": "Explicar o impacto dos processos de gerenciamento de risco na segurança da organização.",
    "ingles": "Explain the impact of risk management processes on the security of the organization.",
    "itens": [
     {
      "t": "Identificação de riscos",
      "en": "Risk identification",
      "f": [
       {
        "t": "Identificação de ativos",
        "en": "Asset identification"
       },
       {
        "t": "Responsabilidade das partes interessadas",
        "en": "Stakeholder ownership"
       }
      ],
      "p": "programa/risco-identificacao-analise"
     },
     {
      "t": "Avaliação de riscos",
      "en": "Risk assessment",
      "f": [
       {
        "t": "Pontuação",
        "en": "Scoring"
       },
       {
        "t": "Categorização",
        "en": "Categorization"
       }
      ],
      "p": "programa/risco-identificacao-analise"
     },
     {
      "t": "Análise de riscos",
      "en": "Risk analysis",
      "f": [
       {
        "t": "Impacto",
        "en": "Impact"
       },
       {
        "t": "Probabilidade",
        "en": "Likelihood/probability"
       },
       {
        "t": "Responsável (owner)",
        "en": "Owner"
       },
       {
        "t": "Mitigações atuais",
        "en": "Current mitigations"
       },
       {
        "t": "Qualitativa × quantitativa",
        "en": "Qualitative vs. quantitative"
       }
      ],
      "p": "programa/risco-identificacao-analise"
     },
     {
      "t": "Registro de riscos",
      "en": "Risk register",
      "f": [
       {
        "t": "Comunicação",
        "en": "Communication"
       },
       {
        "t": "Revisões",
        "en": "Reviews"
       }
      ],
      "p": "programa/risco-tratamento-registro"
     },
     {
      "t": "Tratamento de riscos",
      "en": "Risk treatment",
      "f": [
       {
        "t": "Transferir",
        "en": "Transferring"
       },
       {
        "t": "Aceitar",
        "en": "Accepting"
       },
       {
        "t": "Evitar",
        "en": "Avoiding"
       },
       {
        "t": "Mitigar",
        "en": "Mitigating"
       }
      ],
      "p": "programa/risco-tratamento-registro"
     },
     {
      "t": "Considerações em nível de negócio",
      "en": "Business-level considerations",
      "f": [
       {
        "t": "Análise de impacto nos negócios (BIA)",
        "en": "Business impact analysis"
       },
       {
        "t": "Apetite a risco",
        "en": "Risk appetite"
       },
       {
        "t": "Risco residual",
        "en": "Residual risk"
       },
       {
        "t": "Envolvimento das partes interessadas",
        "en": "Stakeholder involvement"
       },
       {
        "t": "Supervisão da gestão",
        "en": "Management oversight"
       },
       {
        "t": "Regulatório",
        "en": "Regulatory"
       },
       {
        "t": "Jurídico",
        "en": "Legal"
       },
       {
        "t": "Expectativa de perda singular (SLE)",
        "en": "Single loss expectancy (SLE)"
       },
       {
        "t": "Expectativa de perda anualizada (ALE)",
        "en": "Annualized loss expectancy (ALE)"
       },
       {
        "t": "Taxa anualizada de ocorrência (ARO)",
        "en": "Annualized rate of occurrence (ARO)"
       }
      ],
      "p": "programa/risco-tratamento-registro"
     }
    ]
   },
   {
    "cod": "5.3",
    "titulo": "Explicar os processos de avaliação e gestão associados ao risco de terceiros.",
    "ingles": "Explain the assessment and management processes associated with third- party risk.",
    "itens": [
     {
      "t": "Seleção de fornecedores",
      "en": "Vendor selection",
      "f": [
       {
        "t": "Solicitação de proposta (RFP)",
        "en": "Request for proposal (RFP)"
       },
       {
        "t": "Solicitação de informações (RFI)",
        "en": "Request for information (RFI)"
       },
       {
        "t": "Solicitação de cotação (RFQ)",
        "en": "Request for quote (RFQ)"
       },
       {
        "t": "Manifestação de interesse (EOI)",
        "en": "Expression of interest (EOI)"
       },
       {
        "t": "Due diligence (diligência prévia)",
        "en": "Due diligence"
       },
       {
        "t": "Conflito de interesses",
        "en": "Conflict of interest"
       }
      ],
      "p": "programa/terceiros-selecao-acordos"
     },
     {
      "t": "Tipos de acordo",
      "en": "Agreement types",
      "f": [
       {
        "t": "Acordo de nível de serviço (SLA)",
        "en": "Service-level agreement (SLA)"
       },
       {
        "t": "Objetivo de nível de serviço (SLO)",
        "en": "Service-level objective (SLO)"
       },
       {
        "t": "Memorando de entendimento (MOU)",
        "en": "Memorandum of understanding (MOU)"
       },
       {
        "t": "Memorando de acordo (MOA)",
        "en": "Memorandum of agreement (MOA)"
       },
       {
        "t": "Acordo de confidencialidade (NDA)",
        "en": "Non-disclosure agreement (NDA)"
       },
       {
        "t": "Contrato-mestre de serviços (MSA)",
        "en": "Master services agreement (MSA)"
       },
       {
        "t": "Declaração de trabalho (SOW)",
        "en": "Statement of work (SOW)"
       }
      ],
      "p": "programa/terceiros-selecao-acordos"
     },
     {
      "t": "Monitoramento de fornecedores",
      "en": "Vendor monitoring",
      "f": [
       {
        "t": "Direito de auditar",
        "en": "Right to audit"
       },
       {
        "t": "Monitoramento de nível de serviço",
        "en": "Service-level monitoring"
       },
       {
        "t": "Cadastro de fornecedores",
        "en": "Vendor registry"
       },
       {
        "t": "Avaliação de fornecedores",
        "en": "Vendor assessment"
       },
       {
        "t": "Atestado de conformidade",
        "en": "Compliance attestation"
       },
       {
        "t": "Teste de intrusão (pentest)",
        "en": "Penetration testing"
       }
      ],
      "p": "programa/terceiros-monitoramento-restricoes"
     },
     {
      "t": "Limitações e restrições",
      "en": "Limitations/constraints",
      "f": [
       {
        "t": "Limitações de pessoal",
        "en": "Staffing limitations"
       },
       {
        "t": "Disponibilidade de recursos",
        "en": "Resource availability"
       },
       {
        "t": "Ambiente",
        "en": "Environment"
       },
       {
        "t": "Fatores legais e regulatórios",
        "en": "Legal and regulatory factors"
       },
       {
        "t": "Geografia e jurisdição",
        "en": "Geography/jurisdiction"
       },
       {
        "t": "Aspectos financeiros e retorno sobre o investimento (ROI)",
        "en": "Financial/return on investment (ROI)"
       },
       {
        "t": "Dependência de fornecedor (vendor lock-in)",
        "en": "Vendor lock-in"
       },
       {
        "t": "Mecanismos de garantia",
        "en": "Assurance mechanisms"
       }
      ],
      "p": "programa/terceiros-monitoramento-restricoes"
     },
     {
      "t": "Regras de engajamento",
      "en": "Rules of engagement",
      "p": "programa/terceiros-monitoramento-restricoes"
     }
    ]
   },
   {
    "cod": "5.4",
    "titulo": "Resumir elementos de uma conformidade de segurança eficaz.",
    "ingles": "Summarize elements of effective security compliance.",
    "itens": [
     {
      "t": "Treinamento de conformidade",
      "en": "Compliance training",
      "f": [
       {
        "t": "Tratamento de dados",
        "en": "Data handling"
       },
       {
        "t": "Combate à lavagem de dinheiro e ao financiamento do terrorismo (AML/CTF)",
        "en": "Anti-money laundering/counter- terrorism financing (AML/CTF)"
       },
       {
        "t": "Anticorrupção (antissuborno)",
        "en": "Anti-bribery"
       }
      ],
      "p": "programa/conformidade-monitoramento-consequencias"
     },
     {
      "t": "Monitoramento de conformidade",
      "en": "Compliance monitoring",
      "f": [
       {
        "t": "Atestados",
        "en": "Attestations"
       },
       {
        "t": "Ciências formais (acknowledgements)",
        "en": "Acknowledgements"
       }
      ],
      "p": "programa/conformidade-monitoramento-consequencias"
     },
     {
      "t": "Consequências da não conformidade",
      "en": "Consequences of non-compliance",
      "f": [
       {
        "t": "Dano à reputação",
        "en": "Reputational damage"
       },
       {
        "t": "Financeiras",
        "en": "Financial"
       },
       {
        "t": "Legais",
        "en": "Legal"
       },
       {
        "t": "Contratuais",
        "en": "Contractual"
       },
       {
        "t": "Sanções",
        "en": "Sanctions"
       },
       {
        "t": "Perda de licença",
        "en": "Loss of license"
       }
      ],
      "p": "programa/conformidade-monitoramento-consequencias"
     },
     {
      "t": "Privacidade",
      "en": "Privacy",
      "f": [
       {
        "t": "Direito de ser esquecido",
        "en": "Right to be forgotten"
       },
       {
        "t": "Adesão (opt-in) ou recusa (opt-out)",
        "en": "Opt-in or opt-out"
       },
       {
        "t": "Correção de dados",
        "en": "Data correction"
       },
       {
        "t": "Restrições de tratamento",
        "en": "Processing restrictions"
       },
       {
        "t": "Impedimento de tratamento",
        "en": "Processing prevention"
       },
       {
        "t": "Controlador × operador",
        "en": "Controller vs. processor"
       },
       {
        "t": "Propriedade (responsável)",
        "en": "Ownership"
       }
      ],
      "p": "programa/conformidade-privacidade-legal"
     },
     {
      "t": "Conformidade legal",
      "en": "Legal compliance",
      "f": [
       {
        "t": "Retenção legal (legal hold)",
        "en": "Legal hold"
       },
       {
        "t": "Ordens judiciais",
        "en": "Legal orders"
       },
       {
        "t": "Requisitos de retenção de dados",
        "en": "Data retention requirements"
       }
      ],
      "p": "programa/conformidade-privacidade-legal"
     }
    ]
   },
   {
    "cod": "5.5",
    "titulo": "Explicar conceitos associados às atividades de auditoria e avaliação.",
    "ingles": "Explain concepts associated with audit and assessment activities.",
    "itens": [
     {
      "t": "Coleta de dados",
      "en": "Data gathering",
      "f": [
       {
        "t": "Amostragem",
        "en": "Sampling"
       },
       {
        "t": "Questionários e pesquisas",
        "en": "Questionnaires/surveys"
       },
       {
        "t": "Entrevistas",
        "en": "Interviews"
       },
       {
        "t": "Asserção",
        "en": "Assertion"
       },
       {
        "t": "Fontes de referência",
        "en": "Reference sources",
        "f": [
         {
          "t": "MITRE ATT&CK"
         },
         {
          "t": "Cyber Kill Chain"
         },
         {
          "t": "Modelo Diamante de análise de intrusões",
          "en": "Diamond Model of Intrusion Analysis"
         }
        ]
       }
      ],
      "p": "programa/auditoria-coleta-escopo-tipos"
     },
     {
      "t": "Definição de escopo",
      "en": "Scoping",
      "f": [
       {
        "t": "Estatuto de auditoria",
        "en": "Audit charter"
       },
       {
        "t": "Frequência",
        "en": "Frequency"
       }
      ],
      "p": "programa/auditoria-coleta-escopo-tipos"
     },
     {
      "t": "Tipos de trabalho",
      "en": "Engagement types",
      "f": [
       {
        "t": "Análise de lacunas (gap analysis)",
        "en": "Gap analysis"
       },
       {
        "t": "Interno",
        "en": "Internal",
        "f": [
         {
          "t": "Conformidade",
          "en": "Compliance"
         },
         {
          "t": "Comitê de auditoria",
          "en": "Audit committee"
         },
         {
          "t": "Autoavaliações",
          "en": "Self-assessments"
         }
        ]
       },
       {
        "t": "Externo",
        "en": "External",
        "f": [
         {
          "t": "Exames",
          "en": "Examinations"
         },
         {
          "t": "Avaliações",
          "en": "Assessments"
         },
         {
          "t": "Regulatório",
          "en": "Regulatory"
         },
         {
          "t": "Auditorias independentes de terceiros",
          "en": "Independent third-party audits"
         }
        ]
       },
       {
        "t": "Comparação com referenciais (benchmarking)",
        "en": "Benchmarking"
       }
      ],
      "p": "programa/auditoria-coleta-escopo-tipos"
     },
     {
      "t": "Teste de intrusão (pentest)",
      "en": "Penetration testing",
      "f": [
       {
        "t": "Ambiente conhecido",
        "en": "Known environment"
       },
       {
        "t": "Ambiente desconhecido",
        "en": "Unknown environment"
       },
       {
        "t": "Ambiente parcialmente conhecido",
        "en": "Partially known environment"
       },
       {
        "t": "Físico",
        "en": "Physical"
       },
       {
        "t": "Ofensivo",
        "en": "Offensive"
       },
       {
        "t": "Defensivo",
        "en": "Defensive"
       },
       {
        "t": "Integrado",
        "en": "Integrated"
       },
       {
        "t": "Reconhecimento",
        "en": "Reconnaissance",
        "f": [
         {
          "t": "Passivo",
          "en": "Passive"
         },
         {
          "t": "Ativo",
          "en": "Active"
         }
        ]
       }
      ],
      "p": "programa/auditoria-pentest-frameworks"
     },
     {
      "t": "Frameworks e normas",
      "en": "Frameworks and standards",
      "f": [
       {
        "t": "Normas setoriais",
        "en": "Industry-based standards"
       },
       {
        "t": "Normas internacionais",
        "en": "International standards"
       },
       {
        "t": "Normas regionais",
        "en": "Region-specific standards"
       }
      ],
      "p": "programa/auditoria-pentest-frameworks"
     },
     {
      "t": "Testes funcionais",
      "en": "Functional testing",
      "p": "programa/auditoria-pentest-frameworks"
     },
     {
      "t": "Testes comportamentais",
      "en": "Behavioral testing",
      "p": "programa/auditoria-pentest-frameworks"
     }
    ]
   },
   {
    "cod": "5.6",
    "titulo": "Dado um cenário, aplicar conceitos de conscientização de segurança para melhorar a segurança organizacional.",
    "ingles": "Given a scenario, apply security awareness concepts to improve organizational security.",
    "itens": [
     {
      "t": "Tipos de treinamento",
      "en": "Types of training",
      "f": [
       {
        "t": "Inicial/integração",
        "en": "Initial/onboarding"
       },
       {
        "t": "Contínuo",
        "en": "Ongoing"
       },
       {
        "t": "Direcionado",
        "en": "Targeted"
       },
       {
        "t": "Corretivo",
        "en": "Corrective"
       }
      ],
      "p": "programa/conscientizacao-treinamento"
     },
     {
      "t": "Formas de entrega",
      "en": "Delivery mechanisms",
      "f": [
       {
        "t": "Sistema de gestão de aprendizagem (LMS)",
        "en": "Learning management system (LMS)"
       },
       {
        "t": "Portais de autoatendimento",
        "en": "Self-service portals"
       },
       {
        "t": "Individual (um para um)",
        "en": "One-to-one"
       },
       {
        "t": "Coletivo (um para muitos)",
        "en": "One-to-many"
       }
      ],
      "p": "programa/conscientizacao-treinamento"
     },
     {
      "t": "Relato e monitoramento da eficácia",
      "en": "Reporting and monitoring of effectiveness",
      "f": [
       {
        "t": "Métricas",
        "en": "Metrics"
       },
       {
        "t": "Relatórios gerenciais",
        "en": "Managerial reports"
       },
       {
        "t": "Pontuação de risco do comportamento das pessoas",
        "en": "Personnel behavior risk scoring"
       }
      ],
      "p": "programa/conscientizacao-treinamento"
     },
     {
      "t": "Temas comuns de treinamento",
      "en": "Common training topics",
      "f": [
       {
        "t": "Engenharia social",
        "en": "Social engineering"
       },
       {
        "t": "Temas emergentes de segurança",
        "en": "Emerging security topics"
       },
       {
        "t": "Gestão de senhas e credenciais",
        "en": "Password and credential management"
       },
       {
        "t": "Trabalho remoto, teletrabalho e híbrido",
        "en": "Remote work/teleworking/hybrid"
       },
       {
        "t": "BYOD (dispositivos pessoais)",
        "en": "BYOD"
       },
       {
        "t": "Comprometimento de e-mail corporativo (BEC)",
        "en": "Business email compromise (BEC)"
       },
       {
        "t": "Mídias removíveis e cabos",
        "en": "Removable media and cables"
       },
       {
        "t": "Consciência situacional",
        "en": "Situational awareness"
       },
       {
        "t": "Segurança operacional (OPSEC)",
        "en": "Operational security"
       }
      ],
      "p": "programa/conscientizacao-treinamento"
     }
    ]
   }
  ]
 }
];
