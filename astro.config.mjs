// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages: https://maisondev.github.io/seguranca-da-informacao
export default defineConfig({
	site: 'https://maisondev.github.io',
	// Em desenvolvimento o site abre na raiz (localhost:4321/); o prefixo só vale no GitHub Pages.
	base: process.env.NODE_ENV === 'production' ? '/seguranca-da-informacao' : '/',
	prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
	integrations: [
		starlight({
			title: 'Segurança da Informação',
			description:
				'Curadoria de teoria de segurança da informação organizada pela CompTIA Security+ SY0-801 (V8), com foco no que mais cai em concursos.',
			defaultLocale: 'root',
			locales: { root: { label: 'Português', lang: 'pt-BR' } },
			customCss: ['./src/styles/custom.css'],
			components: { PageTitle: './src/components/PageTitle.astro' },
			head: [
				{ tag: 'script', attrs: { src: `${process.env.NODE_ENV === 'production' ? '/seguranca-da-informacao' : ''}/destaque-busca.js`, defer: true } },
				{ tag: 'script', attrs: { src: `${process.env.NODE_ENV === 'production' ? '/seguranca-da-informacao' : ''}/progresso-estudo.js`, defer: true } },
				{ tag: 'script', attrs: { src: `${process.env.NODE_ENV === 'production' ? '/seguranca-da-informacao' : ''}/ouvir.js`, defer: true } },
				{ tag: 'script', content: "try{if(localStorage.getItem('sem-barra-lateral')==='1')document.documentElement.classList.add('sem-barra')}catch(e){}" },
				{ tag: 'script', attrs: { src: `${process.env.NODE_ENV === 'production' ? '/seguranca-da-informacao' : ''}/barra-lateral.js`, defer: true } },
				{ tag: 'script', attrs: { src: `${process.env.NODE_ENV === 'production' ? '/seguranca-da-informacao' : ''}/filtro-extras.js`, defer: true } },
				{
					tag: 'script',
					content: `(function(){var d=document;function i(){if(d.querySelector('.progresso-leitura'))return;var w=d.createElement('div');w.className='progresso-leitura';w.setAttribute('role','progressbar');w.setAttribute('aria-label','Progresso de leitura');w.setAttribute('aria-valuemin','0');w.setAttribute('aria-valuemax','100');var b=d.createElement('div');b.className='progresso-leitura__barra';w.appendChild(b);d.body.appendChild(w);var t=false;function u(){t=false;var e=d.documentElement,m=e.scrollHeight-e.clientHeight,p=m>0?Math.min(1,Math.max(0,e.scrollTop/m)):0;b.style.transform='scaleX('+p+')';w.setAttribute('aria-valuenow',Math.round(p*100))}function r(){if(!t){t=true;requestAnimationFrame(u)}}addEventListener('scroll',r,{passive:true});addEventListener('resize',r);u()}if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',i);else i()})();`,
				},
			],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/maisondev/seguranca-da-informacao' },
			],
			sidebar: [
				{
					label: '1. Conceitos Gerais de Segurança',
					items: [
						{ label: 'Visão geral e trilha de estudo', slug: 'fundamentos' },
						{
							label: '1.1 Conceitos e controles',
							items: [
								{ label: '1. Defesa em profundidade', slug: 'fundamentos/defesa-em-profundidade' },
								{ label: '2. O que é segurança da informação', slug: 'fundamentos/o-que-e-seguranca-da-informacao', attrs: { 'data-extra': 'true' }, badge: { text: 'Extra', variant: 'tip' } },
								{ label: '3. Tríade CID', slug: 'fundamentos/cia' },
								{ label: '4. Hexagrama Parkeriano', slug: 'fundamentos/hexagrama-parkeriano', attrs: { 'data-extra': 'true' }, badge: { text: 'Extra', variant: 'tip' } },
								{ label: '5. AAA', slug: 'fundamentos/aaa' },
								{ label: '6. Não repúdio', slug: 'fundamentos/nao-repudio' },
								{ label: '7. Menor privilégio', slug: 'fundamentos/menor-privilegio' },
								{ label: '8. Zero Trust', slug: 'fundamentos/zero-trust' },
								{ label: '9. Categorias e tipos de controles', slug: 'fundamentos/controles' },
							],
						},
						{
							label: '1.2 Gerenciamento de mudanças',
							items: [
								{ label: '1. Visão geral, CAB e aprovação', slug: 'fundamentos/mudancas-visao-geral' },
								{ label: '2. O processo de mudança', slug: 'fundamentos/mudancas-processo' },
								{ label: '3. Implicações técnicas', slug: 'fundamentos/mudancas-implicacoes-tecnicas' },
								{ label: '4. Documentação e controle de versão', slug: 'fundamentos/mudancas-documentacao' },
							],
						},
						{
							label: '1.3 Soluções criptográficas',
							items: [
								{ label: '1. Fundamentos da criptografia', slug: 'fundamentos/cripto-fundamentos' },
								{ label: '2. Algoritmos e tamanho de chave', slug: 'fundamentos/cripto-algoritmos-chaves' },
								{ label: '3. Hash, salting e ofuscação', slug: 'fundamentos/cripto-hash-salting-ofuscacao' },
								{ label: '4. Assinatura digital', slug: 'fundamentos/cripto-assinatura-digital' },
								{ label: '5. PKI e certificados', slug: 'fundamentos/cripto-pki-certificados' },
								{ label: '6. Mensagem de ponta a ponta', slug: 'fundamentos/cripto-ponta-a-ponta' },
								{ label: '7. Gestão de chaves e ferramentas', slug: 'fundamentos/cripto-gestao-chaves' },
								{ label: '8. Níveis e transporte', slug: 'fundamentos/cripto-niveis-transporte' },
							],
						},
					],
				},
				{
					label: '2. Ameaças, Vulnerabilidades e Ataques',
					items: [
						{
							label: '2.1 Ameaças e vulnerabilidades',
							items: [
								{ label: '1. Ameaças: risco, inteligência e ciclo de vida', slug: 'ameacas/ameacas-probabilidade-inteligencia' },
								{ label: '2. Vulnerabilidades: CVE, CVSS e priorização', slug: 'ameacas/vulnerabilidades-pontuacao' },
							],
						},
						{
							label: '2.2 Atores e motivações',
							items: [
								{ label: '1. Atores de ameaça e atributos', slug: 'ameacas/atores-de-ameaca' },
								{ label: '2. Motivações', slug: 'ameacas/motivacoes' },
							],
						},
						{
							label: '2.3 Vetores de ameaça',
							items: [
								{ label: '1. Mensagem, imagem e anexo', slug: 'ameacas/vetores-mensagem-imagem-anexo' },
								{ label: '2. Navegador, rede, acesso remoto e endpoint', slug: 'ameacas/vetores-navegador-rede-acesso-endpoint' },
								{ label: '3. Cadeia de suprimentos, mídia e pessoas', slug: 'ameacas/vetores-cadeia-midia-humano' },
								{ label: '4. IoT, OT, físico e sinal', slug: 'ameacas/vetores-iot-ot-fisico-sinal' },
							],
						},
						{
							label: '2.4 Tipos de vulnerabilidade',
							items: [
								{ label: '1. Sistemas fora de gestão e configuração', slug: 'ameacas/vulnerabilidades-sistemas-configuracao' },
								{ label: '2. Aplicação, código, SO, virtualização e dia zero', slug: 'ameacas/vulnerabilidades-aplicacao-codigo-so' },
								{ label: '3. Criptografia, credenciais e identidade', slug: 'ameacas/vulnerabilidades-cripto-credenciais-identidade' },
								{ label: '4. Sem fio, móveis e LLM', slug: 'ameacas/vulnerabilidades-semfio-movel-llm' },
							],
						},
						{
							label: '2.5 Ataques e indicadores',
							items: [
								{ label: '1. Malware', slug: 'ameacas/ataques-malware' },
								{ label: '2. Engenharia social', slug: 'ameacas/ataques-engenharia-social' },
								{ label: '3. Ataques físicos e de rede', slug: 'ameacas/ataques-fisicos-e-rede' },
								{ label: '4. Indicadores de comprometimento', slug: 'ameacas/ataques-indicadores-comprometimento' },
								{ label: '5. Aplicações e credenciais', slug: 'ameacas/ataques-aplicacao-credenciais' },
							],
						},
						{
							label: '2.6 Inteligência artificial',
							items: [
								{ label: '1. Ataques ao modelo e ao seu uso', slug: 'ameacas/ia-ataques-ao-modelo' },
								{ label: '2. Riscos de uso', slug: 'ameacas/ia-riscos-de-uso' },
							],
						},
					],
				},
				{
					label: '3. Arquitetura de Segurança',
					items: [
						{
							label: '3.1 Modelos de arquitetura',
							items: [
								{ label: '1. Nuvem, serviço e implantação', slug: 'arquitetura/modelos-nuvem' },
								{ label: '2. IaC, microsserviços e OT', slug: 'arquitetura/iac-microsservicos-ot' },
								{ label: '3. Segmentação de rede', slug: 'arquitetura/segmentacao' },
								{ label: '4. Considerações técnicas e de negócio', slug: 'arquitetura/consideracoes-tecnicas-negocio' },
							],
						},
						{
							label: '3.2 Proteção da infraestrutura',
							items: [
								{ label: '1. Infraestrutura, zonas e modos de falha', slug: 'arquitetura/infraestrutura-zonas' },
								{ label: '2. Zero Trust na arquitetura', slug: 'arquitetura/zero-trust-arquitetura' },
								{ label: '3. Comunicação e acesso seguros', slug: 'arquitetura/comunicacao-acesso-seguro' },
								{ label: '4. Gestão de identidade', slug: 'arquitetura/gestao-identidade' },
							],
						},
						{
							label: '3.3 Proteção de dados',
							items: [
								{ label: '1. Tipos, estados e classificação', slug: 'arquitetura/dados-tipos-estados-classificacao' },
								{ label: '2. Métodos de proteção', slug: 'arquitetura/dados-metodos-protecao' },
								{ label: '3. Papéis e manuseio', slug: 'arquitetura/dados-papeis-manuseio' },
								{ label: '4. Ciclo de vida e conformidade', slug: 'arquitetura/dados-ciclo-vida-conformidade' },
							],
						},
						{
							label: '3.4 Resiliência e recuperação',
							items: [
								{ label: '1. Sites, redundância, RAID e energia', slug: 'arquitetura/resiliencia-sites-redundancia' },
								{ label: '2. Backups', slug: 'arquitetura/resiliencia-backups' },
								{ label: '3. Testes, DR, BC e capacidade', slug: 'arquitetura/resiliencia-testes-dr-bc' },
								{ label: '4. Métricas: RTO, RPO, MTTR, MTBF', slug: 'arquitetura/resiliencia-metricas' },
							],
						},
					],
				},
				{
					label: '4. Operações de Segurança',
					items: [
						{
							label: '4.1 Controles de mitigação',
							items: [
								{ label: '1. Acesso, hardening e sandbox', slug: 'operacoes/controles-acesso-hardening-sandbox' },
								{ label: '2. Engano e monitoramento', slug: 'operacoes/controles-engano-monitoramento' },
								{ label: '3. IDS/IPS, firewalls e DLP', slug: 'operacoes/controles-ids-firewall-filtro' },
								{ label: '4. Endpoints, MDM e NAC', slug: 'operacoes/controles-endpoint-nac-mdm' },
								{ label: '5. Aplicações, e-mail e SO', slug: 'operacoes/controles-aplicacao-email-so' },
							],
						},
						{
							label: '4.2 Gestão de ativos',
							items: [{ label: '1. Ciclo de vida dos ativos', slug: 'operacoes/ativos-ciclo-de-vida' }],
						},
						{
							label: '4.3 Gestão de vulnerabilidades',
							items: [
								{ label: '1. Identificação e priorização', slug: 'operacoes/vulnerabilidades-identificacao-priorizacao' },
								{ label: '2. Remediação, verificação e relatórios', slug: 'operacoes/vulnerabilidades-remediacao-relatorio' },
							],
						},
{
					label: '4.4 Monitoramento e alertas',
					items: [
						{ label: '1. Recursos, logs e alertas', slug: 'operacoes/monitoramento-atividades' },
						{ label: '2. SIEM, protocolos e ferramentas', slug: 'operacoes/monitoramento-ferramentas-protocolos' },
					],
				},
{
					label: '4.5 Identidade e acesso',
					items: [
						{ label: '1. Identidade, provisionamento e contas', slug: 'operacoes/iam-provisionamento-contas' },
						{ label: '2. Autenticação, MFA e senhas', slug: 'operacoes/iam-autenticacao-mfa-senhas' },
						{ label: '3. Federação e SSO', slug: 'operacoes/iam-federacao-sso' },
						{ label: '4. Modelos de acesso e revisão', slug: 'operacoes/iam-modelos-acesso-revisao' },
					],
				},
{
					label: '4.6 Automação e orquestração',
					items: [{ label: '1. Automação, orquestração e SecOps', slug: 'operacoes/automacao-orquestracao' }],
				},
				{
					label: '4.7 Resposta a incidentes',
					items: [
						{ label: '1. Preparação e identificação', slug: 'operacoes/incidentes-preparacao-deteccao' },
						{ label: '2. Investigação, contenção e pós-incidente', slug: 'operacoes/incidentes-contencao-recuperacao-pos' },
					],
				},
				{
					label: '4.8 Investigação de segurança',
					items: [
						{ label: '1. Logs, fontes de dados e análise', slug: 'operacoes/investigacao-logs-fontes' },
						{ label: '2. Integridade, imagens e partes interessadas', slug: 'operacoes/investigacao-forense-evidencias' },
					],
				},
					],
				},
				{
					label: '5. Gestão e Supervisão do Programa',
					items: [
						{ label: 'Visão geral do domínio', slug: 'programa' },
						{
							label: '5.1 Governança, risco e conformidade',
							items: [
								{ label: '1. Diretrizes, padrões, procedimentos e planos', slug: 'programa/governanca-diretrizes-padroes-planos' },
								{ label: '2. Políticas', slug: 'programa/governanca-politicas' },
							],
						},
						{
							label: '5.2 Gerenciamento de riscos',
							items: [
								{ label: '1. Identificação, avaliação, análise e cálculo', slug: 'programa/risco-identificacao-analise' },
								{ label: '2. Tratamento, registro e visão de negócio', slug: 'programa/risco-tratamento-registro' },
							],
						},
						{
							label: '5.3 Risco de terceiros',
							items: [
								{ label: '1. Seleção de fornecedores e acordos', slug: 'programa/terceiros-selecao-acordos' },
								{ label: '2. Monitoramento, restrições e engajamento', slug: 'programa/terceiros-monitoramento-restricoes' },
							],
						},
						{
							label: '5.4 Conformidade eficaz',
							items: [
								{ label: '1. Treinamento, monitoramento e consequências', slug: 'programa/conformidade-monitoramento-consequencias' },
								{ label: '2. Privacidade e obrigações legais', slug: 'programa/conformidade-privacidade-legal' },
							],
						},
						{
							label: '5.5 Auditoria e avaliação',
							items: [
								{ label: '1. Coleta, escopo, tipos e comparações', slug: 'programa/auditoria-coleta-escopo-tipos' },
								{ label: '2. Testes de intrusão e referenciais', slug: 'programa/auditoria-pentest-frameworks' },
							],
						},
						{
							label: '5.6 Conscientização de segurança',
							items: [
								{ label: '1. Treinamento, campanhas e métricas', slug: 'programa/conscientizacao-treinamento' },
							],
						},
					],
				},
				{
					label: 'Extras: além da CompTIA',
					items: [
						{ label: 'Visão geral dos extras', slug: 'extras', badge: { text: 'Extra', variant: 'tip' } },
						{
							label: 'E1 ISO/IEC 27000 e família',
							items: [
								{ label: '1. A família: mapa das normas', slug: 'extras/iso-27000-familia', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '2. ISO/IEC 27000: conceitos e termos', slug: 'extras/iso-27000-conceitos', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '3. ISO/IEC 27001: SGSI e certificação', slug: 'extras/iso-27001-sgsi', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '4. 27001: cláusulas 4 a 7', slug: 'extras/iso-27001-clausulas-4-a-7', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '5. 27001: cláusulas 8 a 10', slug: 'extras/iso-27001-clausulas-8-a-10', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '6. 27001: SoA e certificação', slug: 'extras/iso-27001-soa-certificacao', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '7. ISO/IEC 27002: 93 controles', slug: 'extras/iso-27002-controles', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '8. 27002: organizacionais (37)', slug: 'extras/iso-27002-organizacionais', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '9. 27002: pessoas e físicos (22)', slug: 'extras/iso-27002-pessoas-fisicos', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '10. 27002: tecnológicos (34)', slug: 'extras/iso-27002-tecnologicos', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '11. ISO/IEC 27005: o processo', slug: 'extras/iso-27005-processo', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '12. 27005: abordagens e técnicas', slug: 'extras/iso-27005-abordagens-cenarios', badge: { text: 'Extra', variant: 'tip' } },
							],
						},
						{
							label: 'E2 NIST CSF 2.0',
							items: [
								{ label: '1. Funções e categorias', slug: 'extras/nist-csf-funcoes', badge: { text: 'Extra', variant: 'tip' } },
								{ label: '2. Perfis, níveis e como usar', slug: 'extras/nist-csf-perfis-tiers', badge: { text: 'Extra', variant: 'tip' } },
							],
						},
						{
							label: 'E3 ITIL 5 e segurança',
							items: [{ label: '1. ITIL 5 e a segurança da informação', slug: 'extras/itil-seguranca', badge: { text: 'Extra', variant: 'tip' } }],
						},
					],
				},
				{ label: 'Quiz por tema', slug: 'quiz' },
				{ label: 'Como estudar e fazer a prova', slug: 'como-estudar' },
				{ label: 'Autores e fontes de referência', slug: 'autores' },
				{ label: 'Glossário', slug: 'glossario' },
			],
		}),
	],
});
