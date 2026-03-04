import React, { useState, useEffect } from 'react';
import { 
  Leaf, Droplet, Map, Sprout, CheckCircle, Menu, X, 
  Phone, Mail, Instagram, Linkedin, Quote, FileText, ArrowRight,
  Building2, TreeDeciduous, Recycle, BookOpen, Mountain, Tractor, Factory
} from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';

// --- CONFIGURAÇÃO DA MARCA E LINKS ---
const BRAND = {
  colors: {
    verdeClaro: '#4CAF50',
    verdeEscuro: '#034C2C',
    azulTurquesa: '#1BA7A5',
    azulSuave: '#58C7DA',
    cinzaTecnico: '#4B4B4B',
    cinzaClaro: '#E8E8E8',
    branco: '#FFFFFF',
  },
  links: {
    whatsappDestino: "5534988563760", 
    whatsappLink: "https://wa.me/5534988563760",
    linkedin: "https://www.linkedin.com/in/gabriel-machado-5150b8149/",
    lattes: "http://lattes.cnpq.br/9406112084689668",
    instagram: "https://www.instagram.com/gabrielmachadomg/"
  }
};

// --- DADOS DO SLIDER (Pasta saida_1920x700) ---
const SLIDES = [
  {
    id: 1,
    // Verifique se os nomes dentro da pasta 1920x700 são exatamente estes
    image: "/img/1.png",
    imageMobile: "/img/mobile/1.png", // Para mobile, use uma imagem vertical (ex: 1_mobile.png)
    title: "Licenciamento Ambiental Rural",
    text: "Processo que ajuda a regularizar as atividades feitas na propriedade, garantindo que a produção aconteça de forma correta e sem prejudicar o meio ambiente."
  },
  {
    id: 2,
    image: "/img/3.png",
    imageMobile: "/img/3.png",
    title: "Outorga de Uso da Água",
    text: "Autorização que permite ao produtor usar água de rios, córregos, poços ou represas de forma regularizada."
  },
  {
    id: 3,
    image: "/img/6.png",
    imageMobile: "/img/mobile/6.png",
    title: "Recuperação de Áreas Degradadas (PRAD)",
    text: "Plano que orienta como recuperar um local da propriedade que sofreu algum tipo de dano, como desmatamento, erosão, mineração ou mau uso do solo."
  },
  {
    id: 4,
    image: "/img/4.png",
    imageMobile: "/img/mobile/4.png",
    title: "Supressão Vegetal Legal",
    text: "Autorização que permite retirar uma árvore da propriedade de forma regularizada e dentro das regras."
  },
  {
    id: 5,
    image: "/img/5.png",
    imageMobile: "/img/mobile/5.png",
    title: "Reconstituição de Flora (PTRF)",
    text: "Plano usado para recuperar áreas da propriedade que foram degradadas ou perderam vegetação nativa."
  },
  {
    id: 6,
    image: "/img/7.png",
    imageMobile: "/img/mobile/7.png",
    title: "Gestão de Resíduos Rural",
    text: "Plano que orienta como cuidar corretamente dos resíduos gerados na fazenda, como embalagens e materiais de oficina."
  },
  {
    id: 7,
    image: "/img/8.png",
    imageMobile: "/img/mobile/8.png",
    title: "Gestão de Resíduos Urbano",
    text: "Documento que orienta como lidar corretamente com o lixo gerado por empresas, comércios, obras e indústrias."
  },
  {
    id: 8,
    image: "/img/2.png",
    imageMobile: "/img/2_mobile.png",
    title: "Licenciamento Ambiental Urbano",
    text: "Processo que garante que obras, comércios, indústrias e outros empreendimentos funcionem na cidade sem trazer problemas para o meio ambiente nem para a população."
  },
  {
    id: 9,
    image: "/img/9.png",
    imageMobile: "/img/mobile/9.png",
    title: "Estudos Ambientais Diversos",
    text: "Análises feitas para entender como uma atividade ou empreendimento pode afetar o meio ambiente."
  },
  {
    id: 10,
    image: "/img/11.png",
    imageMobile: "/img/mobile/11.png",
    title: "Educação Ambiental Industrial ",
    text: "Ações que orientam colaboradores sobre como reduzir impactos e adotar práticas mais responsáveis no trabalho."
  },
  {
    id: 11,
    image: "/img/10.png",
    imageMobile: "/img/mobile/10.png",
    title: "Educação Ambiental Infantil ",
    text: "Atividades que ensinam, de maneira simples e divertida, como cuidar do planeta no dia a dia."
  }
];

// --- DADOS DA GALERIA DE FOTOS ---
const GALLERY_SLIDES = [
  { id: 1, image: "/img/casos_reais/6_EROSÃO_PRAD.JPG", title: "EROSÃO PRAD" },
  { id: 2, image: "/img/casos_reais/3_CAPTACAO_SUPERFICIAL_OUTORGA_1.jpeg", title: "CAPTACAO SUPERFICIAL" },
  { id: 3, image: "/img/casos_reais/5_PLANTIO_DE_MUDAS_PTRF.jpg", title: "PLANTIO DE MUDAS" },
  { id: 4, image: "/img/casos_reais/7_GESTAO_DE_RESIDUOS_URBANO.jpg", title: "GESTAO DE RESIDUOS URBANO" },
  { id: 5, image: "/img/casos_reais/4_INVENTARIO_FLORESTAL_CORTE_DE_ARVORES.jpg", title: "CORTE DE ARVORES" },
  { id: 6, image: "/img/casos_reais/1_BIODIGESTOR_LICENCIAMENTO_RURAL.jpeg", title: "BIODIGESTOR RURAL" },
  { id: 7, image: "/img/casos_reais/6_TALUDE_PRAD.jpg", title: "TALUDE PRAD" },
  { id: 8, image: "/img/casos_reais/3_CAPTACAO_SUBTERRANEA_OUTORGA.jpeg", title: "CAPTACAO SUBTERRANEA" },
  { id: 9, image: "/img/casos_reais/5_ENRIQUECIMENTO_PTRF.jpg", title: "ENRIQUECIMENTO PTRF" },
  { id: 10, image: "/img/casos_reais/4_CORTE_DE_ARVORES_ISOLADAS_CORTE_DE_ARVORES.JPG", title: "CORTE DE ARVORES" },
  { id: 11, image: "/img/casos_reais/7_GESTAO_DE_RESIDUOS_RURAL.JPG", title: "GESTAO DE RESIDUOS " },
  { id: 12, image: "/img/casos_reais/3_CAPTACAO_SUPERFICIAL_OUTORGA_2.jpg", title: "CAPTACAO SUPERFICIAL" },
  { id: 13, image: "/img/casos_reais/6_EROSÃO_PRAD_2.JPG", title: "EROSÃO PRAD" },
  { id: 14, image: "/img/casos_reais/1_CULTURAS_ANUAIS_E_PERENTES_LICENCIAMENTO_AMBIENTAL_RURAL.png", title: "LICENCIAMENTO AMBIENTAL" },
  { id: 15, image: "/img/casos_reais/5_PLANTIO_DE_MUDAS_2_PTRF.jpg", title: "PLANTIO DE MUDAS PTRF" },
  { id: 16, image: "/img/casos_reais/4_INVENTARIO_FLORESTAL_2_CORTE_DE_ARVORES.jpg", title: "INVENTARIO FLORESTAL" },
];

// --- DADOS DOS SERVIÇOS (Pasta saida_700x260) ---
const SERVICES_DATA = [
  { 
    id: 1, 
    icon: Sprout, 
    title: "Licenciamento Ambiental Rural", 
    image: "/img/1.png", 
    subtitle: "Processo que ajuda a regularizar as atividades feitas na propriedade, garantindo que a produção aconteça de forma correta e sem prejudicar o meio ambiente.",
    fullText: `O Licenciamento Ambiental Rural é um processo que ajuda a regularizar as atividades feitas na propriedade, garantindo que a produção aconteça de forma correta e sem prejudicar o meio ambiente. Por meio desse procedimento, o órgão ambiental verifica se as práticas de agricultura, pecuária, plantio de florestas ou extração de recursos estão dentro das regras. O licenciamento evita problemas como erosão do solo, contaminação da água e corte indevido de vegetação nativa. Ele inclui a entrega de documentos, visitas técnicas e orientações sobre o que deve ser feito. Assim, o produtor trabalha com segurança, tranquilidade e respeito ao Cerrado, conciliando produção e conservação.`
  },
  { 
    id: 2, 
    icon: Building2, 
    title: "Licenciamento Ambiental Urbano", 
    image: "/img/2.png", 
    subtitle: "Processo que garante que obras, comércios, indústrias e outros empreendimentos funcionem na cidade sem trazer problemas para o meio ambiente nem para a população.",
    fullText: `O Licenciamento Ambiental Urbano é o processo que garante que obras, comércios, indústrias e outros empreendimentos funcionem na cidade sem trazer problemas para o meio ambiente nem para a população. Ele avalia pontos como barulho, fumaça, geração de resíduos, uso do solo e preservação de áreas verdes. O órgão ambiental faz análises e vistorias para verificar se tudo está dentro das regras. O objetivo é evitar transtornos, organizar o crescimento da cidade e garantir qualidade de vida para todos. Além disso, o licenciamento define cuidados que o empreendimento deve seguir para manter suas atividades de forma correta e sustentável.`
  },
  { 
    id: 3, 
    icon: Droplet, 
    title: "Outorga de Uso da Água", 
    image: "/img/3.png", 
    subtitle: "Autorização que permite ao produtor usar água de rios, córregos, poços ou represas de forma regularizada.",
    fullText: `A Outorga de Uso da Água é a autorização que permite ao produtor usar água de rios, córregos, poços ou represas de forma regularizada. Ela é necessária para atividades como irrigação, consumo animal, abastecimento, pequenas indústrias e construção de barraginhas ou represas. O objetivo da outorga é garantir que todos tenham acesso à água sem prejudicar os vizinhos ou secar o manancial. Na análise, o órgão ambiental verifica a quantidade de água disponível, o local da captação e o tipo de uso. Além de dar segurança ao produtor, a outorga evita problemas legais e ajuda a preservar a água para o futuro, especialmente no Cerrado.`
  },
  { 
    id: 4, 
    icon: TreeDeciduous, 
    title: "Corte Legal de Árvores", 
    image: "/img/4.png", 
    subtitle: "Autorização que permite retirar uma árvore da propriedade de forma regularizada e dentro das regras.",
    fullText: `O Corte Legal de Árvores é a autorização que permite retirar uma árvore da propriedade de forma regularizada e dentro das regras. Ele é necessário quando a árvore está atrapalhando a construção de alguma obra, a ampliação de áreas agrícolas ou quando apresenta riscos, como tronco oco, queda ou ataque de pragas. Um profissional habilitado faz a vistoria para avaliar a espécie, o tamanho e as condições da árvore. Com base nessa análise, o órgão ambiental informa quais cuidados devem ser tomados e, quando necessário, pede o plantio de novas mudas. Esse processo evita problemas legais e garante que o manejo seja feito com segurança e respeito ao meio ambiente.`
  },
  { 
    id: 5, 
    icon: Leaf, 
    title: "Reconstituição de Flora - PTRF", 
    image: "/img/5.png", 
    subtitle: "Plano usado para recuperar áreas da propriedade que foram degradadas ou perderam vegetação nativa.",
    fullText: `O Projeto Técnico de Reconstituição de Flora (PTRF) é um plano usado para recuperar áreas da propriedade que foram degradadas ou perderam vegetação nativa. Ele orienta como fazer o replantio das espécies corretas do bioma, como o Cerrado, e como cuidar da área para que a vegetação volte a crescer de forma saudável. O estudo inclui um diagnóstico do local, a escolha das mudas, o planejamento do plantio e as técnicas de conservação do solo. Muitas vezes, o PTRF é exigido como compensação ambiental. Além do plantio, o projeto indica como monitorar e manter a área até que ela esteja totalmente recuperada.`
  },
  { 
    id: 6, 
    icon: Mountain, 
    title: "Recuperação de Áreas (PRAD)", 
    image: "/img/6.png", 
    subtitle: "Plano que orienta como recuperar um local da propriedade que sofreu algum tipo de dano, como desmatamento, erosão, mineração ou mau uso do solo.",
    fullText: `O Projeto de Recuperação de Áreas Degradadas (PRAD) é um plano que orienta como recuperar um local da propriedade que sofreu algum tipo de dano, como desmatamento, erosão, mineração, queimadas ou mau uso do solo. Ele mostra, passo a passo, o que precisa ser feito para que a área volte a ser segura, produtiva e com equilíbrio ambiental. O PRAD indica as técnicas corretas de correção, plantio e manejo, ajudando o produtor a recuperar o solo e a vegetação da forma certa. É um documento importante para evitar problemas futuros e garantir que a terra continue saudável para uso e preservação.`
  },
  { 
    id: 7, 
    icon: Recycle, 
    title: "Gestão de Resíduos Urbanos", 
    image: "/img/8.png", 
    subtitle: "Documento que orienta como lidar corretamente com o lixo gerado por empresas, comércios, obras e indústrias.",
    fullText: `O Programa de Gestão de Resíduos Sólidos (PGRS) é um documento que orienta como lidar corretamente com o lixo gerado por empresas, comércios, obras e indústrias. Ele organiza todos os passos: separar os resíduos, armazenar do jeito certo, transportar com segurança e dar a destinação final adequada. O programa também define quem é responsável por cada etapa e garante que tudo esteja de acordo com as leis ambientais. Um PGRS bem feito ajuda a evitar contaminação do solo, da água e do ar, reduz custos e mantém o ambiente limpo e seguro. É uma ferramenta essencial para trabalhar com responsabilidade e evitar problemas ambientais.`
  },
  { 
    id: 8, 
    icon: Tractor, 
    title: "Gestão de Resíduos Rural", 
    image: "/img/7.png", 
    subtitle: "Plano que orienta como cuidar corretamente dos resíduos gerados na fazenda, como embalagens e materiais de oficina.",
    fullText: `O Programa de Gestão de Resíduos Sólidos (PGRS) é um plano que orienta como cuidar corretamente dos resíduos gerados na fazenda, como embalagens, restos de materiais, resíduos de oficina, lixo doméstico e outros descartes do dia a dia rural. Ele mostra, passo a passo, como separar cada tipo de resíduo, armazenar de forma segura, evitar contaminação e encaminhar tudo para a destinação correta, seja coleta seletiva, reciclagem, retorno de embalagens ou descarte autorizado. O PGRS também define as responsabilidades dentro da propriedade e garante que as práticas sigam as leis ambientais. Um programa bem organizado evita a poluição do solo, da água e do ar, reduz riscos para pessoas e animais e mantém a fazenda mais limpa e segura.`
  },
  { 
    id: 9, 
    icon: FileText, 
    title: "Estudos Ambientais Diversos", 
    image: "/img/9.png", 
    subtitle: "Análises feitas para entender como uma atividade ou empreendimento pode afetar o meio ambiente.",
    fullText: `Os estudos ambientais são análises feitas para entender como uma atividade ou empreendimento pode afetar o meio ambiente. Alguns estudos ambientais oferecidos são: caracterização ambiental, monitoramento de qualidade, vistorias, pareceres técnicos. Eles avaliam aspectos como solo, água, vegetação, animais, clima, barulho e até as características das pessoas que vivem na região. Esses estudos ajudam no processo de licenciamento e no planejamento das atividades, mostrando o que pode causar impacto e quais cuidados devem ser tomados. Com base neles, o órgão ambiental orienta medidas para evitar, diminuir ou compensar danos. Esse trabalho garante mais segurança, transparência e responsabilidade.`
  },
  { 
    id: 10, 
    icon: BookOpen, 
    title: "Educação Ambiental Infantil",
    image: "/img/10.png", 
    subtitle: "Atividades que ensinam, de maneira simples e divertida, como cuidar do planeta no dia a dia.",
    fullText: `A educação ambiental é um conjunto de atividades que ensina, de maneira simples e divertida, como cuidar do planeta no dia a dia. Para as crianças, ela ajuda a criar desde cedo o hábito de economizar água e energia, separar o lixo, preservar os animais e respeitar as plantas. As atividades costumam ser lúdicas, com histórias, jogos, desenhos e brincadeiras ao ar livre, que facilitam o aprendizado. Para a comunidade em geral, a educação ambiental mostra como pequenas atitudes fazem diferença: jogar lixo no lugar certo, evitar desperdícios, reaproveitar materiais e proteger áreas verdes. No fim, a educação ambiental une crianças, famílias e escolas em um mesmo objetivo: cuidar da natureza e construir um futuro mais saudável.`
  },
  { 
    id: 11, 
    icon: Factory, 
    title: "Educação Ambiental Industrial",
    image: "/img/11.png", 
    subtitle: "Ações que orientam colaboradores sobre como reduzir impactos e adotar práticas mais responsáveis no trabalho.",
    fullText: `A educação ambiental nas indústrias é um conjunto de ações que orienta os colaboradores sobre como reduzir impactos e adotar práticas mais responsáveis no dia a dia de trabalho. Ela mostra, de forma clara e prática, como atitudes simples contribuem para a preservação do meio ambiente, como economizar água e energia, separar corretamente os resíduos, evitar desperdícios e seguir os procedimentos de segurança ambiental. Essas atividades podem incluir treinamentos, palestras, diálogos de segurança, campanhas internas e materiais informativos. O objetivo é criar uma cultura de responsabilidade, onde cada colaborador entende seu papel na proteção do meio ambiente. Assim, empresa, colaboradores e comunidade são beneficiados.`
  },
];

const NAV_ITEMS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
];

// --- COMPONENTES ---

const BrandLogo = () => (
  <div className="flex items-center justify-center select-none cursor-pointer">
    <img 
      src="/img/LOGO_GM.png" 
      alt="Gabriel Machado Projetos Ambientais" 
      className="h-28 w-auto object-contain"
    />
  </div>
);

const ServiceModal = ({ service, onClose }) => {
  if (!service) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fadeIn" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-gray-200 transition z-10">
          <X size={24} className="text-[#034C2C]" />
        </button>
        
        <div className="h-64 w-full bg-gray-200 relative">
          <img 
            src={service.image} 
            alt={service.title}
            className="w-full h-full object-cover" 
            onError={(e) => e.target.src = "https://images.unsplash.com/photo-1625246333195-58197bdc0abb?q=80&w=800"} 
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <h3 className="text-2xl md:text-3xl font-bold text-white font-montserrat drop-shadow-md">{service.title}</h3>
           </div>
        </div>
        
        <div className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[#E8E8E8] rounded-full">
              <service.icon className="w-6 h-6 text-[#034C2C]" />
            </div>
            <span className="text-[#1BA7A5] font-bold uppercase text-sm tracking-wider">Detalhes do Serviço</span>
          </div>
          
          <div className="prose prose-green max-w-none">
            {service.fullText.split('\n').map((paragraph, index) => (
              <p key={index} className="text-[#4B4B4B] font-lato text-lg leading-relaxed mb-4 text-justify">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-100 flex justify-end">
            <a 
              href={BRAND.links.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#4CAF50] text-white px-6 py-3 rounded-lg font-bold hover:bg-[#034C2C] transition-colors flex items-center gap-2 w-full md:w-auto justify-center"
            >
              Solicitar Orçamento <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="inicio" className="relative h-[600px] md:h-[700px] w-full overflow-hidden bg-black">
      {SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ zIndex: index === current ? 10 : 0 }}
        >
          {/* Ajuste de imagem: object-cover preenche tudo, object-center centraliza */}
          <picture>
            <source media="(max-width: 768px)" srcSet={slide.imageMobile} />
            <img 
              src={slide.image} 
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-cover object-center"
              onError={(e) => e.target.src = "https://images.unsplash.com/photo-1625246333195-58197bdc0abb?q=80&w=1920"} 
            />
          </picture>
          {/* Fundo com gradiente para garantir leitura do texto à esquerda e visibilidade da imagem à direita */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-black/20 to-transparent" />
          
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className="max-w-2xl text-white animate-fadeInLeft">
              <div className="inline-block px-3 py-1 mb-4 border-l-4 border-[#4CAF50] bg-white/10 backdrop-blur-sm">
                <span className="text-sm uppercase tracking-wider font-bold font-roboto-condensed">
                  Projeto e execução
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight font-montserrat drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="text-lg md:text-xl text-gray-100 mb-8 font-lato font-light border-l border-white/30 pl-4 drop-shadow-md">
                {slide.text}
              </p>
              <a 
                href={BRAND.links.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#4CAF50] hover:bg-[#034C2C] text-white px-8 py-3 rounded-full font-bold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 uppercase text-sm tracking-wide font-montserrat"
              >
                Solicitar Orçamento
              </a>
            </div>
          </div>
        </div>
      ))}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
        {SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? 'bg-[#4CAF50] w-8' : 'bg-white/50 w-2 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

const MissionBar = () => (
  <section className="bg-[#E8E8E8] relative">
    <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#4CAF50] via-[#1BA7A5] to-[#034C2C]" />
    <div className="max-w-6xl mx-auto px-6 py-10 text-center relative z-10">
      <div className="absolute top-4 left-4 opacity-10">
        <Quote size={48} className="text-[#034C2C]" />
      </div>
      <p className="text-xl md:text-3xl text-[#034C2C] font-medium leading-relaxed font-montserrat italic">
        Fazemos hoje para garantir o futuro próspero das próximas gerações, &nbsp;
        <span className="text-[#1BA7A5] font-semibold md:whitespace-nowrap"> agindo localmente e pensando globalmente</span>.
      </p>
    </div>
  </section>
);

const AboutSection = () => (
  <section id="sobre" className="py-20 bg-white relative overflow-hidden">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="/img/selfie2.png" 
        alt="Background" 
        className="w-full h-full object-cover object-[60%_50%] opacity-40 scale-125" 
      />
      <div className="absolute inset-0 bg-white/40"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#4CAF50]/20 rounded-full z-0 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#1BA7A5]/20 rounded-full z-0 group-hover:scale-110 transition-transform duration-500" />
          <img 
            src="./img/selfie1-min.png" 
            alt="Engenheiro Agrônomo em campo" 
            className="relative z-10 rounded-2xl shadow-2xl w-full object-cover object-[50%_25%] h-[400px] md:h-[550px] border-4 border-white transition-transform duration-500 group-hover:scale-[1.01]"
          />
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-xl z-20 border-l-4 border-[#034C2C] transform transition-all duration-500 hover:-translate-y-1">
            <p className="text-[#034C2C] font-bold font-montserrat text-lg whitespace-nowrap">Gabriel de O. Machado</p>
            <p className="text-[#1BA7A5] text-xs md:text-sm font-bold uppercase tracking-wide mt-1">ENG. AMBIENTAL, M.SC MEIO AMBIENTE E RECURSOS HÍDRICOS</p>
          </div>
        </div>
        
        <div className="flex flex-col justify-center">
          <div className="max-w-md">
            <h2 className="text-[#1BA7A5] font-bold uppercase tracking-widest mb-2 font-roboto-condensed">Formação e Conhecimento</h2>
            <h3 className="text-3xl font-bold text-[#034C2C] mb-6 font-montserrat">
              Conheça o profissional responsável pelas entregas
            </h3>
            <p className="text-[#4B4B4B] font-lato text-base mb-6 leading-relaxed text-justify">
              Com vasta experiência em projetos ambientais, dedico minha carreira a conectar a produtividade agrícola e industrial com a conformidade jurídica e preservação ambiental.
            </p>
            
            <div className="grid grid-cols-1 gap-3 mt-6">
              {[
                "Consultoria Ambiental", 
                "Gestão Ambiental", 
                "Gestão de Recursos Hídricos", 
                "Elaboração e Execução de Projetos Ambientais", 
                "Acompanhamento de Condicionantes Ambientais",
                "Perícias Ambientais"
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-[#4CAF50] flex-shrink-0" />
                  <span className="text-[#4B4B4B] font-medium font-lato text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProjectsSection = () => (
  <section id="projetos" className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h2 className="text-[#1BA7A5] font-bold uppercase tracking-widest mb-2 font-roboto-condensed">
          Projetos Realizados
        </h2>
        <h3 className="text-3xl md:text-4xl font-bold text-[#034C2C] font-montserrat">
          Resultados
        </h3>
        <div className="w-20 h-1 bg-[#4CAF50] mx-auto mt-4 rounded-full" />
      </div>
      <div className="max-w-4xl mx-auto text-justify">
        <p className="text-[#4B4B4B] font-lato text-lg leading-relaxed">
          Possuo experiência prática na coordenação e responsabilidade técnica de mais de 50 ARTs em projetos ambientais. Minha atuação inclui a coleta de dados em campo e interpretação de dados em escritório, supervisão de equipes multidisciplinares e a elaboração de entregáveis técnicos essenciais para a tomada de decisão. Também realizo a interface direta com órgãos ambientais, conduzindo processos para obtenção de licenças e autorizações, garantindo conformidade com a legislação vigente e a qualidade dos resultados apresentados.
        </p>
      </div>
    </div>
  </section>
);

const GallerySlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % GALLERY_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % GALLERY_SLIDES.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + GALLERY_SLIDES.length) % GALLERY_SLIDES.length);

  return (
    <section className="relative h-[600px] md:h-[700px] w-full overflow-hidden bg-white">
      {GALLERY_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ zIndex: index === current ? 10 : 0 }}
        >
          
          <img 
            src={slide.image} 
            alt={slide.title}
            className="absolute inset-0 w-full h-full object-contain relative z-10"
            onError={(e) => e.target.src = "https://images.unsplash.com/photo-1625246333195-58197bdc0abb?q=80&w=1920"} 
          />
          
          <div className="absolute bottom-10 left-0 right-0 text-center z-30 px-4">
             <h3 
               className="text-white text-2xl md:text-3xl font-montserrat font-bold"
               style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.7)' }}
             >
               {slide.title}
             </h3>
          </div>
        </div>
      ))}

      <button 
        onClick={prevSlide} 
        className="absolute left-4 top-1/2 -translate-y-1/2 z-40 bg-white/80 hover:bg-white p-3 rounded-full text-[#1BA7A5] transition-all shadow-md backdrop-blur-sm"
      >
        <ArrowRight className="rotate-180" size={32} />
      </button>
      
      <button 
        onClick={nextSlide} 
        className="absolute right-4 top-1/2 -translate-y-1/2 z-40 bg-white/80 hover:bg-white p-3 rounded-full text-[#1BA7A5] transition-all shadow-md backdrop-blur-sm"
      >
        <ArrowRight size={32} />
      </button>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-3 z-40">
        {GALLERY_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === current ? 'bg-[#1BA7A5] w-8' : 'bg-gray-300 w-2 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); 
    if (value.length > 11) value = value.slice(0, 11); 

    let formattedValue = value;
    if (value.length > 2) {
      formattedValue = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    }
    if (value.length > 7) {
      formattedValue = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    }

    setFormData({ ...formData, phone: formattedValue });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendMessage = () => {
    const { name, phone, message } = formData;
    
    const rawPhone = phone.replace(/\D/g, '');
    if (rawPhone.length < 10) {
      alert("Por favor, insira um número de telefone válido com DDD.");
      return;
    }

    if (!name || !message) {
      alert("Por favor, preencha todos os campos.");
      return;
    }

    const text = `Olá Gabriel, me chamo *${name}*.\n\n${message}\n\nMeu contato é: ${phone}`;
    const encodedText = encodeURIComponent(text);
    
    const url = `https://wa.me/${BRAND.links.whatsappDestino}?text=${encodedText}`;
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Allura&family=Lato:wght@300;400;700&family=Montserrat:wght@400;600;700&family=Roboto+Condensed:wght@400;700&display=swap');
        .font-montserrat { font-family: 'Montserrat', sans-serif; }
        .font-lato { font-family: 'Lato', sans-serif; }
        .font-roboto-condensed { font-family: 'Roboto Condensed', sans-serif; }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn { animation: fadeIn 0.2s ease-out forwards; }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeInLeft { animation: fadeInLeft 1s ease-out forwards; }
      `}</style>

      {/* HEADER */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-white shadow-md py-1' : 'bg-white/90 backdrop-blur-md py-2'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <BrandLogo />
          
          <nav className="hidden md:flex space-x-8 items-center">
            {NAV_ITEMS.map((item) => (
              <button 
                key={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-[#4B4B4B] hover:text-[#034C2C] font-semibold uppercase text-sm tracking-wide transition-colors font-montserrat bg-transparent border-none cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <a 
              href={BRAND.links.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-[#128C7E] transition-colors shadow-lg font-montserrat border-none cursor-pointer decoration-none flex items-center gap-2"
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="w-5 h-5 text-white">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471.048-.67.348-.197.3-.772.964-.947 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.304-5.235c0-5.453 4.435-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.078 0c-6.527 0-11.829 5.303-11.829 11.828a11.804 11.804 0 001.839 6.273L0 24l6.056-1.955a11.807 11.807 0 005.996 1.653h.004c6.527 0 11.83-5.303 11.83-11.828 0-3.16-1.23-6.132-3.465-8.368" />
              </svg>
              Falar no WhatsApp
            </a>
          </nav>

          <button 
            className="md:hidden text-[#034C2C] bg-transparent border-none cursor-pointer"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white absolute w-full border-t border-gray-100 shadow-lg">
            <div className="flex flex-col p-4 space-y-4">
              {NAV_ITEMS.map((item) => (
                <button 
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="text-[#4B4B4B] font-bold py-2 text-left hover:text-[#4CAF50] border-b border-gray-100 bg-transparent cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="pt-20 md:pt-24">
        <HeroSlider />
        <MissionBar />
        <AboutSection />

        {/* SERVIÇOS */}
        <section id="servicos" className="py-20 bg-[#F5F5F5] relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#4CAF50] via-[#1BA7A5] to-[#034C2C]" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-[#1BA7A5] font-bold uppercase tracking-widest mb-2 font-roboto-condensed">Regularização Ambiental</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-[#034C2C] font-montserrat">Soluções Integradas para clientes e parceiros</h3>
              <div className="w-20 h-1 bg-[#4CAF50] mx-auto mt-4 rounded-full" />
              <p className="mt-4 text-[#4B4B4B] font-lato text-justify">Ofereço soluções integradas em consultoria ambiental, unindo análise técnica, conformidade legal para atender às demandas de clientes e parceiros. Atuo desde o diagnóstico ambiental até a implementação de medidas corretivas, elaboração de licenciamentos, monitoramentos, estudos e planos de gestão.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {SERVICES_DATA.map((service) => (
                <div 
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-[#1BA7A5] hover:border-[#034C2C] hover:-translate-y-2 cursor-pointer flex flex-col items-start h-full"
                >
                  <div className="w-14 h-14 bg-[#E8E8E8] rounded-full flex items-center justify-center mb-6 group-hover:bg-[#034C2C] transition-colors duration-300">
                    <service.icon className="w-7 h-7 text-[#034C2C] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#034C2C] mb-3 font-montserrat">{service.title}</h3>
                  <p className="text-[#4B4B4B] font-lato leading-relaxed text-sm mb-4 line-clamp-3 text-justify">
                    {service.subtitle}
                  </p>
                  <span className="mt-auto text-[#1BA7A5] font-bold text-sm uppercase tracking-wider flex items-center gap-1 group-hover:gap-2 transition-all">
                    Ler mais <ArrowRight size={14} />
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#4CAF50] via-[#1BA7A5] to-[#034C2C]" />
        </section>

        <ProjectsSection />
        
        <GallerySlider />

        <div className="h-20 w-full bg-white" />
        
        <div className="w-full h-2 bg-gradient-to-r from-[#4CAF50] via-[#1BA7A5] to-[#034C2C]" />

        {/* CONTATO */}
        <section id="contato" className="bg-[#034C2C] py-20 text-white relative overflow-hidden">
          {/* Imagem de Fundo Adicionada com Overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/img/12.png" 
              alt="Fundo Contato" 
              className="hidden md:block w-full h-full object-cover"
              onError={(e) => e.target.style.display = 'none'} 
            />
            <img 
              src="/img/12_mobile.png" 
              alt="Fundo Contato" 
              className="block md:hidden w-full h-full object-cover"
              onError={(e) => e.target.style.display = 'none'} 
            />
            {/* Overlay para escurecer a imagem e garantir legibilidade */}
            <div className="absolute inset-0 bg-[#034C2C]/50"></div>
          </div>

          <Leaf className="absolute top-10 left-10 text-white/5 w-64 h-64 -rotate-45 z-0" />
          <div className="absolute bottom-0 right-0 w-1/2 h-full bg-[#1BA7A5]/10 transform skew-x-12 z-0" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid md:grid-cols-12 gap-8">
              <div className="md:col-span-7 lg:col-span-8">
                <h2 className="text-[#4CAF50] font-bold uppercase tracking-widest mb-2 font-roboto-condensed">Fale Comigo</h2>
                <h3 className="text-3xl font-bold mb-6 font-montserrat">
                  Regularize seu empreendimento<br />
                  rural ou urbano
                </h3>
                <p className="text-gray-300 mb-8 font-lato text-lg md:whitespace-nowrap">
                  Entre em contato para agendar uma visita técnica ou solicitar um orçamento.
                </p>
                
                <div className="space-y-6">
                  <a href={BRAND.links.whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group cursor-pointer no-underline">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <svg viewBox="0 0 24 24" width="24" height="24" fill="#25D366" className="w-6 h-6">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471.048-.67.348-.197.3-.772.964-.947 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.008-.57-.008-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.304-5.235c0-5.453 4.435-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.078 0c-6.527 0-11.829 5.303-11.829 11.828a11.804 11.804 0 001.839 6.273L0 24l6.056-1.955a11.807 11.807 0 005.996 1.653h.004c6.527 0 11.83-5.303 11.83-11.828 0-3.16-1.23-6.132-3.465-8.368" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-lato">Telefone / WhatsApp</p>
                      <p className="text-xl font-bold font-montserrat text-white">(34) 98856-3760</p>
                    </div>
                  </a>
                  
                  <a href="mailto:gabrielmachadopam@gmail.com" className="flex items-center space-x-4 group cursor-pointer no-underline">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <svg viewBox="0 0 24 24" width="24" height="24" className="w-6 h-6">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-lato">E-mail</p>
                      <p className="text-base font-bold font-montserrat text-white break-all">gabrielmachadopam@gmail.com</p>
                    </div>
                  </a>

                   <a href={BRAND.links.lattes} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 group cursor-pointer no-underline">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                      <svg viewBox="0 0 512 512" width="24" height="24" className="w-6 h-6" fill="#00559C">
                        <path transform="matrix(1 0 0 -1 0 512)" d="M97.8721 13.2676c-46.3379 94.9482 -73.9062 152.289 -73.9062 153.712c0 2.32227 2.83105 2 30.6719 -3.45898c48.9648 -9.61426 75.126 -12.3271 118.735 -12.3428c57.6973 -0.015625 104.681 9.12207 141.185 27.4844c19.3115 9.71484 30.9258 18.3271 40.4365 29.9932c11.7168 14.3779 15.4805 24.2803 15.6152 40.9463c0.119141 15.8525 -2.01758 24.2119 -11.1904 43.6084c-3.62891 7.66504 -6.81641 16.4629 -7.12012 19.5498c-0.475586 4.96875 -0.0683594 5.68066 3.59375 6.10352c8.00293 0.949219 47.5078 -37.4023 62.0547 -60.2402c25.0762 -39.3857 27.1123 -81.9932 5.88477 -123.195c-13.0391 -25.3135 -27.4502 -42.8271 -51.5771 -62.7334c-40.0986 -33.0625 -86.708 -56.0869 -151.068 -74.6357c-34.5713 -9.96973 -90.4717 -22.0586 -101.984 -22.0586c-2.44043 0 -7.01953 8.00293 -21.2959 37.2832zM110.776 166.388c-45.0166 5.83203 -82.791 10.9033 -83.9609 11.2754c-2 0.644531 -9.1543 24.5156 -13.1904 43.9473c-1.01758 4.91699 -2.50977 17.9385 -3.32324 28.958c-3.62988 49.1699 7.06934 83.165 35.7393 113.734c48.543 51.7119 152.477 58.0029 269.736 16.3281c20.583 -7.32422 28.7549 -12.4111 24.9756 -15.5811c-2.79688 -2.33984 -21.7539 -2.30566 -54.5098 0.102539c-51.2041 3.76367 -90.1826 -3.35742 -110.274 -20.1768c-30.5879 -25.6016 -25.9238 -81.7236 13.5303 -162.682c4.27344 -8.76562 8.5791 -17.3447 9.56348 -19.0908c2.29004 -4.01758 0.62793 -7.74902 -3.35742 -7.56152c-1.69727 0.0810547 -39.915 4.91113 -84.9287 10.7451v0.000976562zM261.792 210.436c-35.9277 6.45996 -68.2266 28.7383 -78.6543 54.2207c-5.00195 12.2422 -4.76465 28.2139 0.576172 37.7754c4.83301 8.64746 17.3105 18.6494 28.4844 22.8379c18.5996 6.96777 51.1699 4.18848 74.9072 -6.40918c22.5322 -10.0547 42.5068 -27.7383 49.9316 -44.1846c9.5293 -21.1084 1.59277 -44.6602 -18.8203 -55.9004c-13.5312 -7.44336 -39.8271 -11.3262 -56.4424 -8.3418h0.0175781v0.00195312z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-lato">Currículo Lattes</p>
                      <p className="text-lg font-bold font-montserrat text-white">Acessar Curr��culo</p>
                    </div>
                  </a>
                </div>

                <div className="mt-10 flex space-x-4">
                  <a href={BRAND.links.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-lg hover:bg-gray-100 transition-colors text-[#E1306C]">
                    <Instagram size={24} />
                  </a>
                  <a href={BRAND.links.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-white rounded-lg hover:bg-gray-100 transition-colors text-[#0077B5]">
                    <Linkedin size={24} />
                  </a>
                </div>
              </div>

              <div className="md:col-span-5 lg:col-span-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 shadow-2xl">
                <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-white font-bold text-sm mb-1 font-montserrat">Nome Completo</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-white/90 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#4CAF50] text-gray-800 transition-colors" 
                      placeholder="Seu nome" 
                    />
                  </div>
                  <div>
                    <label className="block text-white font-bold text-sm mb-1 font-montserrat">Telefone / WhatsApp</label>
                    <input 
                      type="tel" 
                      name="phone"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      className="w-full bg-white/90 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#4CAF50] text-gray-800 transition-colors" 
                      placeholder="(XX) XXXXX-XXXX" 
                    />
                  </div>
                  <div>
                    <label className="block text-white font-bold text-sm mb-1 font-montserrat">Mensagem</label>
                    <textarea 
                      rows="4" 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full bg-white/90 border border-gray-200 rounded-lg px-4 py-2.5 focus:outline-none focus:border-[#4CAF50] text-gray-800 transition-colors" 
                      placeholder="Como posso ajudar?"
                    ></textarea>
                  </div>
                  <button 
                    type="button" 
                    onClick={handleSendMessage}
                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold py-4 rounded-lg transition-colors uppercase tracking-wide font-montserrat flex items-center justify-center gap-2"
                  >
                    Enviar Mensagem no WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1e2320] border-t border-gray-800 py-8 text-center text-gray-500 text-sm font-lato">
        <p>© 2024 Gabriel Machado Projetos Ambientais. Todos os direitos reservados.</p>
      </footer>

      {selectedService && (
        <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
      )}
      <SpeedInsights />
    </div>
  );
}