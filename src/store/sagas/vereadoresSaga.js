
import { call, put } from 'redux-saga/effects';

import api from '../../services/api';
import { Types } from '../ducks/vereadoresDuck';

function limparHTML(valor = '') {
    return valor
        .replace(/<[^>]*>/g, ' ')
        .replace(/&nbsp;/gi, ' ')
        .replace(/&amp;/gi, '&')
        .replace(/&#8217;|&#8216;|&rsquo;|&lsquo;/gi, "'")
        .replace(/&quot;/gi, '"')
        .replace(/&#8211;|&ndash;/gi, '–')
        .replace(/&#8212;|&mdash;/gi, '—')
        .replace(/&#(\d+);/g, (_, codigo) =>
            String.fromCharCode(Number(codigo))
        )
        .replace(/&[a-z]+;/gi, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function obterAtributo(tag, atributo) {
    const regex = new RegExp(
        `\\b${atributo}=["']([^"']+)["']`,
        'i'
    );

    return tag.match(regex)?.[1] || '';
}

function normalizarNome(nome = '') {
    return nome
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

function extrairVereadores(html = '') {
    const imagens = [...html.matchAll(/<img\b[^>]*>/gi)];
    const vereadores = [];

    imagens.forEach((imagem, index) => {
        const tagImagem = imagem[0];

        let urlImagem =
            obterAtributo(tagImagem, 'src') ||
            obterAtributo(tagImagem, 'data-src') ||
            obterAtributo(tagImagem, 'data-lazy-src');

        if (!urlImagem) {
            const srcset = obterAtributo(tagImagem, 'srcset');

            urlImagem = srcset
                ? srcset.split(',')[0].trim().split(' ')[0]
                : '';
        }

        if (!urlImagem) return;

        if (urlImagem.startsWith('//')) {
            urlImagem = `https:${urlImagem}`;
        } else if (urlImagem.startsWith('/')) {
            urlImagem = `https://cmcaucaia.ce.gov.br${urlImagem}`;
        }

        const inicio = imagem.index + tagImagem.length;
        const proximaImagem = imagens[index + 1]?.index ?? html.length;
        const trecho = html.substring(inicio, proximaImagem);

        const titulos = [
            ...trecho.matchAll(
                /<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi
            )
        ]
            .map(item => limparHTML(item[1]))
            .filter(Boolean);

        const textos = limparHTML(trecho);
        const nome = titulos[0];

        if (!nome) return;

        const partido = titulos.find((item, i) =>
            i > 0 && item.length <= 30
        ) || '';

        const cargoEncontrado = textos.match(
            /presidente|vice-presidente|vice presidente|secretário|secretaria/i
        );

        const cargo = cargoEncontrado
            ? textos
                .substring(cargoEncontrado.index)
                .split(' ')
                .slice(0, 5)
                .join(' ')
            : '';

        vereadores.push({
            id: vereadores.length + 1,
            nome,
            nomeCompleto: nome,
            partido,
            cargo,
            imagem: urlImagem,
            ordem: vereadores.length + 1,
            diretoria: false,
            isMesaDiretora: false,
            email: '',
            telefone: '',
            dataNascimento: '',
            naturalidade: '',
            legislatura: '2025 - 2028',
            biografia: ''
        });
    });

    return vereadores.filter((vereador, index, lista) =>
        lista.findIndex(item =>
            normalizarNome(item.nome) === normalizarNome(vereador.nome)
        ) === index
    );
}

function obterConteudoPagina(response) {
    const pagina = Array.isArray(response.data)
        ? response.data[0]
        : response.data;

    return pagina?.content?.rendered || '';
}

export function* fetchVereadoresSaga() {
    try {
        // Busca todos os vereadores da legislatura atual.
        const responseLegislatura = yield call(
            api.get,
            '/wp-json/wp/v2/pages',
            {
                params: {
                    slug: 'legislatura-atual',
                    _embed: true
                }
            }
        );

        // Busca os integrantes oficiais da Mesa Diretora.
        const responseDiretoria = yield call(
            api.get,
            '/wp-json/wp/v2/pages',
            {
                params: {
                    slug: 'mesa-diretora',
                    _embed: true
                }
            }
        );

        const htmlLegislatura = obterConteudoPagina(responseLegislatura);
        const htmlDiretoria = obterConteudoPagina(responseDiretoria);

        if (!htmlLegislatura) {
            throw new Error(
                'A página da legislatura atual não retornou conteúdo.'
            );
        }

        if (!htmlDiretoria) {
            throw new Error(
                'A página da Mesa Diretora não retornou conteúdo.'
            );
        }

        const vereadores = extrairVereadores(htmlLegislatura);
        const membrosDiretoria = extrairVereadores(htmlDiretoria);

        if (!vereadores.length) {
            throw new Error(
                'Não foi possível extrair os vereadores da página oficial.'
            );
        }

        if (!membrosDiretoria.length) {
            throw new Error(
                'Não foi possível identificar os membros da Mesa Diretora.'
            );
        }

        // Usa os nomes da página oficial da Mesa para identificar
        // exatamente quais vereadores pertencem à Diretoria.
        const mapaDiretoria = new Map(
            membrosDiretoria.map(membro => [
                normalizarNome(membro.nome),
                membro
            ])
        );

        const vereadoresAtualizados = vereadores.map(vereador => {
            const membro = mapaDiretoria.get(
                normalizarNome(vereador.nome)
            );

            return {
                ...vereador,
                diretoria: Boolean(membro),
                isMesaDiretora: Boolean(membro),
                cargo: membro?.cargo || vereador.cargo
            };
        });

        console.log(
            'Total de vereadores:',
            vereadoresAtualizados.length
        );

        console.log(
            'Membros da Mesa Diretora:',
            vereadoresAtualizados
                .filter(v => v.diretoria)
                .map(v => ({
                    nome: v.nome,
                    cargo: v.cargo
                }))
        );

        yield put({
            type: Types.FETCH_VEREADORES_SUCCEEDED,
            payload: {
                vereadores: vereadoresAtualizados
            }
        });

    } catch (error) {
        console.log(
            'Erro ao buscar vereadores:',
            error.response?.data || error.message
        );

        yield put({
            type: Types.FETCH_VEREADORES_FAILED,
            message: error.message
        });
    }
}
