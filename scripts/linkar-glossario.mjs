// Linka, em cada página, a PRIMEIRA menção de cada termo do glossário.
// Idempotente: termos já linkados na página são ignorados.
// Uso: npm run glossario (aplica) · npm run glossario:verificar (só confere; sai com erro se faltar link, para o CI)
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';

const RAIZ = new URL('../src/content/docs', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const GLOSSARIO = join(RAIZ, 'glossario.mdx');

// Variantes de escrita de cada termo. cs = diferencia maiúsculas de minúsculas (siglas).
const ALIASES = {
	'iaas-paas-e-saas': { cs: true, v: ['IaaS', 'PaaS', 'SaaS'] },
	serverless: { v: ['serverless'] },
	multicloud: { v: ['multicloud'] },
	'responsabilidade-compartilhada': { v: ['responsabilidade compartilhada'] },
	microsserviços: { v: ['microsserviços', 'microsserviço'] },
	'air-gap': { v: ['air gap', 'air-gapped', 'rede isolada'] },
	'segmentação-de-rede': { v: ['segmentação de rede', 'segmentação'] },
	vlan: { cs: true, v: ['VLAN', 'VLANs'] },
	'sub-rede-protegida-dmz': { v: ['sub-rede protegida', 'DMZ'] },
	ztna: { cs: true, v: ['ZTNA'] },
	'sse-sase-swg-e-casb': { cs: true, v: ['SSE', 'SASE', 'SWG', 'CASB'] },
	gmsa: { cs: true, v: ['gMSA', 'gMSAs'] },
	'privilege-creep': { v: ['privilege creep'] },
	pam: { cs: true, v: ['PAM'] },
	tokenização: { v: ['tokenização', 'token de cartão'] },
	mascaramento: { v: ['mascaramento'] },
	pseudonimização: { v: ['pseudonimização', 'pseudonimizado', 'pseudonimizados'] },
	geofencing: { v: ['geofencing'] },
	'soberania-de-dados': { v: ['soberania de dados', 'soberania'] },
	'hipaa-gdpr-e-pci-dss': { cs: true, v: ['HIPAA', 'GDPR', 'PCI DSS'] },
	'site-quente-morno-e-frio': { v: ['site quente', 'site morno', 'site frio'] },
	ups: { cs: true, v: ['UPS'] },
	'backup-imutável': { v: ['backup imutável', 'backups imutáveis', 'imutabilidade'] },
	'regra-3-2-1': { v: ['regra 3-2-1', '3-2-1'] },
	'rto-e-rpo': { cs: true, v: ['RTO', 'RPO'] },
	'mttr-e-mtbf': { cs: true, v: ['MTTR', 'MTBF'] },
	'recuperação-de-desastres-dr-e-continuidade-de-negócios-bc': { cs: true, v: ['DR', 'BC', 'continuidade de negócios'] },
	'edr-xdr-e-antivírus': { cs: true, v: ['EDR','XDR'] },
	'waf': { cs: true, v: ['WAF'] },
	'honeypot-honeynet-honeyfile-honeytoken-e-conta-canário': { cs: false, v: ['honeypot','honeynet','honeyfile','honeytoken','conta canário'] },
	'sandboxing': { cs: false, v: ['sandbox','sandboxing'] },
	'spf-dkim-dmarc-e-bimi': { cs: true, v: ['SPF','DKIM','DMARC','BIMI'] },
	'8021x-e-nac': { cs: true, v: ['802.1X','NAC'] },
	'hardening': { cs: false, v: ['hardening'] },
	'ipam-e-cspm': { cs: true, v: ['IPAM','CSPM'] },
	'bug-bounty-e-divulgação-responsável': { cs: false, v: ['bug bounty'] },
	'controle-compensatório': { cs: false, v: ['controle compensatório','controles compensatórios'] },
	'sanitização-de-mídias-clear-purge-e-destroy': { cs: false, v: ['sanitização','degaussing','desmagnetização'] },
	'netflow-snmp-e-syslog': { cs: false, v: ['NetFlow','SNMP','syslog','IPFIX'] },
	'espelhamento-de-porta-span': { cs: false, v: ['espelhamento de porta','porta SPAN','port mirroring'] },
	'baseline': { cs: false, v: ['baseline'] },
	'fadiga-de-alertas-e-ajuste-de-alertas': { cs: false, v: ['fadiga de alertas','alert tuning'] },
	'passkey-e-autenticação-sem-senha': { cs: false, v: ['passkey','passkeys','sem senha'] },
	'oauth-oidc-e-ldap': { cs: false, v: ['OAuth','OIDC','OpenID Connect','LDAP','LDAPS'] },
	'contas-órfãs': { cs: false, v: ['conta órfã','contas órfãs'] },
	'laps': { cs: true, v: ['LAPS'] },
	soar: { cs: true, v: ['SOAR'] },
	'deriva-de-configuração-drift': { cs: false, v: ['deriva de configuração','configuration drift','deriva'] },
	ueba: { cs: true, v: ['UEBA'] },
	'scim-e-iga': { cs: true, v: ['SCIM','IGA'] },
	'cicd-e-devsecops': { cs: false, v: ['CI/CD','DevSecOps'] },
	'sast-dast-e-sca': { cs: true, v: ['SAST','DAST','SCA'] },
	'zero-trust': { v: ['Zero Trust', 'zero trust'] },
	lgpd: { cs: true, v: ['LGPD'] },
	dlp: { cs: true, v: ['DLP'] },
	'alucinação-ia': { v: ['alucinações', 'alucinação'] },
	'envenenamento-de-dados': { v: ['envenenamento de dados', 'data poisoning'] },
	'evasão-ia': { v: ['ataque de evasão', 'ataques de evasão'] },
	worm: { v: ['worms', 'worm'] },
	vírus: { v: ['vírus'] },
	'trojan-rat-e-backdoor': { v: ['trojans', 'trojan', 'RAT', 'backdoor'] },
	rootkit: { v: ['rootkits', 'rootkit'] },
	'bomba-lógica': { v: ['bomba lógica', 'logic bomb'] },
	'malware-sem-arquivo-fileless': { v: ['malware sem arquivo', 'fileless'] },
	'dupla-extorsão': { v: ['dupla extorsão'] },
	'spear-phishing-e-whaling': { v: ['spear phishing', 'whaling'] },
	'smishing-vishing-e-quishing': { v: ['smishing', 'vishing', 'quishing'] },
	deepfake: { v: ['deepfakes', 'deepfake'] },
	'bec-business-email-compromise': { cs: true, v: ['BEC'] },
	ddos: { cs: true, v: ['DDoS'] },
	'on-path': { v: ['on-path', 'ataque on-path', 'ataques on-path'] },
	spoofing: { v: ['spoofing'] },
	'envenenamento-de-cache-dns': { v: ['envenenamento de cache', 'cache poisoning'] },
	'indicador-de-comprometimento-ioc': { v: ['indicadores de comprometimento', 'indicador de comprometimento'] },
	'injeção-de-sql': { v: ['injeção de SQL', 'SQL injection'] },
	'password-spraying': { v: ['password spraying'] },
	'estouro-de-buffer': { v: ['estouro de buffer', 'buffer overflow'] },
	'condição-de-corrida-toctou': { v: ['condição de corrida', 'condições de corrida', 'TOCTOU'] },
	'fail-open-e-fail-closed': { v: ['fail open', 'fail closed', 'fail-open', 'fail-closed'] },
	'vm-escape': { v: ['VM escape'] },
	'rogue-device': { v: ['rogue device', 'rogue devices', 'dispositivo não autorizado'] },
	'shadow-it': { v: ['shadow IT', 'TI paralela'] },
	'hardcoded-secret': { v: ['segredos fixos', 'segredo fixo', 'hardcoded secrets', 'hardcoded secret'] },
	'golden-saml': { v: ['Golden SAML'] },
	'provedor-de-identidade-idp': { v: ['provedor de identidade', 'provedores de identidade', 'IdP'] },
	'evil-twin': { v: ['evil twin'] },
	'jailbreak-e-root': { v: ['jailbreak'] },
	'prompt-injection': { v: ['injeção de prompt', 'prompt injection'] },
	'mdm-e-mam': { cs: true, v: ['MDM', 'MAM'] },
	phishing: { v: ['phishing', 'smishing', 'quishing', 'vishing'] },
	macro: { v: ['macros', 'macro'] },
	'token-de-sessão': { v: ['tokens de sessão', 'token de sessão'] },
	'living-off-the-land-lolbins': { v: ['living off the land', 'living-off-the-land', 'LOLBins'] },
	'ataque-à-cadeia-de-suprimentos': { v: ['cadeia de suprimentos'] },
	sbom: { cs: true, v: ['SBOM'] },
	tailgating: { v: ['tailgating'] },
	'vestíbulo-de-acesso': { v: ['vestíbulo de acesso'] },
	'watering-hole': { v: ['watering hole'] },
	iot: { cs: true, v: ['IoT'] },
	'ot-ics-e-scada': { cs: true, v: ['SCADA', 'ICS'] },
	endpoint: { v: ['endpoints', 'endpoint'] },
	vpn: { cs: true, v: ['VPN'] },
	'rdp-e-vnc': { cs: true, v: ['RDP', 'VNC'] },
	cve: { cs: true, v: ['CVEs', 'CVE'] },
	cvss: { cs: true, v: ['CVSS'] },
	'cyber-kill-chain': { v: ['Cyber Kill Chain', 'kill chain'] },
	'dia-zero-zero-day': { v: ['dia zero', 'zero-day'] },
	'feed-de-ameaças': { v: ['feeds de ameaças', 'feed de ameaças', 'threat feeds', 'threat feed'] },
	ioc: { cs: true, v: ['IOCs', 'IOC'] },
	isac: { cs: true, v: ['ISACs', 'ISAC'] },
	kev: { cs: true, v: ['KEV'] },
	nvd: { cs: true, v: ['NVD'] },
	osint: { cs: true, v: ['OSINT'] },
	'ator-de-ameaça': { v: ['atores de ameaça', 'ator de ameaça'] },
	'autoridade-certificadora-ac': { v: ['autoridades certificadoras', 'autoridade certificadora'] },
	'certificado-digital': { v: ['certificados digitais', 'certificado digital'] },
	'criptografia-simétrica-e-assimétrica': { v: ['criptografia simétrica', 'criptografia assimétrica'] },
	'crl-e-ocsp': { cs: true, v: ['CRL', 'OCSP'] },
	csr: { cs: true, v: ['CSR'] },
	hsm: { cs: true, v: ['HSMs', 'HSM'] },
	'key-escrow-custódia-de-chaves': { v: ['key escrow'] },
	pki: { cs: true, v: ['PKI'] },
	salt: { v: ['salting', 'salt'] },
	tpm: { cs: true, v: ['TPM'] },
	acl: { cs: true, v: ['ACLs', 'ACL'] },
	ameaça: { v: ['ameaças', 'ameaça'] },
	'análise-de-impacto': { v: ['análise de impacto'] },
	'assinatura-digital': { v: ['assinaturas digitais', 'assinatura digital'] },
	'atividades-restritas': { v: ['atividades restritas'] },
	ativo: { v: ['ativos'] },
	autenticidade: { v: ['autenticidade'] },
	backup: { v: ['backups', 'backup'] },
	biometria: { v: ['biometria'] },
	cab: { cs: true, v: ['CAB'] },
	'chave-pública-e-chave-privada': { v: ['chave pública', 'chave privada', 'chaves pública e privada'] },
	'classificação-da-informação': { v: ['classificação da informação'] },
	confidencialidade: { v: ['confidencialidade'] },
	'controle-de-acesso': { v: ['controle de acesso'] },
	abac: { cs: true, v: ['ABAC'] },
	'acesso-just-in-time-jit': { v: ['acesso just-in-time', 'just-in-time'] },
	dac: { cs: true, v: ['DAC'] },
	edr: { cs: true, v: ['EDR'] },
	rbac: { cs: true, v: ['RBAC'] },
	siem: { cs: true, v: ['SIEM'] },
	'superfície-de-ataque': { v: ['superfície de ataque'] },
	'trilha-de-auditoria': { v: ['trilha de auditoria'] },
	cmdb: { cs: true, v: ['CMDB'] },
	ecab: { cs: true, v: ['ECAB'] },
	'infraestrutura-como-código-iac': { v: ['infraestrutura como código', 'IaC'] },
	'raio-de-impacto': { v: ['raio de impacto', 'blast radius'] },
	'teste-de-regressão': { v: ['teste de regressão', 'testes de regressão'] },
	'controle-de-versão': { v: ['controle de versão'] },
	criptografia: { v: ['criptografia'] },
	ddos: { cs: true, v: ['DDoS'] },
	dependência: { v: ['dependências', 'dependência'] },
	disponibilidade: { v: ['disponibilidade'] },
	downtime: { v: ['downtime', 'indisponibilidade'] },
	'engenharia-social': { v: ['engenharia social'] },
	'fail-forward': { v: ['fail forward'] },
	failover: { v: ['failover'] },
	firewall: { v: ['firewalls', 'firewall'] },
	hash: { v: ['hash'] },
	'ids-e-ips': { cs: true, v: ['IDS e IPS', 'IDS', 'IPS'] },
	impacto: { v: ['impactos', 'impacto'] },
	incidente: { v: ['incidentes', 'incidente'] },
	integridade: { v: ['integridade'] },
	'janela-de-manutenção': { v: ['janela de manutenção'] },
	'lista-de-permissão-e-lista-de-negação': { v: ['lista de permissão', 'lista de negação', 'allow list', 'deny list'] },
	log: { v: ['logs', 'log'] },
	'man-in-the-middle-mitm': { cs: false, v: ['man-in-the-middle', 'MITM', 'on-path attack', 'ataque no meio'] },
	mfa: { cs: true, v: ['MFA'] },
	microssegmentação: { v: ['microssegmentação'] },
	'movimentação-lateral': { v: ['movimentação lateral'] },
	'necessidade-de-conhecer': { v: ['necessidade de conhecer', 'need to know'] },
	'partes-interessadas': { v: ['partes interessadas', 'stakeholders'] },
	patch: { v: ['patches', 'patch'] },
	'plano-de-retorno-backout': { v: ['plano de retorno', 'backout'] },
	'pop-e-sop': { cs: true, v: ['procedimentos operacionais padrão', 'procedimento operacional padrão', 'SOPs', 'SOP', 'POPs', 'POP'] },
	'proprietário-owner': { v: ['proprietário'] },
	raid: { cs: true, v: ['RAID'] },
	ransomware: { v: ['ransomware'] },
	redundância: { v: ['redundância'] },
	risco: { v: ['riscos', 'risco'] },
	'segregação-de-funções': { v: ['segregação de funções'] },
	'sistema-legado': { v: ['sistemas legados', 'sistema legado'] },
	sniffing: { v: ['sniffing'] },
	token: { v: ['tokens', 'token'] },
	vulnerabilidade: { v: ['vulnerabilidades', 'vulnerabilidade'] },
	// termos acrescentados na ampliação do glossário (21/12/2026)
	'sgsi': { cs: true, v: ["SGSI", "ISMS"] },
	'isoiec-27000-27001-e-27002': { cs: false, v: ["ISO/IEC 27001", "ISO 27001", "ISO/IEC 27002", "ISO 27002", "ISO/IEC 27000", "ISO 27000", "NBR ISO/IEC 27001"] },
	'declaração-de-aplicabilidade-soa': { cs: false, v: ["declaração de aplicabilidade", "Statement of Applicability"] },
	'nist-csf': { cs: true, v: ["NIST CSF", "CSF 2.0", "CSF"] },
	'perfil-e-níveis-tiers-do-csf': { cs: false, v: ["perfil alvo", "perfil atual", "tiers"] },
	'atacante': { cs: false, v: ["atacante", "atacantes", "invasor", "invasores"] },
	'aaa': { cs: true, v: ["AAA"] },
	'aceitação-transferência-mitigação-e-evasão-de-risco': { cs: false, v: ["aceitação de risco", "transferência de risco", "evasão de risco"] },
	'ale-sle-e-aro': { cs: true, v: ["SLE", "ALE", "ARO"] },
	'apetite-e-tolerância-ao-risco': { cs: false, v: ["apetite ao risco", "apetite a risco", "tolerância ao risco", "tolerância a risco", "apetite de risco"] },
	'ameaça-interna': { cs: false, v: ["ameaça interna", "ameaças internas", "insider threat", "ameaça de dentro"] },
	'apt-ameaça-persistente-avançada': { cs: true, v: ["APT", "APTs"] },
	'autenticação': { cs: false, v: ["autenticação"] },
	'autorização': { cs: false, v: ["autorização"] },
	'botnet': { cs: false, v: ["botnet", "botnets"] },
	'cadeia-de-custódia': { cs: false, v: ["cadeia de custódia"] },
	'compliance-conformidade': { cs: false, v: ["conformidade", "compliance"] },
	'credencial': { cs: false, v: ["credencial", "credenciais"] },
	'credential-stuffing': { cs: false, v: ["credential stuffing"] },
	'csrf-e-ssrf': { cs: true, v: ["CSRF", "SSRF"] },
	'dados-em-repouso-em-trânsito-e-em-uso': { cs: false, v: ["dados em repouso", "dados em trânsito", "dados em uso"] },
	'dados-pessoais-e-pii': { cs: false, v: ["dados pessoais", "PII"] },
	'defesa-em-profundidade': { cs: false, v: ["defesa em profundidade", "defense in depth"] },
	'due-diligence': { cs: false, v: ["due diligence"] },
	'escalada-de-privilégios': { cs: false, v: ["escalada de privilégio", "escalada de privilégios", "privilege escalation"] },
	'esteganografia': { cs: false, v: ["esteganografia"] },
	'exploit': { cs: false, v: ["exploit", "exploits"] },
	'força-bruta': { cs: false, v: ["força bruta", "brute force"] },
	'forense-digital': { cs: false, v: ["forense digital", "computação forense", "análise forense"] },
	'governança': { cs: false, v: ["governança"] },
	'hacktivista': { cs: false, v: ["hacktivista", "hacktivistas", "hacktivismo"] },
	'inteligência-de-ameaças': { cs: false, v: ["inteligência de ameaças", "inteligência de ameaça", "threat intelligence"] },
	'ipsec': { cs: false, v: ["IPsec"] },
	'kerberos': { cs: false, v: ["Kerberos"] },
	'malware': { cs: false, v: ["malware", "malwares"] },
	'menor-privilégio': { cs: false, v: ["menor privilégio", "privilégio mínimo", "least privilege"] },
	'mitigação': { cs: false, v: ["mitigação", "mitigações", "mitigar"] },
	'não-repúdio': { cs: false, v: ["não repúdio"] },
	'nuvem-pública-privada-e-híbrida': { cs: false, v: ["nuvem pública", "nuvem privada", "nuvem híbrida"] },
	'ofuscação': { cs: false, v: ["ofuscação", "ofuscado"] },
	'proxy-e-proxy-reverso': { cs: false, v: ["proxy", "proxies", "proxy reverso"] },
	'radius-e-tacacs': { cs: true, v: ["RADIUS", "TACACS+", "TACACS"] },
	'resiliência': { cs: false, v: ["resiliência", "resiliente"] },
	'resposta-a-incidentes': { cs: false, v: ["resposta a incidentes", "resposta a incidente"] },
	'saml-e-sso': { cs: true, v: ["SAML", "SSO"] },
	'sla': { cs: true, v: ["SLA", "SLAs"] },
	'spyware-e-keylogger': { cs: false, v: ["spyware", "keylogger", "keyloggers"] },
	'teste-de-penetração-pentest': { cs: false, v: ["pentest", "pentests", "teste de penetração", "testes de penetração", "penetration test"] },
	'tls-e-https': { cs: true, v: ["TLS", "HTTPS"] },
	'tratamento-de-risco': { cs: false, v: ["tratamento de risco", "tratamento do risco", "tratamento de riscos"] },
	'tríade-cid-cia': { cs: false, v: ["tríade CID", "tríade CIA", "CID"] },
	'vetor-de-ameaça': { cs: false, v: ["vetor de ameaça", "vetores de ameaça", "vetor de ataque", "vetores de ataque"] },
	'xss-cross-site-scripting': { cs: true, v: ["XSS", "cross-site scripting"] },
};

const slugify = (t) =>
	t.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

async function listar(dir) {
	const out = [];
	for (const i of await readdir(dir, { withFileTypes: true })) {
		const p = join(dir, i.name);
		if (i.isDirectory()) out.push(...(await listar(p)));
		else if (/\.mdx?$/.test(i.name)) out.push(p);
	}
	return out;
}

// --- Lê o glossário: âncoras existentes e para quais páginas cada entrada aponta ---
const lerLF = async (f) => (await readFile(f, 'utf8')).replace(/\r\n/g, '\n');
const glossTexto = await lerLF(GLOSSARIO);
const entradas = [...glossTexto.matchAll(/^## (.+)\n([\s\S]*?)(?=\n## |(?![\s\S]))/gm)].map((m) => ({
	titulo: m[1].trim(),
	anchor: slugify(m[1].trim()),
	corpo: m[2],
}));
const ancoras = new Set(entradas.map((e) => e.anchor));
for (const a of Object.keys(ALIASES)) if (!ancoras.has(a)) console.warn(`AVISO: âncora sem entrada no glossário: ${a}`);
const paginasDoTermo = {};
for (const e of entradas) {
	paginasDoTermo[e.anchor] = new Set([...e.corpo.matchAll(/\.\.\/fundamentos\/([a-z0-9-]+)\//g)].map((m) => m[1]));
}

const PROTEGIDO = /(\[[^\]]*\]\([^)]*\)|`[^`]*`|<[^>]+>|https?:\/\/\S+)/g;

function montarRegex(anchor) {
	const { cs, v } = ALIASES[anchor];
	const alt = v.map(esc).join('|');
	return new RegExp(`(?<![\\p{L}\\p{N}_-])(${alt})(?![\\p{L}\\p{N}_-])`, cs ? 'u' : 'iu');
}
const REGEX = Object.fromEntries(Object.keys(ALIASES).map((a) => [a, montarRegex(a)]));

function linkarTexto(texto, usados, pular, hrefDe) {
	const partes = texto.split(PROTEGIDO);
	return partes
		.map((parte, i) => {
			if (i % 2 === 1) return parte; // trecho protegido
			const cand = [];
			for (const anchor of Object.keys(ALIASES)) {
				if (usados.has(anchor) || pular.has(anchor)) continue;
				const m = REGEX[anchor].exec(parte);
				if (m) cand.push({ anchor, ini: m.index, fim: m.index + m[0].length, txt: m[0] });
			}
			cand.sort((a, b) => a.ini - b.ini || b.fim - b.ini - (a.fim - a.ini));
			const aceitos = [];
			let fimAnterior = -1;
			for (const c of cand) {
				if (c.ini >= fimAnterior) {
					aceitos.push(c);
					fimAnterior = c.fim;
				}
			}
			let r = '';
			let pos = 0;
			for (const c of aceitos) {
				r += parte.slice(pos, c.ini) + `[${c.txt}](${hrefDe(c.anchor)})`;
				pos = c.fim;
				usados.add(c.anchor);
			}
			return r + parte.slice(pos);
		})
		.join('');
}

function processar(texto, { hrefDe, pular, usadosIniciais }) {
	const linhas = texto.split('\n');
	const usados = new Set(usadosIniciais);
	let fm = 0;
	let emRef = false;
	let total = 0;
	const saida = linhas.map((linha) => {
		if (linha.trim() === '---' && fm < 2) {
			fm++;
			return linha;
		}
		if (fm < 2) return linha;
		if (emRef) {
			if (linha.trim() === '/>') emRef = false;
			return linha;
		}
		if (/^<Referencias\b/.test(linha) && !/\/>\s*$/.test(linha)) {
			emRef = true;
			return linha;
		}
		if (/^(import |#|<Foco|<Referencias|<Teste pergunta=|<Caixa|<\/|<Diagrama|<Card|<LinkCard|<nav|<Sim|<Nao)/.test(linha.trim())) return linha;
		if (/^\|[\s:|-]+\|$/.test(linha.trim())) return linha;
		const nova = linkarTexto(linha, usados, pular, hrefDe);
		if (nova !== linha) total++;
		return nova;
	});
	return { texto: saida.join('\n'), total };
}

const VERIFICAR = process.argv.includes('--verificar');
let alterados = 0;
for (const arquivo of await listar(RAIZ)) {
	const rel = relative(RAIZ, arquivo).split(sep).join('/');
	if (rel === 'index.mdx') continue; // a home tem o sumário
	const original = await lerLF(arquivo);
	let resultado;

	if (rel === 'glossario.mdx') {
		// Cada entrada: linka a primeira menção de outros termos (âncora local).
		const partes = original.split(/\n(?=## )/);
		const novas = partes.map((bloco) => {
			const m = bloco.match(/^## (.+)\n/);
			if (!m) return bloco;
			const propria = slugify(m[1].trim());
			const usados = new Set([propria]);
			for (const u of bloco.matchAll(/\]\(#([^)]+)\)/g)) usados.add(decodeURIComponent(u[1]));
			const corpoIni = m[0].length;
			const { texto } = processar(`---\n---\n${bloco.slice(corpoIni)}`, {
				hrefDe: (a) => `#${a}`,
				pular: new Set(),
				usadosIniciais: usados,
			});
			return bloco.slice(0, corpoIni) + texto.replace(/^---\n---\n/, '');
		});
		resultado = novas.join('\n');
	} else {
		const slug = rel.replace(/\.mdx?$/, '').split('/').pop();
		const profundidade = rel.replace(/\.mdx?$/, '').replace(/\/index$/, '').split('/').length;
		const prefixo = '../'.repeat(profundidade);
		const usadosIniciais = new Set([...original.matchAll(/glossario\/#([^)\s]+)/g)].map((m) => decodeURIComponent(m[1])));
		const pular = new Set(Object.keys(paginasDoTermo).filter((a) => paginasDoTermo[a].has(slug)));
		({ texto: resultado } = processar(original, {
			hrefDe: (a) => `${prefixo}glossario/#${a}`,
			pular,
			usadosIniciais,
		}));
	}

	if (resultado !== original) {
		if (!VERIFICAR) await writeFile(arquivo, resultado, 'utf8');
		const novos = (resultado.match(/glossario\/#|\]\(#/g) ?? []).length - (original.match(/glossario\/#|\]\(#/g) ?? []).length;
		console.log(`+${novos} links  ${rel}`);
		alterados++;
	}
}
if (VERIFICAR && alterados) {
	console.error(`\n${alterados} arquivo(s) com termos do glossário sem link. Rode: npm run glossario`);
	process.exit(1);
}
console.log(alterados ? `\n${alterados} arquivo(s) atualizado(s).` : 'Nada a alterar.');
