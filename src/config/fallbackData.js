// Dados demonstrativos usados somente quando a API do portal não responde.
export const fallbackCamara = {
    id: -1,
    title: { rendered: 'CÂMARA MUNICIPAL DE SÃO GONÇALO DO AMARANTE' },
    meta_box: {
        endereco: 'Endereço institucional não disponível no momento',
        horario: 'Consulte os canais oficiais para confirmar o horário de atendimento',
        CNPJ: 'Não informado',
        email: 'contato@camara.exemplo.br',
        telefones: 'Telefone não disponível'
    }
};

export const fallbackOuvidoria = {
    id: -2,
    title: { rendered: 'Ouvidoria/e-sic' },
    guid: { rendered: 'https://cmsga.ce.gov.br/e-sic-ouvidoria' },
    slug: 'Ouvidoria/e-sic',
    meta_box: {
        nome: 'Ouvidoria',
        email: 'ouvidoria@exemplo.gov.br',
        message: 'Conteúdo demonstrativo. O serviço estará disponível quando a conexão com o portal for restabelecida.'
    }
};

export const fallbackLegislatura = [{
    id: -3,
    title: { rendered: 'Legislatura 2025–2028' },
    meta_box: { ano_inicio: '2025', ano_fim: '2028' }
}];

export const fallbackCargos = [
    { id: -4, title: { rendered: 'Presidente' } },
    { id: -5, title: { rendered: 'Vereador(a)' } }
];

export const fallbackPartidos = [{
    id: -6,
    title: { rendered: 'Partido demonstrativo' },
    meta_box: { sigla: 'DEM' }
}];

export const fallbackVereadores = [{
    id: -7,
    title: { rendered: 'Representante ' },
    meta_box: {
        cargo: -4,
        ordem: 1,
        partido: -6,
        legislatura: -3,
        email: 'contato@exemplo.gov.br',
        telefones: 'Telefone não disponível',
        data_nasc: 'Não informado',
        naturalidade: 'Não informada'
    },
    yoast_head_json: { og_image: [{ url: 'https://placehold.co/600x400/png?text=Dados+demonstrativos' }] }
}];

export const fallbackMunicipio = {
    id: -8,
    title: { rendered: 'São Gonçalo do Amarante' },
    meta_box: {
        'gr-municipio': {
            googlemaps: '',
            municipio_historia: '<p>Conteúdo demonstrativo sobre o município. As informações oficiais serão exibidas quando a conexão com o portal for restabelecida.</p>'
        }
    }
};

export const fallbackNoticias = [{
    id: -9,
    date: '2026-01-01T08:00:00',
    title: { rendered: 'Notícia demonstrativa' },
    content: { rendered: '<p>Esta é uma notícia fictícia exibida apenas porque não foi possível conectar ao portal.</p>' },
    yoast_head_json: {
        canonical: '',
        og_title: 'Notícia demonstrativa',
        og_image: [{ url: 'https://placehold.co/600x400/png?text=Noticia+demonstrativa' }]
    }
}];

export const fallbackDiarioOficial = [{
    id: -10,
    date: '2026-01-01T08:00:00',
    title: { rendered: 'Edição demonstrativa do Diário Oficial' },
    content: { rendered: '<p>Documento demonstrativo. Consulte o portal oficial quando a conexão estiver disponível.</p>' },
    yoast_head_json: { og_title: 'Edição demonstrativa do Diário Oficial' },
    meta_box: {
        'gr-diario-oficial': {
            edicao: '001',
            exercicio: '2026',
            responsavel: 'Equipe demonstrativa'
        },
        'gr-artigos': []
    }
}];

export const fallbackAcoes = [{
    id: -11,
    title: { rendered: 'Ação demonstrativa' },
    content: { rendered: '<p>Esta ação é fictícia e serve apenas para demonstrar a tela quando a API estiver indisponível.</p>' },
    meta_box: {
        imagem: [],
        descricao: 'Conteúdo demonstrativo. As ações oficiais serão carregadas quando o portal voltar a responder.',
        'data-acao': '01/01/2026',
        'tipo-pergunta-acoes': 'Tipo - Curti ou Não Curti',
        pergunta: ''
    }
}];

export const fallbackPontosTuristicos = [{
    id: -12,
    title: { rendered: 'Ponto turístico demonstrativo' },
    content: { rendered: '<p>Informações demonstrativas. Os dados oficiais serão exibidos quando a conexão com o portal for restabelecida.</p>' },
    meta_box: { 'gr-ponto-turistico': { googlemaps: '' } },
    _embedded: { 'wp:featuredmedia': [{ source_url: 'https://placehold.co/600x400/png?text=Ponto+turistico' }] }
}];

export const fallbackPodcasts = [];

export const fallbackCNDs = [{
    id: -13,
    title: { rendered: 'Solicitação demonstrativa' },
    meta_box: {
        protocolo: 'DEMO-0000',
        tipo: 'Pessoa Física',
        nome: 'Requerente demonstrativo',
        status: 'Em análise',
        boleto: [],
        'codigo-boleto': ''
    }
}];

export const fallbackSecretarias = [{
    id: -14,
    title: { rendered: 'Secretaria demonstrativa' }
}];

export const fallbackLRFs = [
     'RGF', 'PCPE', 'RREO', 'LOA', 'LDO', 'PPA'
].map((tipo, index) => ({
    id: -20 - index,
    title: { rendered: `${tipo} demonstrativo` },
    meta_box: {
        relatorio: `${tipo} - Demonstrativo`,
        ano: '2026',
        bimestre: []
    },
    _links: { 'wp:attachment': [] }
}));

export const fallbackServices = [{
    id: -30,
    title: { rendered: 'Serviço demonstrativo' },
    meta_box: {
        icone: '',
        servico_nome: 'Serviço demonstrativo',
        descricao: 'Esta informação é fictícia e aparece somente enquanto o portal estiver indisponível.',
        tipo_atendimento: 'Presencial',
        digital: 'NÃO',
        link_digital: '',
        endereco_servico: 'Consulte os canais oficiais',
        horario: 'Não informado',
        atendimento_presencial: 'Consulte os canais oficiais para confirmar o atendimento.',
        atendimento_internet: '',
        gratuito: 'Sim',
        valor_servico: '0,00'
    }
}];
