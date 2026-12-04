import imgPortfolio from '../assets/images/projeto-portfolio.png'
import imgRecode from '../assets/images/projeto-recode.png'
import imgMosca from '../assets/images/mata_mosca.png'


export const projetos = [{
    id:1,
    titulo: 'Portifolio',
    descricao: 'primeira pagina feita com HTML e CSS',
    detalhes: 'Uma pagina etc etc',
    tecnologias: ['HTML','CSS'],
    repositorio: 'https://github.com/erickmachado088/Portifolio_Erick_Nogueira.git' ,
    imagem: imgPortfolio,
},{
    id:2,
    titulo: 'Aprendendo javascript e typescript',
    descricao: 'Criando um projeto na empresa junior recodjr',
    detalhes: 'Aprendendo e ajudando no backend',
    tecnologias: ['HTML','CSS','JAVASCRIPT','TYPESCRIPT'],
    repositorio: 'https://github.com/orgs/RecodeJr' ,
    imagem: imgRecode,
},{   
    id:3,
    titulo: 'Jogo caça-mosca',
    descricao: 'Criando um jogo simples em html e css sobre matar mosca',
    detalhes: 'aprofundando o uso de html e css, para ações interativas',
    tecnologias: ['HTML','CSS','JAVASCRIPT'],
    repositorio: 'https://github.com/erickmachado088/caca-mosca.git' ,
    imagem: imgMosca
}]