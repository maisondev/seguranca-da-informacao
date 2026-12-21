// Seções EXTRAS: conteúdo além dos objetivos da CompTIA Security+ SY0-801 (V8).
// Aparecem no sumário (em bloco separado, fora da contagem oficial), na barra lateral e no quiz.
// `cod` é o código do tema no quiz (ver src/data/questoes/extras.mjs); `p` = pasta/slug da página.
export const EXTRAS = [
	{
		cod: 'E1',
		nome: 'ISO/IEC 27000 e família',
		resumo: 'Normas internacionais de gestão da segurança da informação (SGSI), adotadas no Brasil pela ABNT.',
		itens: [
			{ t: 'A família ISO/IEC 27000: mapa das normas', p: 'extras/iso-27000-familia' },
			{ t: 'ISO/IEC 27001: o sistema de gestão (SGSI) e a certificação', p: 'extras/iso-27001-sgsi' },
			{ t: 'ISO/IEC 27002: o catálogo de 93 controles', p: 'extras/iso-27002-controles' },
		],
	},
	{
		cod: 'E2',
		nome: 'NIST Cybersecurity Framework (CSF 2.0)',
		resumo: 'Estrutura voluntária do NIST para organizar, medir e comunicar a gestão de riscos de segurança cibernética.',
		itens: [
			{ t: 'As seis funções e as categorias do CSF 2.0', p: 'extras/nist-csf-funcoes' },
			{ t: 'Perfis, níveis (tiers) e como usar o CSF', p: 'extras/nist-csf-perfis-tiers' },
		],
	},
];
