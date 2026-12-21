// Banco de questões. Regras de autoria (validadas por `npm run validar`):
//  - múltipla escolha: 1 certa + 3 erradas, e CADA errada explica POR QUE está errada;
//  - cada distrator é uma confusão real (um conceito parecido, a troca de papéis, o erro comum);
//  - nada de "todas as anteriores"; a certa não pode ser sempre a mais longa;
//  - nível 1 = reconhecer a definição · 2 = aplicar em cenário ou comparar · 3 = pegadinha ou conceitos parecidos.

/** Múltipla escolha. `erradas` = [[texto, porque está errada], ...] */
const mc = (id, tema, nivel, enunciado, certa, erradas, explicacao) => ({
	id,
	tipo: 'mc',
	tema,
	nivel,
	enunciado,
	alternativas: [{ t: certa, ok: true }, ...erradas.map(([t, p]) => ({ t, p }))],
	explicacao,
});

/** Certo ou Errado (estilo Cebraspe). */
const ce = (id, tema, nivel, afirmacao, gabarito, explicacao) => ({
	id,
	tipo: 'ce',
	tema,
	nivel,
	enunciado: afirmacao,
	gabarito,
	explicacao,
});

export const QUESTOES = [
	// ───────── O que é segurança da informação ─────────
	mc(
		'osi-01', 'o-que-e-seguranca-da-informacao', 1,
		'Qual alternativa define corretamente **vulnerabilidade**?',
		'Fraqueza em um ativo ou em um controle que pode ser explorada por uma ameaça.',
		[
			['Agente interno ou externo com potencial de causar dano à organização.', 'Isso descreve a **ameaça**, não a fraqueza explorada.'],
			['Combinação entre a probabilidade de um dano e a sua gravidade.', 'Isso descreve o **risco**.'],
			['Consequência financeira ou operacional quando o problema acontece.', 'Isso descreve o **impacto**.'],
		],
		'Vulnerabilidade é a **fraqueza**. A ameaça a explora, o risco mede a chance e a gravidade, e o impacto é a consequência.',
	),
	ce(
		'osi-02', 'o-que-e-seguranca-da-informacao', 1,
		'Dado, informação e conhecimento são termos equivalentes, que podem ser usados como sinônimos em segurança da informação.',
		false,
		'**Errado.** Dado é um registro bruto; informação é o dado com contexto; conhecimento é a informação interpretada para apoiar uma decisão.',
	),
	mc(
		'osi-03', 'o-que-e-seguranca-da-informacao', 2,
		'Um funcionário descontente copia a base de clientes porque sua conta tem permissões excessivas. Qual alternativa identifica corretamente a ameaça e a vulnerabilidade?',
		'Ameaça: o funcionário descontente. Vulnerabilidade: a permissão excessiva.',
		[
			['Ameaça: a permissão excessiva. Vulnerabilidade: o funcionário descontente.', 'Os papéis estão **invertidos**: a permissão é a fraqueza, e o funcionário é quem pode explorá-la.'],
			['Ameaça: a base de clientes. Vulnerabilidade: a conta do funcionário.', 'A base de clientes é o **ativo** a proteger, e não a ameaça.'],
			['Ameaça: a cópia dos dados. Vulnerabilidade: o descontentamento.', 'A cópia dos dados é o **incidente** que ocorreu, e o descontentamento não é uma fraqueza do sistema.'],
		],
		'A ameaça é quem (ou o que) pode causar o dano. A vulnerabilidade é a fraqueza que torna o dano possível. A base de clientes é o ativo.',
	),
	ce(
		'osi-04', 'o-que-e-seguranca-da-informacao', 2,
		'Quando um controle de segurança é aplicado corretamente, o risco deixa de existir.',
		false,
		'**Errado.** O controle **reduz** o risco, mas sempre sobra um **risco residual**.',
	),
	mc(
		'osi-05', 'o-que-e-seguranca-da-informacao', 3,
		'Uma empresa aplica o *patch* que corrige uma falha conhecida em um servidor. Em relação ao risco desse servidor, é correto afirmar que:',
		'O risco diminui, mas permanece um risco residual.',
		[
			['O risco foi eliminado, pois a vulnerabilidade foi corrigida.', 'O *patch* trata **uma** vulnerabilidade. Outras falhas, desconhecidas ou de configuração, continuam existindo.'],
			['O risco continua igual, pois o *patch* não altera a ameaça.', 'Corrigir a vulnerabilidade **reduz a chance** de a ameaça ter sucesso, mesmo sem mudar a ameaça.'],
			['O risco passa a ser chamado de impacto.', 'São conceitos diferentes: o risco é a possibilidade, e o impacto é a consequência se ele se concretizar.'],
		],
		'Controles reduzem o risco, mas não o zeram. O que resta é o risco residual.',
	),

	// ───────── Tríade CID ─────────
	mc(
		'cia-01', 'cia', 1,
		'Um invasor lê, sem autorização, o prontuário de um paciente. Qual pilar da tríade CID foi violado?',
		'Confidencialidade.',
		[
			['Integridade.', 'Nada foi **alterado**; o dado só foi visto por quem não devia.'],
			['Disponibilidade.', 'O prontuário continuou **acessível** para quem tem direito a ele.'],
			['Não repúdio.', 'Não repúdio trata de impedir que alguém negue uma ação, e não de leitura indevida.'],
		],
		'Confidencialidade é garantir que só quem tem autorização veja a informação.',
	),
	ce(
		'cia-02', 'cia', 1,
		'Calcular o hash de um arquivo impede que outras pessoas leiam o seu conteúdo.',
		false,
		'**Errado.** O hash serve para verificar **integridade**. Para impedir a leitura é preciso criptografar.',
	),
	mc(
		'cia-03', 'cia', 2,
		'Um *ransomware* cifra todos os servidores de uma empresa e exige resgate. Qual pilar é o principal afetado?',
		'Disponibilidade.',
		[
			['Confidencialidade.', 'Só seria afetada se os criminosos também **vazassem** os dados. O ataque central é tornar os dados inacessíveis.'],
			['Autenticidade.', 'Ninguém se passou por outra pessoa; a questão é o acesso aos dados.'],
			['Não repúdio.', 'Não há disputa sobre a autoria de uma ação; o problema é a falta de acesso.'],
		],
		'O objetivo do *ransomware* é impedir o uso dos dados. Por isso o pilar principal é a disponibilidade.',
	),
	mc(
		'cia-04', 'cia', 2,
		'Qual mecanismo contribui diretamente para a **disponibilidade**?',
		'Redundância com *failover*.',
		[
			['Assinatura digital.', 'Contribui para integridade, autenticidade e não repúdio, e não para manter o serviço no ar.'],
			['Criptografia de disco.', 'Protege a **confidencialidade** dos dados armazenados.'],
			['Função de hash.', 'Permite detectar alteração, ou seja, apoia a **integridade**.'],
		],
		'Redundância e *failover* mantêm o serviço funcionando quando um componente falha. É o que sustenta a disponibilidade.',
	),
	ce(
		'cia-05', 'cia', 2,
		'O CID foi criado por um único autor, em um único documento.',
		false,
		'**Errado.** O modelo foi sendo consolidado ao longo de décadas. O Relatório Anderson (1972) e o trabalho de Saltzer e Schroeder (1975) são marcos citados, mas não há autor único.',
	),
	mc(
		'cia-06', 'cia', 2,
		'No Relatório Anderson (1972), a "negação de informação a um usuário autorizado" corresponde a qual pilar atual?',
		'Disponibilidade.',
		[
			['Confidencialidade.', 'A confidencialidade corresponde à **obtenção** de informação por quem não é autorizado.'],
			['Integridade.', 'A integridade corresponde à **falsificação** de informação.'],
			['Autenticidade.', 'Não é um dos três tipos de interferência descritos no relatório.'],
		],
		'As três interferências do relatório correspondem a C (obtenção indevida), I (falsificação) e D (negação de acesso a quem é autorizado).',
	),
	mc(
		'cia-07', 'cia', 3,
		'Qual afirmação sobre **assinatura digital** é correta?',
		'Garante integridade, autenticidade e não repúdio, mas não esconde o conteúdo.',
		[
			['Garante confidencialidade, pois usa um par de chaves.', 'Assinar não é cifrar. Sem criptografia do conteúdo, qualquer um pode lê-lo.'],
			['Garante apenas integridade, como um hash simples.', 'O hash sozinho não identifica o autor. A assinatura acrescenta **autoria** e **não repúdio**.'],
			['Garante disponibilidade, pois replica o documento.', 'Replicação é função de redundância e *backup*, e não da assinatura.'],
		],
		'A assinatura usa a chave privada do autor: prova quem assinou e que o conteúdo não mudou, sem ocultá-lo.',
	),
	ce(
		'cia-08', 'cia', 3,
		'Um arranjo RAID, por replicar dados entre discos, dispensa a necessidade de *backup*.',
		false,
		'**Errado.** O RAID protege contra falha de disco. Se um arquivo é apagado ou cifrado, todos os discos refletem isso, e só o *backup* permite recuperar.',
	),

	// ───────── Hexagrama Parkeriano ─────────
	mc(
		'hex-01', 'hexagrama-parkeriano', 1,
		'Quem propôs o modelo de seis elementos conhecido como Hexagrama Parkeriano?',
		'Donn B. Parker.',
		[
			['Saltzer e Schroeder.', 'Eles organizaram as violações em três categorias, em 1975.'],
			['Bell e LaPadula.', 'Criaram um modelo formal de **confidencialidade**.'],
			['Clark e Wilson.', 'Propuseram uma política de **integridade** para dados comerciais.'],
		],
		'Donn Parker propôs o hexagrama em 1998, no livro *Fighting Computer Crime*.',
	),
	mc(
		'hex-02', 'hexagrama-parkeriano', 2,
		'Quais elementos Parker **acrescentou** à tríade CID?',
		'Posse ou controle, autenticidade e utilidade.',
		[
			['Autenticidade, não repúdio e responsabilização.', 'Não repúdio e responsabilização não são elementos do hexagrama.'],
			['Posse, utilidade e disponibilidade.', 'A disponibilidade **já faz parte** do CID.'],
			['Privacidade, rastreabilidade e resiliência.', 'Termos comuns em segurança, mas não são os acréscimos de Parker.'],
		],
		'O hexagrama soma posse ou controle, autenticidade e utilidade aos três pilares do CID.',
	),
	mc(
		'hex-03', 'hexagrama-parkeriano', 2,
		'Um pendrive com arquivos **cifrados** é roubado. Qual elemento do hexagrama foi perdido, mesmo com a confidencialidade preservada?',
		'Posse ou controle.',
		[
			['Confidencialidade.', 'A criptografia continua impedindo a leitura, então ela foi **preservada**.'],
			['Integridade.', 'Nenhum arquivo foi alterado.'],
			['Autenticidade.', 'Nenhuma informação foi forjada ou falsificada.'],
		],
		'A organização perdeu o controle sobre o suporte da informação, ainda que os dados não possam ser lidos.',
	),
	mc(
		'hex-04', 'hexagrama-parkeriano', 3,
		'Um arquivo está íntegro, disponível no disco e só com o dono, mas a chave de criptografia foi perdida. Qual elemento foi comprometido?',
		'Utilidade.',
		[
			['Confidencialidade.', 'Ninguém não autorizado o lê, então ela está **preservada**.'],
			['Integridade.', 'O arquivo continua inteiro, sem alteração.'],
			['Posse ou controle.', 'O dono **ainda tem** o arquivo; o que ele não consegue é usá-lo.'],
		],
		'O dado existe, mas não serve para o fim pretendido. É a perda de utilidade.',
	),
	ce(
		'hex-05', 'hexagrama-parkeriano', 2,
		'O Hexagrama Parkeriano faz parte dos objetivos oficiais da Security+ SY0-801.',
		false,
		'**Errado.** Nos objetivos oficiais da V8, o foco é o CID. O hexagrama é um complemento de estudo.',
	),

	// ───────── AAA ─────────
	mc(
		'aaa-01', 'aaa', 1,
		'Qual etapa do AAA define **o que** um usuário já identificado pode fazer?',
		'Autorização.',
		[
			['Autenticação.', 'Confirma **quem** é o usuário, e não o que ele pode fazer.'],
			['Contabilização.', 'Registra **o que foi feito**, depois do acesso.'],
			['Não repúdio.', 'Não é uma das três etapas do AAA.'],
		],
		'A ordem é: autenticação (quem é), autorização (o que pode) e contabilização (o que fez).',
	),
	mc(
		'aaa-02', 'aaa', 1,
		'A impressão digital usada para desbloquear um sistema corresponde a qual fator de autenticação?',
		'Algo que você é.',
		[
			['Algo que você sabe.', 'É o fator de **conhecimento**, como a senha.'],
			['Algo que você tem.', 'É o fator de **posse**, como um token.'],
			['Onde você está.', 'É o fator de **localização**.'],
		],
		'Biometria é uma característica da pessoa, por isso é "algo que você é".',
	),
	ce(
		'aaa-03', 'aaa', 2,
		'Usar senha e PIN configura autenticação multifator.',
		false,
		'**Errado.** Ambos são "algo que você sabe". O multifator exige categorias **diferentes**.',
	),
	mc(
		'aaa-04', 'aaa', 2,
		'Um funcionário acessa a VPN com a senha e um código gerado por um aplicativo no celular. Quais fatores foram usados?',
		'Conhecimento e posse.',
		[
			['Conhecimento e característica.', 'Não houve biometria, que seria o fator de característica.'],
			['Posse e localização.', 'A senha é o primeiro fator, e a localização não foi usada.'],
			['Dois fatores de conhecimento.', 'O código vem do aparelho do usuário, que é **posse**, e não conhecimento.'],
		],
		'A senha é algo que se sabe, e o aplicativo no celular é algo que se tem.',
	),
	mc(
		'aaa-05', 'aaa', 2,
		'Qual protocolo cifra **todo o conteúdo** do pacote e separa autenticação, autorização e contabilização?',
		'TACACS+.',
		[
			['RADIUS.', 'Cifra **apenas a senha** e combina autenticação com autorização.'],
			['LDAP.', 'É um protocolo de acesso a diretórios, e não o protocolo de AAA descrito.'],
			['SNMP.', 'É usado para gerenciar e monitorar equipamentos de rede.'],
		],
		'TACACS+ usa TCP, separa os três A e cifra todo o corpo do pacote.',
	),
	mc(
		'aaa-06', 'aaa', 3,
		'Qual item representa a etapa de **contabilização**?',
		'O registro de horário de entrada, de saída e dos recursos acessados.',
		[
			['A verificação de senha e de token no login.', 'É a **autenticação**.'],
			['A atribuição de um perfil de somente leitura.', 'É a **autorização**.'],
			['O bloqueio da conta após cinco tentativas erradas.', 'É um controle de proteção; não registra o uso para auditoria.'],
		],
		'Contabilização é registrar o uso, o que sustenta a auditoria e o não repúdio.',
	),
	ce(
		'aaa-07', 'aaa', 3,
		'O RADIUS cifra todo o conteúdo do pacote, enquanto o TACACS+ cifra apenas a senha.',
		false,
		'**Errado.** É o contrário: o RADIUS cifra apenas a senha, e o TACACS+ cifra todo o corpo do pacote.',
	),

	// ───────── Não repúdio ─────────
	mc(
		'nr-01', 'nao-repudio', 1,
		'Em provas brasileiras, qual termo é usado como sinônimo de *non-repudiation*?',
		'Irretratabilidade.',
		[
			['Autenticidade.', 'Confirma **quem** é o autor, mas não impede que ele negue depois.'],
			['Rastreabilidade.', 'Permite seguir o histórico de uma ação, mas não é o mesmo que impedir a negação da autoria.'],
			['Confidencialidade.', 'É um dos três pilares do CID, e não trata de negar autoria.'],
		],
		'Irretratabilidade é a garantia de que o autor não pode negar o que fez.',
	),
	mc(
		'nr-02', 'nao-repudio', 2,
		'Qual mecanismo sustenta o não repúdio de um documento eletrônico?',
		'Assinatura digital feita com a chave privada do autor.',
		[
			['Hash do documento.', 'Qualquer pessoa pode calcular um hash; ele não identifica quem o gerou.'],
			['Criptografia simétrica com chave compartilhada.', 'Se duas pessoas têm a mesma chave, não dá para provar qual delas agiu.'],
			['Backup do documento.', 'Garante a recuperação, e não a prova de autoria.'],
		],
		'Só a chave privada, que é exclusiva do autor, permite provar a autoria perante terceiros.',
	),
	ce(
		'nr-03', 'nao-repudio', 2,
		'Quando duas pessoas compartilham a mesma conta e senha, o não repúdio das ações realizadas na conta continua assegurado.',
		false,
		'**Errado.** Com credenciais compartilhadas, não é possível provar **qual pessoa** realizou cada ação.',
	),
	mc(
		'nr-04', 'nao-repudio', 3,
		'Qual alternativa distingue corretamente **autenticidade** de **não repúdio**?',
		'A autenticidade confirma quem enviou; o não repúdio impede que o autor negue a autoria depois, perante terceiros.',
		[
			['A autenticidade impede a negação posterior; o não repúdio confirma quem enviou.', 'Os conceitos estão **trocados**.'],
			['São sinônimos, e a diferença é apenas de nomenclatura.', 'São propriedades diferentes, embora a assinatura digital sustente as duas.'],
			['A autenticidade depende de logs; o não repúdio, de criptografia simétrica.', 'O não repúdio depende de assinatura com chave **privada** exclusiva, e a criptografia simétrica não serve.'],
		],
		'Autenticidade responde "quem enviou?". Não repúdio responde "ele pode negar depois?".',
	),
	mc(
		'nr-05', 'nao-repudio', 2,
		'Qual norma instituiu a ICP-Brasil?',
		'Medida Provisória 2.200-2/2001.',
		[
			['Lei 13.709/2018.', 'É a **LGPD**, sobre proteção de dados pessoais.'],
			['Lei 12.965/2014.', 'É o **Marco Civil da Internet**.'],
			['Lei 9.610/1998.', 'É a lei de **direitos autorais**.'],
		],
		'A ICP-Brasil, que dá validade jurídica a documentos assinados digitalmente, foi instituída pela MP 2.200-2/2001.',
	),

	// ───────── Menor privilégio ─────────
	mc(
		'mp-01', 'menor-privilegio', 1,
		'O princípio do **menor privilégio** estabelece que:',
		'Cada usuário ou sistema receba apenas o acesso necessário, pelo tempo necessário.',
		[
			['Todos comecem com acesso total e sejam restringidos depois.', 'É o oposto: o ponto de partida é **negar** e liberar só o necessário.'],
			['Administradores usem sempre uma conta com poderes totais.', 'O administrador também segue o princípio e eleva o acesso só quando precisa.'],
			['O acesso seja negado a todos de forma permanente.', 'O princípio **concede** o necessário; não nega tudo para sempre.'],
		],
		'Menor privilégio é acesso mínimo, necessário à tarefa, e só pelo tempo preciso.',
	),
	ce(
		'mp-02', 'menor-privilegio', 1,
		'O administrador de sistemas deve usar uma conta com poderes totais o tempo todo, para agilizar o trabalho.',
		false,
		'**Errado.** O administrador usa uma conta comum no dia a dia e eleva o acesso apenas quando necessário.',
	),
	mc(
		'mp-03', 'menor-privilegio', 2,
		'Um analista mudou de setor e continua acessando o sistema do setor anterior. Esse problema é conhecido como:',
		'Acúmulo de privilégios (*privilege creep*).',
		[
			['Segregação de funções.', 'É uma **boa prática** (dividir etapas críticas), e não um problema.'],
			['Defesa em profundidade.', 'Trata de usar várias camadas de proteção.'],
			['Zero Trust.', 'É uma arquitetura que verifica cada acesso, e não o nome do problema.'],
		],
		'O acúmulo de privilégios ocorre quando a pessoa troca de função e mantém acessos antigos. Viola o menor privilégio.',
	),
	mc(
		'mp-04', 'menor-privilegio', 2,
		'Uma única pessoa pode iniciar e aprovar a mesma operação financeira. Qual conceito ajuda a evitar essa situação?',
		'Segregação de funções.',
		[
			['Defesa em profundidade.', 'Trata de camadas de proteção, e não de dividir etapas entre pessoas.'],
			['Não repúdio.', 'Impede negar a autoria, mas não impede que uma só pessoa faça tudo.'],
			['Necessidade de conhecer.', 'Limita **quais informações** a pessoa vê, e não quem executa cada etapa.'],
		],
		'A segregação de funções divide as etapas críticas para que ninguém execute sozinho toda a operação.',
	),
	mc(
		'mp-05', 'menor-privilegio', 3,
		'Um gerente tem cargo que permitiria ver todos os projetos, mas acessa apenas aquele que coordena. Qual conceito descreve essa restrição?',
		'Necessidade de conhecer (*need to know*).',
		[
			['Acúmulo de privilégios.', 'É o oposto: seria ter **mais** acessos do que o necessário.'],
			['Menor privilégio, como o único conceito aplicável.', 'O menor privilégio limita **o nível** de acesso (por exemplo, leitura ou escrita). Aqui a restrição é sobre **quais informações**.'],
			['Segregação de funções.', 'Trata de dividir etapas de um processo entre pessoas.'],
		],
		'Menor privilégio limita o quanto, necessidade de conhecer limita o quê, e segregação de funções limita quem faz tudo sozinho.',
	),

	// ───────── Defesa em profundidade ─────────
	mc(
		'dp-01', 'defesa-em-profundidade', 1,
		'A **defesa em profundidade** consiste em:',
		'Usar várias camadas de proteção independentes.',
		[
			['Instalar um único controle muito forte no perímetro.', 'É a abordagem que a defesa em profundidade **rejeita**.'],
			['Negar tudo por padrão e liberar só o necessário.', 'Descreve a lista de permissão e o menor privilégio.'],
			['Verificar continuamente cada acesso, mesmo dentro da rede.', 'Descreve o **Zero Trust**.'],
		],
		'A ideia é que, se uma camada falhar, as outras continuem protegendo.',
	),
	ce(
		'dp-02', 'defesa-em-profundidade', 2,
		'Instalar dois firewalls idênticos em sequência oferece defesa em profundidade plena.',
		false,
		'**Errado.** Controles idênticos tendem a falhar **pelo mesmo motivo**. A profundidade real vem da diversidade de controles.',
	),
	mc(
		'dp-03', 'defesa-em-profundidade', 2,
		'O filtro de e-mail deixa passar um *phishing*, mas o MFA impede o login com a senha roubada. Esse caso ilustra:',
		'Defesa em profundidade.',
		[
			['Controle compensatório.', 'Substitui um controle que **não pôde ser aplicado**, o que não ocorreu aqui.'],
			['Segregação de funções.', 'Trata de dividir etapas entre pessoas.'],
			['Plano de retorno.', 'É um procedimento para desfazer uma mudança.'],
		],
		'Uma camada falhou (filtro), e outra (MFA) conteve o ataque.',
	),
	mc(
		'dp-04', 'defesa-em-profundidade', 3,
		'Qual combinação apresenta a **maior diversidade** de controles?',
		'Um firewall, câmeras na entrada e treinamento de conscientização.',
		[
			['Três firewalls de fabricantes diferentes.', 'São todos técnicos, preventivos e de rede. Muda o fabricante, mas não a **natureza** do controle.'],
			['Dois antivírus e um IDS.', 'Todos técnicos e voltados a sistemas e rede.'],
			['Três câmeras na mesma entrada.', 'É o mesmo controle repetido.'],
		],
		'Mistura de categorias (técnico, físico, operacional) e de tipos dá profundidade de verdade.',
	),

	// ───────── Zero Trust ─────────
	mc(
		'zt-01', 'zero-trust', 1,
		'Qual frase resume o princípio do **Zero Trust**?',
		'Nunca confie, sempre verifique.',
		[
			['Confie, mas verifique.', 'Mantém a confiança como ponto de partida, que é o que o Zero Trust abandona.'],
			['Confie em quem está dentro da rede corporativa.', 'É o modelo de **perímetro** tradicional.'],
			['Negue tudo e nunca conceda acesso.', 'O Zero Trust **concede** acesso, mas só após verificar.'],
		],
		'Nenhum usuário, dispositivo ou rede é confiável só por estar dentro do perímetro.',
	),
	mc(
		'zt-02', 'zero-trust', 2,
		'Na arquitetura Zero Trust, qual componente **aplica** a decisão de acesso no caminho do tráfego?',
		'Policy Enforcement Point (PEP).',
		[
			['Policy Engine.', 'Fica no plano de controle e **decide** se o acesso é concedido.'],
			['Policy Administrator.', 'Também fica no plano de controle e **executa** a decisão, configurando o PEP.'],
			['Provedor de identidade.', 'Fornece informações de identidade, mas não é o ponto de aplicação.'],
		],
		'O PEP fica no plano de dados, entre o sujeito e o recurso.',
	),
	ce(
		'zt-03', 'zero-trust', 2,
		'No Zero Trust, estar conectado à rede corporativa concede confiança implícita ao usuário.',
		false,
		'**Errado.** Estar dentro da rede não concede confiança. Cada acesso é verificado.',
	),
	mc(
		'zt-04', 'zero-trust', 3,
		'Qual alternativa descreve corretamente os planos da arquitetura Zero Trust?',
		'O plano de controle decide (Policy Engine e Policy Administrator), e o plano de dados aplica (PEP).',
		[
			['O plano de controle aplica (PEP), e o plano de dados decide (Policy Engine).', 'Os papéis estão **invertidos**.'],
			['O Policy Engine e o PEP ficam no plano de controle, e o Policy Administrator no plano de dados.', 'O PEP fica no plano de **dados**, e o Policy Administrator no de controle.'],
			['Os dois planos têm a mesma função e diferem apenas no nome.', 'Decidir e aplicar são papéis distintos.'],
		],
		'Quem decide (PE e PA) está no plano de controle. Quem aplica (PEP) está no plano de dados.',
	),
	ce(
		'zt-05', 'zero-trust', 3,
		'Adquirir uma solução de VPN é suficiente para implementar uma arquitetura Zero Trust.',
		false,
		'**Errado.** Zero Trust é uma **estratégia e arquitetura**, e não um produto.',
	),
	mc(
		'zt-06', 'zero-trust', 3,
		'Qual publicação do NIST descreve a arquitetura Zero Trust?',
		'SP 800-207.',
		[
			['SP 800-53.', 'Trata do catálogo de **controles** de segurança e privacidade.'],
			['SP 800-128.', 'Trata da gestão de **configuração** com foco em segurança.'],
			['SP 800-61.', 'Trata do tratamento de **incidentes**.'],
		],
		'A NIST SP 800-207 é a referência para o modelo Zero Trust.',
	),

	// ───────── Controles ─────────
	mc(
		'ctl-01', 'controles', 1,
		'Quais são as quatro **categorias** de controles?',
		'Técnica, gerencial, física e operacional.',
		[
			['Preventiva, detectiva, corretiva e dissuasiva.', 'Esses são **tipos**, e não categorias.'],
			['Técnica, preventiva, física e diretiva.', 'Mistura categorias (técnica, física) com tipos (preventiva, diretiva).'],
			['Interna, externa, física e lógica.', 'Não é a classificação adotada na Security+.'],
		],
		'A categoria diz como o controle é implementado. O tipo diz o que ele faz diante do incidente.',
	),
	mc(
		'ctl-02', 'controles', 1,
		'Um firewall é, quanto ao **tipo**, principalmente um controle:',
		'Preventivo.',
		[
			['Detectivo.', 'Quem detecta e alerta é o IDS.'],
			['Corretivo.', 'Corretivos reparam o dano, como o *backup*.'],
			['Diretivo.', 'Controles diretivos orientam o comportamento, como as políticas.'],
		],
		'O firewall bloqueia o tráfego não permitido antes que o incidente ocorra.',
	),
	mc(
		'ctl-03', 'controles', 2,
		'Uma câmera de segurança visível na entrada, que também grava as imagens, é um controle:',
		'Físico, dissuasivo e detectivo.',
		[
			['Técnico e preventivo.', 'É um equipamento **físico** de segurança, e não impede o acesso.'],
			['Operacional e corretivo.', 'Não depende de pessoas no dia a dia, e não repara danos.'],
			['Físico e apenas preventivo.', 'Ela desencoraja (dissuade) e registra (detecta), mas não **impede** a entrada.'],
		],
		'Um mesmo controle pode ter mais de um tipo. A câmera desencoraja e registra.',
	),
	mc(
		'ctl-04', 'controles', 2,
		'Um sistema legado que não pode receber *patch* é isolado em um segmento de rede restrito. Esse isolamento é um controle:',
		'Compensatório.',
		[
			['Corretivo.', 'Não repara um dano; substitui um controle que não pôde ser aplicado.'],
			['Diretivo.', 'Não orienta o comportamento; é uma medida técnica.'],
			['Dissuasivo.', 'Não tem o objetivo de desencorajar um atacante.'],
		],
		'Compensatório substitui um controle inviável, no caso a correção do sistema.',
	),
	ce(
		'ctl-05', 'controles', 2,
		'Uma política de segurança é um controle técnico preventivo.',
		false,
		'**Errado.** É um controle **gerencial** de tipo **diretivo**.',
	),
	mc(
		'ctl-06', 'controles', 3,
		'Qual alternativa descreve corretamente a diferença entre IDS e IPS?',
		'O IDS detecta e alerta; o IPS fica no caminho do tráfego e bloqueia.',
		[
			['O IDS bloqueia o tráfego; o IPS apenas alerta.', 'Está **invertido**.'],
			['Ambos apenas detectam; a diferença é o fabricante.', 'O IPS é capaz de **bloquear**, o que o IDS não faz.'],
			['O IDS corrige a falha; o IPS a detecta.', 'Nenhum dos dois é corretivo, pois o IDS detecta e o IPS previne.'],
		],
		'IDS é detectivo. IPS é preventivo, porque atua no caminho do tráfego.',
	),
	mc(
		'ctl-07', 'controles', 3,
		'O treinamento de conscientização em segurança é um controle de qual **categoria**?',
		'Operacional.',
		[
			['Gerencial.', 'É a confusão mais comum, mas o treinamento é executado por pessoas no dia a dia. Gerencial é política e análise de riscos.'],
			['Técnica.', 'Não depende de tecnologia para funcionar.'],
			['Física.', 'Não é uma barreira tangível.'],
		],
		'Operacional é o que é executado por pessoas na rotina, como treinamentos e procedimentos.',
	),

	// ───────── Mudanças: visão geral ─────────
	mc(
		'mv-01', 'mudancas-visao-geral', 1,
		'Qual é a função do **CAB** (*Change Advisory Board*)?',
		'Avaliar e aprovar mudanças relevantes.',
		[
			['Executar tecnicamente as mudanças.', 'É papel do **executor**, e não do comitê.'],
			['Monitorar os registros após a mudança.', 'É uma atividade operacional, e não a função do comitê.'],
			['Redigir as políticas de segurança.', 'É uma atividade de gestão, e não de aprovação de mudanças.'],
		],
		'O CAB olha impacto, risco, recursos e dependências, e decide se a mudança segue.',
	),
	ce(
		'mv-02', 'mudancas-visao-geral', 2,
		'O proprietário do sistema normalmente é quem executa a mudança nele.',
		false,
		'**Errado.** O proprietário costuma iniciar o pedido e acompanhar o processo. A execução é da equipe técnica.',
	),
	mc(
		'mv-03', 'mudancas-visao-geral', 2,
		'Na classificação do ITIL, qual tipo de mudança é rotineira, de baixo risco e **pré-aprovada**?',
		'Mudança padrão.',
		[
			['Mudança normal.', 'Precisa ser avaliada caso a caso, normalmente pelo CAB.'],
			['Mudança emergencial.', 'É urgente e tem aprovação **acelerada**, e não pré-aprovada.'],
			['Mudança estratégica.', 'Não é um tipo de mudança da classificação do ITIL.'],
		],
		'Mudanças padrão são rotineiras e já conhecidas, por isso dispensam avaliação a cada vez.',
	),
	mc(
		'mv-04', 'mudancas-visao-geral', 3,
		'Uma correção urgente precisa ser aplicada para uma falha crítica já explorada. Sobre a aprovação, é correto afirmar:',
		'Ela é acelerada, mas a mudança continua sendo aprovada e registrada.',
		[
			['Ela é dispensada, por ser urgente.', 'Urgência acelera, mas **não elimina** a aprovação.'],
			['Segue o fluxo normal, sem diferença de prazo.', 'Mudanças emergenciais têm um caminho **acelerado**.'],
			['Só pode ser feita depois da próxima reunião periódica do CAB.', 'Esperar a reunião anularia o objetivo de agir com urgência.'],
		],
		'Mudança emergencial tem aprovação expressa, mas ainda é autorizada e documentada.',
	),
	mc(
		'mv-05', 'mudancas-visao-geral', 2,
		'Quem são as **partes interessadas** (*stakeholders*) de uma mudança?',
		'Pessoas ou áreas afetadas pela mudança, que querem opinar sobre ela.',
		[
			['Apenas a equipe técnica que a executa.', 'A equipe executa, mas outras pessoas também são afetadas.'],
			['Somente os acionistas da empresa.', 'O conceito vale para quem é afetado pela mudança, independentemente de ser acionista.'],
			['Os auditores externos contratados.', 'Podem participar da auditoria, mas não são, por definição, as partes interessadas.'],
		],
		'Identificar quem será afetado nem sempre é óbvio. Por isso o processo prevê consultar as partes interessadas.',
	),

	// ───────── Mudanças: processo ─────────
	mc(
		'mpr-01', 'mudancas-processo', 1,
		'O que é um **plano de retorno** (*backout*)?',
		'Procedimento para desfazer a mudança e voltar ao estado anterior.',
		[
			['Cópia dos dados guardada para restaurar após uma perda.', 'É o **backup**.'],
			['Decisão de corrigir o problema e seguir adiante.', 'É o *fail forward*.'],
			['Período combinado para executar mudanças.', 'É a **janela de manutenção**.'],
		],
		'O plano de retorno é o roteiro para reverter a mudança caso ela dê errado.',
	),
	mc(
		'mpr-02', 'mudancas-processo', 1,
		'O que é a **janela de manutenção**?',
		'Período combinado, geralmente de baixo uso, para executar mudanças com o menor impacto.',
		[
			['Prazo máximo para o CAB responder a um pedido.', 'Não tem relação com o prazo de aprovação.'],
			['Tempo em que o sistema deve estar sempre disponível.', 'A janela é, justamente, o período em que se aceita alguma indisponibilidade.'],
			['Lista de mudanças proibidas durante o ano.', 'Isso se aproxima de um congelamento de mudanças, e não da janela.'],
		],
		'Normalmente fica fora do horário de pico, como à noite ou no fim de semana.',
	),
	mc(
		'mpr-03', 'mudancas-processo', 2,
		'Uma mudança causou falha em produção, e existe um plano de retorno testado. Qual é a ação esperada?',
		'Acionar o plano de retorno para restaurar o serviço.',
		[
			['Improvisar correções diretamente em produção.', 'Sem teste nem registro, aumenta o risco de piorar o problema.'],
			['Aguardar o próximo ciclo de backup.', 'Não resolve a falha no momento e pode prolongar a indisponibilidade.'],
			['Desativar o monitoramento para evitar alertas.', 'Esconde o problema em vez de resolvê-lo.'],
		],
		'O plano de retorno existe exatamente para esse momento.',
	),
	ce(
		'mpr-04', 'mudancas-processo', 2,
		'O plano de retorno é o mesmo que o *backup* dos dados.',
		false,
		'**Errado.** O *backup* é uma cópia dos dados. O plano de retorno é o **procedimento** para reverter a mudança, e pode usar um *backup* como parte dele.',
	),
	mc(
		'mpr-05', 'mudancas-processo', 3,
		'Em qual situação o ***fail forward*** é mais adequado do que o *backout*?',
		'Quando voltar atrás é impossível ou mais arriscado do que corrigir e seguir.',
		[
			['Sempre, pois dispensa o plano de retorno.', 'Ter apenas a opção de seguir adiante é arriscado. O plano de retorno continua necessário.'],
			['Quando a mudança nunca foi testada.', 'Falta de teste não é motivo; aumenta o risco de qualquer caminho.'],
			['Quando o CAB não aprovou a mudança.', 'Sem aprovação, a mudança não deveria estar em andamento.'],
		],
		'Por exemplo, quando a mudança já foi aplicada em muitos sistemas e desfazê-la seria mais perigoso do que corrigi-la.',
	),
	mc(
		'mpr-06', 'mudancas-processo', 3,
		'Por que é recomendável testar também o **plano de retorno**?',
		'Para confirmar que a volta ao estado anterior funciona caso a mudança falhe em produção.',
		[
			['Para dispensar o teste da própria mudança.', 'Os dois testes são complementares: um não substitui o outro.'],
			['Para reduzir o tamanho da janela de manutenção.', 'Pode até ajudar o planejamento, mas não é o motivo central.'],
			['Porque o CAB exige que todo plano seja executado uma vez em produção.', 'O teste deve ser feito em ambiente separado, e não em produção.'],
		],
		'Um plano de retorno que nunca foi testado pode falhar justamente quando for necessário.',
	),
	mc(
		'mpr-07', 'mudancas-processo', 2,
		'Em qual etapa do processo se avalia **o que a mudança pode afetar e o que pode dar errado**?',
		'Análise de impacto.',
		[
			['Resultados de teste.', 'Mostram como a mudança se comportou em ambiente de teste.'],
			['Janela de manutenção.', 'Define **quando** executar, e não o que será afetado.'],
			['Procedimento operacional padrão.', 'Descreve **como** executar a tarefa.'],
		],
		'A análise de impacto antecede a aprovação e mede o risco da mudança.',
	),

	// ───────── Mudanças: implicações técnicas ─────────
	mc(
		'mit-01', 'mudancas-implicacoes-tecnicas', 1,
		'Qual lista bloqueia tudo o que não foi expressamente liberado?',
		'Lista de permissão (*allow list*).',
		[
			['Lista de negação (*deny list*).', 'Funciona ao contrário: permite tudo, **exceto** o que está na lista.'],
			['Lista de versões.', 'Não é um tipo de lista de controle de acesso.'],
			['Lista de dependências.', 'Descreve do que um sistema depende, e não o que é permitido.'],
		],
		'Na lista de permissão, só o que está nela funciona. É a postura mais restritiva.',
	),
	mc(
		'mit-02', 'mudancas-implicacoes-tecnicas', 2,
		'Um antivírus que bloqueia programas com base em ameaças conhecidas funciona, em essência, como:',
		'Uma lista de negação.',
		[
			['Uma lista de permissão.', 'Seria o caso se só os programas aprovados pudessem rodar.'],
			['Um plano de retorno.', 'É um procedimento para desfazer mudanças.'],
			['Uma janela de manutenção.', 'É um período combinado para mudanças.'],
		],
		'Tudo roda, exceto o que está identificado como ameaça.',
	),
	mc(
		'mit-03', 'mudancas-implicacoes-tecnicas', 2,
		'Uma atualização de um serviço só passa a valer depois de reiniciá-lo. Qual é a implicação técnica mais direta?',
		'Possível indisponibilidade durante o reinício.',
		[
			['Acúmulo de privilégios.', 'Trata de acessos excessivos, e não de reinício.'],
			['Mudança da classificação da informação.', 'A classificação não depende de reiniciar um serviço.'],
			['Perda definitiva dos registros de log.', 'Um reinício não apaga os registros.'],
		],
		'O reinício pode tirar o serviço do ar. Por isso se prevê a janela e o aviso aos usuários.',
	),
	mc(
		'mit-04', 'mudancas-implicacoes-tecnicas', 3,
		'Por que mudanças que afetam **sistemas legados** são especialmente arriscadas?',
		'Porque podem não ter suporte nem correções, e é difícil prever o que vai quebrar.',
		[
			['Porque sempre exigem aprovação do CAB, o que atrasa o processo.', 'A aprovação vale para mudanças em geral, e não é o risco do legado.'],
			['Porque não podem ser incluídos em listas de permissão.', 'Podem ser incluídos normalmente.'],
			['Porque dispensam documentação.', 'Ao contrário: exigem mais documentação.'],
		],
		'Sistemas antigos costumam não ter suporte do fabricante, e ninguém sabe ao certo o que depende deles.',
	),
	mc(
		'mit-05', 'mudancas-implicacoes-tecnicas', 3,
		'Uma atualização do banco de dados afetará três aplicações. Uma delas é um sistema legado que só funciona com a versão antiga. O que fazer **antes** da mudança?',
		'Mapear as dependências e planejar a ordem das mudanças, tratando o legado antes, em mudança separada.',
		[
			['Aplicar a atualização na janela e corrigir depois (*fail forward*).', 'Seguir sem planejar as dependências é assumir uma falha previsível.'],
			['Desligar o sistema legado sem avisar os usuários.', 'Ignora as partes interessadas e causa indisponibilidade não planejada.'],
			['Classificar como mudança padrão, para dispensar a análise.', 'O impacto é alto, e por isso a análise é necessária.'],
		],
		'Dependências definem a ordem. Sem mapeá-las, a atualização pode quebrar o que depende do banco.',
	),
	ce(
		'mit-06', 'mudancas-implicacoes-tecnicas', 2,
		'Uma lista de negação é mais restritiva do que uma lista de permissão.',
		false,
		'**Errado.** A lista de **permissão** é mais restritiva, pois bloqueia tudo o que não está na lista.',
	),

	// ───────── Mudanças: documentação ─────────
	mc(
		'mdc-01', 'mudancas-documentacao', 1,
		'Após uma mudança bem-sucedida, o que **também** deve ser feito?',
		'Atualizar os diagramas, políticas e procedimentos afetados.',
		[
			['Apagar o plano de retorno.', 'O plano e o registro servem de histórico e de apoio a futuras mudanças.'],
			['Reverter a mudança por precaução.', 'Não há motivo para reverter uma mudança bem-sucedida.'],
			['Dispensar o registro, já que tudo funcionou.', 'O registro faz parte da mudança, ainda que ela tenha dado certo.'],
		],
		'A mudança só termina depois de verificada e documentada.',
	),
	mc(
		'mdc-02', 'mudancas-documentacao', 2,
		'O **controle de versão** permite:',
		'Rastrear quem alterou o quê e voltar a uma versão anterior.',
		[
			['Garantir a confidencialidade das configurações.', 'Para isso são usados criptografia e controle de acesso.'],
			['Substituir o backup completo do ambiente.', 'Registrar alterações não equivale a ter uma cópia recuperável dos dados.'],
			['Impedir qualquer alteração nos arquivos.', 'O objetivo é registrar e permitir reverter, e não bloquear mudanças.'],
		],
		'O histórico mostra o que mudou, quando e por quem, e permite reverter.',
	),
	ce(
		'mdc-03', 'mudancas-documentacao', 2,
		'Controle de versão e *backup* são o mesmo mecanismo.',
		false,
		'**Errado.** O controle de versão registra o histórico das alterações. O *backup* é uma cópia dos dados para restaurar após perda ou falha.',
	),
	mc(
		'mdc-04', 'mudancas-documentacao', 3,
		'Por que um diagrama de rede desatualizado é um risco durante um incidente?',
		'Porque leva a decisões baseadas em um ambiente que já não existe.',
		[
			['Porque viola a confidencialidade dos dados.', 'Não envolve acesso indevido à informação.'],
			['Porque impede o uso de listas de permissão.', 'As listas funcionam independentemente do diagrama.'],
			['Porque aumenta o tempo da janela de manutenção planejada.', 'Não tem relação direta com o tamanho da janela.'],
		],
		'Quem responde ao incidente confia no diagrama. Se ele mente, as decisões saem erradas.',
	),
	ce(
		'mdc-05', 'mudancas-documentacao', 3,
		'Em uma mudança emergencial, a documentação pode ser dispensada.',
		false,
		'**Errado.** Pode ser feita **depois**, mas deve ser feita.',
	),
];
