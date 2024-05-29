import { Buffer } from 'buffer';

//export const baseURL = 'https://hidrolandia.sistemasconfitec.com.br';
export const baseURL = 'https://cmcaucaia.sistemasc.com.br';
export const esicURL = 'https://cmcaucaia.gdic.com.br/modulo/esic/login/1215590';
//export const baseURL = 'https://erere.ce.gov.br';
//export const baseURL = 'https://alcantaras.ce.gov.br';

export const idContactForm7Acoes = 100053;
export const idContactForm7CND = 99611;
export const idContactForm7EnvioComprovanteCND = 100353;
export const idContactForm7Ouvidoria = 418;

export const tokenEsic = Buffer.from(`lucas:#123Mud4r*`, 'utf8').toString('base64');
export const tokenPref = Buffer.from(`lucas:TKpTF&2)Xt65^Mck&69AX^%e`, 'utf8').toString('base64');

export const strings = {
    townHallName: 'Caucaia',                   //Nome da prefeitura
    headerSubtitle: 'Câmara Municipal de',  //Subtitulo do cabeçalho padrão
}
export const colors = {
    primary: '#FF0000',       //Cor primária do App '#1D5B2D'
    darkPrimary: '#800000',   //Versão escura da cor primária do App #093B15
    lightPrimary: '#951E21',  //Versão mais clara da cor primária (usada em botões, etc)
    backgroudColor: '#F5F5F5', //A Cor do backgroud padrão do app
    backgroudColorContent: '#FFF', //A Cor do backgroud em telas de conteudo
    contentText: '#000',    //Cor principal dos textos
    secondary: '#F9A219',       //Cor dos textos no menu #F9A219
}