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
			{ t: 'ISO/IEC 27000: conceitos, termos e fatores de sucesso', p: 'extras/iso-27000-conceitos' },
			{ t: 'ISO/IEC 27001: o sistema de gestão (SGSI) e a certificação', p: 'extras/iso-27001-sgsi' },
			{ t: 'ISO/IEC 27001: cláusulas 4 a 7 (contexto, liderança, planejamento e apoio)', p: 'extras/iso-27001-clausulas-4-a-7' },
			{ t: 'ISO/IEC 27001: cláusulas 8 a 10 (operação, desempenho e melhoria)', p: 'extras/iso-27001-clausulas-8-a-10' },
			{ t: 'ISO/IEC 27001: SoA, plano de tratamento e certificação passo a passo', p: 'extras/iso-27001-soa-certificacao' },
			{ t: 'ISO/IEC 27002: o catálogo de 93 controles', p: 'extras/iso-27002-controles' },
			{ t: 'ISO/IEC 27002: os 37 controles organizacionais', p: 'extras/iso-27002-organizacionais' },
			{ t: 'ISO/IEC 27002: pessoas (8) e físicos (14)', p: 'extras/iso-27002-pessoas-fisicos' },
			{ t: 'ISO/IEC 27002: os 34 controles tecnológicos', p: 'extras/iso-27002-tecnologicos' },
			{ t: 'ISO/IEC 27005: o processo de gestão de riscos', p: 'extras/iso-27005-processo' },
			{ t: 'ISO/IEC 27005: abordagens, cenários e técnicas de análise', p: 'extras/iso-27005-abordagens-cenarios' },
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
	{
		cod: 'E3',
		nome: 'ITIL (Version 5) e segurança',
		resumo: 'Boas práticas de gestão de serviços de TI no que toca à segurança da informação.',
		itens: [{ t: 'ITIL 5: segurança da informação e práticas que a sustentam', p: 'extras/itil-seguranca' }],
	},
];
