(function () {
    const STORAGE_KEY = 'lang';

    const pt = {
        'nav.about': 'Sobre',
        'nav.experience': 'Experiência',
        'nav.education': 'Formação',
        'nav.skills': 'Competências',
        'nav.projects': 'Projetos',
        'nav.photoAlt': 'Foto de perfil',

        'about.title': 'Engenheira de Computação',
        'about.lead': 'Garantia de qualidade de software e engenharia de software.',
        'about.text':
            'Atuo nos dois lados da construção de software: garantindo que ele funcione e desenvolvendo-o. ' +
            'Valorizo código limpo, qualidade de software e melhoria contínua.',

        'exp.title': 'Experiência',
        'exp.leadDates': 'jun 2025 - Atual',
        'exp.lead1': 'Possuo experiência em liderar uma equipe multicultural de 3 profissionais de QA em até 2 projetos simultâneos, definindo prioridades, distribuindo tarefas e acompanhando as entregas.',
        'exp.lead2': 'Realizo a mentoria de analistas juniores e estagiários, equilibrando orientação técnica e autonomia na resolução de problemas com a entrega dos projetos.',
        'exp.lead3': 'Defino as metas de teste com os clientes e sou a referência técnica de contato com o cliente para requisitos, estratégia de automação, configuração e desafios de integração.',
        'exp.lead4': 'Uso análise assistida por IA para identificar lacunas de cobertura e gerar cenários de teste, revisando e priorizando os resultados por risco e impacto no negócio.',
        'exp.engDates': 'abr 2025 - jun 2025',
        'exp.eng1': 'Desenvolvi integrações de CI/CD específicas para cada cliente com testes automatizados multiplataforma e mantive os frameworks de automação de testes.',
        'exp.eng2': 'Transformei requisitos em planos de teste e cenários SDD; executei testes funcionais, exploratórios e de regressão, avaliei a prontidão das versões e aprovei releases.',
        'exp.internDates': 'abr 2024 - abr 2025',
        'exp.intern1': 'Criei e mantive suítes de testes automatizados para funcionalidades web, mobile, desktop, API e mainframe; investiguei falhas e acompanhei a correção de defeitos com a equipe de Engenharia.',
        'exp.contribution':
            '<strong>Contribuição de engenharia na testRigor:</strong> Experiência no desenvolvimento e manutenção de Command-Line Interface em TypeScript, ' +
            'implementando novas funcionalidades, garantindo a integração com o serviço de tunneling, ' +
            'escrevendo seus testes automatizados e cuidando do pipeline de CI/CD desse produto.',

        'edu.title': 'Formação',
        'edu.degree': 'Engenharia de Computação',
        'edu.university': 'Universidade Estadual de Feira de Santana (UEFS)',
        'edu.pbl':
            'O currículo de Aprendizagem Baseada em Problemas (PBL) da UEFS incentivou a resolução independente de problemas e projetos colaborativos de engenharia. ' +
            'Por meio de projetos práticos e colaborativos, desenvolvi competências em engenharia de software, testes de software, projeto orientado a objetos, ' +
            'programação (C, Python e Java) e gerenciamento de banco de dados (SQL), além de habilidades fundamentais de desenvolvimento em sistemas de hardware. ' +
            'Essa abordagem fortaleceu minhas habilidades de comunicação, organização e análise, me deu experiência prática com metodologias ágeis como o Scrum ' +
            'e desenvolveu minha capacidade de aprender e aplicar novos conhecimentos técnicos de forma independente.',
        'edu.bootcamp': 'Bootcamp de Desenvolvimento Back-end em Node.js',
        'edu.bootcampOrgs': 'Alura, Nubank e Cubos Academy',
        'edu.bootcampText':
            'Fui selecionada entre mais de 7.000 estudantes para este programa de capacitação profissional de 6 meses (375 horas), oferecido pela parceria entre ' +
            'Nubank, Cubos Academy e Alura. O conteúdo incluiu fundamentos de JavaScript, POO com Node.js, APIs REST, SQL e bancos de dados, ' +
            'streaming de dados, testes unitários e de integração, deployment, documentação, Git e GitHub. ' +
            'Também recebi mentoria e feedback diretos de um Software Engineer do Nubank durante todo o processo.',
        'edu.english': 'Inglês',

        'skills.title': 'Competências',
        'skills.tools': 'Linguagens e Ferramentas',
        'skills.dev': '<strong>Desenvolvimento de software:</strong> Python, JavaScript, TypeScript, Node.js, Express, APIs REST, autenticação com JWT, React, Java EE, PHP, Laravel, Flask, HTML, CSS, HTTP',
        'skills.data': '<strong>Dados:</strong> SQL, MySQL, MongoDB, modelagem de dados, análise de dados',
        'skills.qa': '<strong>Garantia de qualidade:</strong> Playwright, Selenium, automação de testes, testes unitários e de integração, testes de API, BDD, SDD, planejamento de testes, testes funcionais, exploratórios e de regressão',
        'skills.cicd': '<strong>CI/CD e ferramentas:</strong> GitHub Actions, Docker, Git (estratégias de ramificação, pull requests), GitHub',
        'skills.cloud': '<strong>Nuvem e redes:</strong> AWS, redes 5G e sem fio',
        'skills.leadership': '<strong>Liderança e colaboração:</strong> liderança de equipe, gestão de projetos, mentoria, trabalho em equipe',
        'skills.practices': '<strong>Práticas:</strong> Specification-Driven Development (SDD), Clean Code, testes assistidos por IA',

        'proj.title': 'Projetos',
        'proj.lead': 'Projetos que desenvolvi ou dos quais participei, sozinha e em equipe.',
        'proj.reconhecaDesc': 'Usado hoje no acompanhamento do quadro de pacientes no HUPES-UFBA e no HGCA, grandes hospitais públicos da Bahia.',
        'proj.marketTitle': 'Marketplace Distribuído',
        'proj.marketDesc': 'Marketplace distribuído de camisas esportivas, com servidores Flask, comunicação REST e algoritmo de Lamport.',
        'proj.buzuDesc': 'As linhas de ônibus intermunicipais da Bahia organizadas em uma ferramenta prática de busca em ReactJS.',
        'proj.dhtTitle': 'Sistema DHT11',
        'proj.dhtDesc': 'Sistema de monitoramento ambiental remoto com Raspberry Pi Zero e Python Flask.',
        'proj.searchTitle': 'Engenho de Busca',
        'proj.searchDesc': 'Módulo de armazenamento do Engenho de Busca de documentos institucionais da UEFS com MySQL e ExpressJS.',
        'proj.fogTitle': 'Sistema distribuído em névoa',
        'proj.fogDesc': 'Consumo de água de cidades inteligentes com Java e Docker.',
        'proj.busonDesc': 'Plataforma de compra, venda e gerenciamento de passagens de ônibus com Laravel.',
        'proj.calcTitle': 'Calculadora Visual',
        'proj.calcDesc': 'Calculadora interativa que reconhece números em Libras por gestos, com Python e OpenCV.',
        'proj.pongDesc': 'Mistura do clássico Pong com o tradicional Totó ou Pebolim em JavaScript.',
    };

    const textNodes = document.querySelectorAll('[data-i18n]');
    const altNodes = document.querySelectorAll('[data-i18n-alt]');
    const buttons = document.querySelectorAll('.lang-switch [data-lang]');

    // Keep the English text from the HTML so we can switch back to it.
    const en = {};
    textNodes.forEach(el => { en[el.dataset.i18n] = el.innerHTML; });
    altNodes.forEach(el => { en[el.dataset.i18nAlt] = el.alt; });

    function apply(lang) {
        const dict = lang === 'pt' ? pt : en;
        textNodes.forEach(el => {
            const value = dict[el.dataset.i18n];
            if (value !== undefined) el.innerHTML = value;
        });
        altNodes.forEach(el => {
            const value = dict[el.dataset.i18nAlt];
            if (value !== undefined) el.alt = value;
        });
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
        buttons.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
    }

    buttons.forEach(btn => btn.addEventListener('click', () => {
        const lang = btn.dataset.lang;
        apply(lang);
        try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
    }));

    let saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage unavailable */ }
    apply(saved === 'pt' ? 'pt' : 'en');
})();
