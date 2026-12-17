// Fonte única dos dados públicos do portfólio (perfil, contatos e projetos).
export const profile = {
    name: 'Yohanan Aguilar',
    email: 'yohan007aguilar@gmail.com',
    githubUsername: 'yohananaguilar',
    githubUrl: 'https://github.com/yohananaguilar',
    linkedinUrl: 'https://www.linkedin.com/in/yohanan-aguilar-772350277',
    // Relativo a src/index.html; o PDF fica em src/assets/.
    resumeUrl: 'assets/curriculo-yohanan-aguilar.pdf'
};

export const projects = [
    // Campos opcionais: demoUrl, featured (aparece na home), image (caminho base sem extensão, ex.: 'assets/projects/logcoach') e imageAlt.
    // Gere as imagens com: node tools/optimize-image.mjs <foto> <nome>
    {
        owner: 'jp4inbr',
        name: 'LogCoach',
        title: 'LogCoach',
        context: 'Projeto acadêmico em equipe',
        description:
            'Aplicação que analisa logs de combate de World of Warcraft e apresenta diagnósticos em português.',
        detail: 'O projeto combina interface web, API e análise de dados do Warcraft Logs.',
        technologies: ['React', 'Python', 'FastAPI'],
        demoUrl: 'https://logcoach.vercel.app/',
        featured: true,
        image: 'assets/projects/logcoach',
        imageAlt: 'Página inicial do LogCoach com o campo para colar o link do relatório do Warcraft Logs'
    },
    {
        owner: profile.githubUsername,
        name: 'soccer-robots',
        title: 'Robôs de futebol',
        context: 'Projeto acadêmico em equipe',
        description: 'Extensão universitária de robótica com firmware, eletrônica e robôs móveis para futebol.',
        detail: 'O repositório reúne atividades de formação, controle de motores e comunicação serial.',
        technologies: ['C++', 'ESP32', 'Robótica'],
        image: 'assets/projects/soccer-robots',
        imageAlt:
            'Três robôs móveis com as capas Voldemort, Capitão JS e Pac-Man, ao lado de um celular com o aplicativo de controle'
    },
    {
        owner: profile.githubUsername,
        name: 'yohanan-aguilar',
        title: 'Portfólio SecOS',
        context: 'Projeto web',
        description: 'Portfólio interativo com interface de terminal e navegação por comandos ou atalhos.',
        detail: 'O projeto utiliza módulos JavaScript, temas, roteamento por URL e testes automatizados.',
        technologies: ['JavaScript', 'HTML', 'CSS']
    },
    {
        owner: profile.githubUsername,
        name: 'projeto-android',
        title: 'História do Android',
        context: 'Projeto de curso',
        description:
            'Página sobre a história do mascote Android, desenvolvida como desafio de HTML e CSS do Curso em Vídeo.',
        detail: 'O projeto apresenta conteúdo em formato de artigo com imagens e vídeo.',
        technologies: ['HTML', 'CSS']
    }
];
