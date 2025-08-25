import * as React from 'react';
import { Gamepad2, Users, Target, Rocket, CheckCircle2, ExternalLink, ArrowRight, Star, Code2, Trophy, Terminal, Cpu, Blocks, Sparkles } from 'lucide-react';
import logoArcode from './logoarcode.png';
import fotoHero from './fotohero.png';
import imagemBanner from './imagembanner.png';
import avell from './avell.png';
import logosicoob from './logosicoob.png';

function App() {
  const [isVisible, setIsVisible] = React.useState(false);
  const [matrixLines, setMatrixLines] = React.useState<number[]>([]);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setIsVisible(scrolled > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  React.useEffect(() => {
    setMatrixLines(Array.from({ length: 50 }, (_, i: number) => i));
  }, []);

  const handleFormLink = () => {
    window.open('https://pay.hotmart.com/Y98726823Q?bid=1744060158928', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#060C28] text-white overflow-x-hidden w-full">
      {/* Enhanced Tech Hero Section */}
      <header className="min-h-screen relative flex items-center overflow-hidden">
        {/* Matrix-like animation background */}
        <div className="matrix-bg">
          {matrixLines.map((i) => (
            <div
              key={i}
              className="matrix-line"
              style={{
                left: `${i * 2}%`,
                animationDelay: `${Math.random() * 2}s`,
                opacity: 0.1
              }}
            />
          ))}
        </div>

        {/* Tech grid overlay */}
        <div className="absolute inset-0 tech-grid opacity-20"></div>

        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 relative z-10 w-full max-w-full">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12">
              {/* Left side - Text content */}
              <div className="md:w-1/2 text-left space-y-6 sm:space-y-8 w-full">
                <div className="inline-flex items-center gap-2 bg-[#5F0EE4]/10 px-3 sm:px-4 py-2 rounded-full border border-[#5F0EE4]/20">
                  <Terminal className="w-4 h-4 text-[#00F961]" />
                  <span className="text-xs sm:text-sm font-medium">Primeira Escola de Games UGC do Brasil</span>
                </div>

                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6">
                  <span className="text-[#5F0EE4] animate-glow block mb-2">
                    <img src={logoArcode} alt="Logo Arcode" className="h-14 sm:h-20 w-auto object-contain" />
                  </span>
                  <span className="typing-effect text-xl sm:text-2xl md:text-3xl text-[#00F961]">
                    _desenvolvendo o futuro dos games
                  </span>
                </h1>

                <p className="text-base sm:text-xl text-gray-300 leading-relaxed">
                  Formamos a nova geração de criadores de experiências interativas e jogos dentro das maiores plataformas do mundo.
                </p>

                <div className="flex flex-wrap gap-3 sm:gap-6 mt-6 sm:mt-8">
                  <div className="flex items-center gap-2 sm:gap-3 bg-[#5F0EE4]/10 px-3 sm:px-4 py-2 rounded-lg">
                    <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-[#00F961]" />
                    <span className="text-sm sm:text-base">Fortnite/UEFN</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 bg-[#5F0EE4]/10 px-3 sm:px-4 py-2 rounded-lg">
                    <Code2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#00F961]" />
                    <span className="text-sm sm:text-base">Roblox</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 bg-[#5F0EE4]/10 px-3 sm:px-4 py-2 rounded-lg">
                    <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#00F961]" />
                    <span className="text-sm sm:text-base">Game Design</span>
                  </div>
                </div>

                <p className="text-xl sm:text-2xl gradient-text font-bold">
                  📌 Aprenda, crie e monetize no universo dos games.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full">
                  <button 
                    onClick={handleFormLink}
                    className="group bg-[#00F961] text-[#060C28] px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-[#00d954] transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-[#00F961]/20 text-sm sm:text-base"
                  >
                    QUERO SABER MAIS
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={handleFormLink}
                    className="group bg-[#5F0EE4] px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-[#4c0bb8] transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-[#5F0EE4]/20 text-sm sm:text-base">
                    CADASTRE-SE AGORA
                    <Star className="w-4 h-4 group-hover:rotate-45 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Right side - Tech illustration */}
              <div className="md:w-1/2 flex justify-center items-center relative mt-8 md:mt-0 w-full">
                <div className="relative w-full max-w-[90%] sm:max-w-[80%] md:max-w-[600px]">
                  <img 
                    src={fotoHero} 
                    alt="Tech Illustration" 
                    className="rounded-3xl shadow-xl w-full transform hover:scale-[1.02] transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 left-0 w-full h-[150px] bg-gradient-to-t from-[#060C28] to-transparent rounded-b-3xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#060C28] to-transparent"></div>
      </header>

      {/* Who We Are Section */}
      <section className="py-16 sm:py-24 bg-[#060C28] relative overflow-hidden">
        <div className="tech-grid absolute inset-0 opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-center">
            <div className="md:w-1/2 w-full">
              <div className="inline-flex items-center gap-2 bg-[#5F0EE4]/10 px-3 sm:px-4 py-2 rounded-full border border-[#5F0EE4]/20 mb-6 sm:mb-8">
                <Blocks className="w-4 h-4 text-[#00F961]" />
                <span className="text-xs sm:text-sm font-medium">Quem Somos</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8">
                Criando o Futuro da Educação para Games
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <p className="text-base sm:text-lg md:text-xl text-[#8F8F8F] leading-relaxed">
                  A <span className="text-[#00F961] font-semibold">ARCODE</span> nasceu de um ecossistema de inovação no mercado de games, sendo uma iniciativa da Hero Base + Level8 – empresas que revolucionam o cenário do Fortnite e do UGC.
                </p>
                <p className="text-base sm:text-lg md:text-xl text-[#8F8F8F] leading-relaxed">
                  Somos a primeira escola do Brasil especializada no ensino de User-Generated Content (UGC), preparando talentos para criar experiências dentro de plataformas como Fortnite/UEFN e Roblox.
                </p>
                <button 
                  onClick={handleFormLink}
                  className="group bg-[#5F0EE4] px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold hover:bg-[#4c0bb8] transition-all transform hover:scale-105 flex items-center gap-2 mt-6 sm:mt-8 text-sm sm:text-base">
                  QUERO SABER MAIS
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="md:w-1/2 relative w-full mt-8 md:mt-0">
              <div className="absolute inset-0 bg-gradient-to-r from-[#5F0EE4] to-[#00F961] rounded-3xl transform rotate-3 opacity-20"></div>
              <div className="flex justify-center">
                <img 
                  src={imagemBanner} 
                  alt="Arcode Banner" 
                  className="rounded-3xl shadow-2xl relative z-10 transform hover:scale-[1.02] transition-transform duration-300 max-w-[90%] sm:max-w-md w-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-16 sm:py-24 bg-[#0a1235] relative overflow-hidden">
        <div className="tech-grid absolute inset-0 opacity-5"></div>
        
        {/* Elementos decorativos */}
        <div className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-r from-[#5F0EE4] to-[#00F961] rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-r from-[#00F961] to-[#5F0EE4] rounded-full blur-3xl opacity-20"></div>
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#5F0EE4]/10 px-3 sm:px-4 py-2 rounded-full border border-[#5F0EE4]/20 mb-6 sm:mb-8">
              <Sparkles className="w-4 h-4 text-[#00F961]" />
              <span className="text-xs sm:text-sm font-medium">O Que Oferecemos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              Formação Profissional para Criadores de Games
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-[#8F8F8F] max-w-3xl mx-auto">
              Na ARCODE, você aprende de forma prática, com instrutores qualificados e uma metodologia focada em criação, tecnologia e monetização.
            </p>
          </div>

          {/* Cards principais */}
          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-16">
            {[
              {
                icon: <Code2 className="text-[#00F961] w-10 h-10 sm:w-14 sm:h-14" />,
                title: 'Desenvolvimento Prático',
                description: 'Aprenda a criar experiências interativas diretamente no Fortnite/UEFN e Roblox com projetos práticos que você pode adicionar ao seu portfólio.',
                features: ['Projetos reais', 'Feedback de especialistas', 'Acesso a recursos exclusivos'],
                accent: '#00F961'
              },
              {
                icon: <Gamepad2 className="text-[#5F0EE4] w-10 h-10 sm:w-14 sm:h-14" />,
                title: 'Game Design Avançado',
                description: 'Domine os princípios fundamentais de game design, mecânicas de jogo e sistemas de progressão que mantêm os jogadores engajados.',
                features: ['Prototipagem rápida', 'Level design', 'Balanceamento de gameplay'],
                accent: '#5F0EE4'
              },
              {
                icon: <Terminal className="text-[#00F961] w-10 h-10 sm:w-14 sm:h-14" />,
                title: 'Monetização e Carreira',
                description: 'Aprenda estratégias eficazes para monetizar seus jogos e construir uma carreira sustentável na indústria de games UGC.',
                features: ['Modelos de receita', 'Marketing para games', 'Conexões com a indústria'],
                accent: '#00F961'
              }
            ].map((item, index) => (
              <div key={index} 
                className="bg-[#060C28] p-6 sm:p-8 rounded-2xl transform hover:scale-[1.03] transition-all hover:shadow-lg hover:shadow-[#5F0EE4]/20 relative group overflow-hidden"
              >
                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#5F0EE4]/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="flex justify-center mb-4 sm:mb-6">
                    <div className={`p-3 sm:p-4 rounded-2xl bg-[${item.accent}]/10 mb-4 sm:mb-6`}>
                      {item.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-white">{item.title}</h3>
                  <p className="text-sm sm:text-base text-[#AFAFAF] mb-4 sm:mb-6">{item.description}</p>
                  
                  <ul className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                    {item.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-center gap-2">
                        <CheckCircle2 className="text-[#00F961] w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                        <span className="text-sm sm:text-base text-[#AFAFAF]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-3 sm:pt-4 border-t border-[#5F0EE4]/10">
                    <button 
                      onClick={handleFormLink}
                      className="text-[#00F961] flex items-center gap-1 font-medium hover:text-white transition-colors text-sm sm:text-base">
                      Saiba mais <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 transform group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recursos adicionais */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-10 sm:mb-16">
            <div className="bg-gradient-to-br from-[#060C28] to-[#0a1235] p-6 sm:p-8 rounded-2xl border border-[#5F0EE4]/10">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white">Mais do que cursos, uma comunidade</h3>
              
              <div className="space-y-3 sm:space-y-4">
                {[
                  'Acesso a eventos exclusivos com profissionais da indústria',
                  'Comunidade ativa de alunos e desenvolvedores',
                  'Hackathons e desafios com prêmios reais',
                  'Networking com estúdios e publishers parceiros'
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 sm:gap-4">
                    <div className="p-1.5 sm:p-2 rounded-full bg-[#5F0EE4]/10 text-[#00F961]">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <p className="text-sm sm:text-base text-[#AFAFAF]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-[#060C28] to-[#0a1235] p-6 sm:p-8 rounded-2xl border border-[#5F0EE4]/10">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-white">Metodologia exclusiva ARCODE</h3>
              
              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#5F0EE4]/20 flex items-center justify-center text-[#00F961] font-bold text-sm sm:text-base">01</div>
                  <div>
                    <h4 className="font-bold text-white text-base sm:text-lg">Aprenda</h4>
                    <p className="text-sm sm:text-base text-[#AFAFAF]">Conhecimento técnico e fundamentos</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#5F0EE4]/20 flex items-center justify-center text-[#00F961] font-bold text-sm sm:text-base">02</div>
                  <div>
                    <h4 className="font-bold text-white text-base sm:text-lg">Construa</h4>
                    <p className="text-sm sm:text-base text-[#AFAFAF]">Projetos práticos com mentoria</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#5F0EE4]/20 flex items-center justify-center text-[#00F961] font-bold text-sm sm:text-base">03</div>
                  <div>
                    <h4 className="font-bold text-white text-base sm:text-lg">Lance</h4>
                    <p className="text-sm sm:text-base text-[#AFAFAF]">Publique e monetize suas criações</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-[#5F0EE4]/10 to-[#00F961]/10 p-6 sm:p-10 rounded-3xl border border-[#5F0EE4]/20 relative overflow-hidden">
            {/* Background animation */}
            <div className="absolute inset-0 tech-grid opacity-10"></div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#00F961]/20 rounded-full blur-3xl"></div>
            
            <h3 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4 relative z-10">Pronto para começar sua jornada?</h3>
            <p className="text-base sm:text-lg md:text-xl text-[#AFAFAF] max-w-2xl mx-auto mb-6 sm:mb-8 relative z-10">
              Matricule-se agora e comece a desenvolver suas habilidades para criar experiências incríveis no mundo dos games.
            </p>
            <button 
              onClick={handleFormLink}
              className="group bg-[#00F961] text-[#060C28] px-6 sm:px-10 py-3 sm:py-5 rounded-xl font-bold hover:bg-[#00d954] transition-all transform hover:scale-105 flex items-center gap-2 mx-auto shadow-lg shadow-[#00F961]/20 relative z-10 text-sm sm:text-base">
              QUERO ME INSCREVER
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Career Opportunities Section */}
      <section className="py-16 sm:py-24 bg-[#060C28] relative overflow-hidden">
        <div className="tech-grid absolute inset-0 opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#5F0EE4]/10 px-3 sm:px-4 py-2 rounded-full border border-[#5F0EE4]/20 mb-6 sm:mb-8">
              <Rocket className="w-4 h-4 text-[#00F961]" />
              <span className="text-xs sm:text-sm font-medium">Oportunidades de Carreira</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              Do aprendizado ao mercado: a ARCODE te conecta ao futuro
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-16">
            {[
              {
                icon: <Gamepad2 className="text-[#00F961] w-10 h-10 sm:w-16 sm:h-16" />,
                title: 'Parcerias com estúdios e publishers',
                description: 'Conectamos você com as melhores oportunidades do mercado.'
              },
              {
                icon: <Target className="text-[#00F961] w-10 h-10 sm:w-16 sm:h-16" />,
                title: 'Projetos práticos e desafios reais',
                description: 'Aprenda na prática com projetos do mundo real.'
              },
              {
                icon: <ExternalLink className="text-[#00F961] w-10 h-10 sm:w-16 sm:h-16" />,
                title: 'Torne-se um criador reconhecido',
                description: 'Construa sua carreira no universo dos games.'
              }
            ].map((item, index) => (
              <div key={index} 
                className="bg-[#0a1235] p-6 sm:p-10 rounded-2xl text-center transform hover:scale-105 transition-all hover:shadow-lg hover:shadow-[#5F0EE4]/10">
                <div className="flex justify-center mb-4 sm:mb-6 animate-float">
                  <div className="p-3 sm:p-4 rounded-full bg-[#5F0EE4]/20">
                    {item.icon}
                  </div>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">{item.title}</h3>
                <p className="text-sm sm:text-lg text-[#8F8F8F]">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-xl sm:text-2xl mb-6 sm:mb-8 gradient-text font-bold">
              📌 Você não aprende só a criar. Aprende a viver do que ama.
            </p>
            <button 
              onClick={handleFormLink}
              className="group bg-[#5F0EE4] px-6 sm:px-10 py-3 sm:py-5 rounded-xl font-bold hover:bg-[#4c0bb8] transition-all transform hover:scale-105 flex items-center gap-2 mx-auto text-sm sm:text-base">
              QUERO FAZER PARTE DA ARCODE
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-10 sm:py-16 bg-[#060C28] relative overflow-hidden border-t border-[#5F0EE4]/10">
        <div className="tech-grid absolute inset-0 opacity-5"></div>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Nossos Parceiros
            </h2>
            <p className="text-sm sm:text-base text-[#8F8F8F] mt-2 sm:mt-3">
              Empresas que confiam e apoiam nosso trabalho
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-8 sm:gap-16">
            <div className="p-4 sm:p-6 rounded-xl transform hover:scale-105 transition-all duration-300 w-32 sm:w-40 h-24 sm:h-28 flex items-center justify-center">
              <img src={avell} alt="Logo Avell" className="max-w-full max-h-full object-contain" />
            </div>
            <div className="p-4 sm:p-6 rounded-xl transform hover:scale-105 transition-all duration-300 w-32 sm:w-40 h-24 sm:h-28 flex items-center justify-center">
              <img src={logosicoob} alt="Logo Sicoob" className="max-w-full max-h-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section - Super Clean */}
      <footer className="bg-[#0a1235] border-t border-[#5F0EE4]/10 py-8 sm:py-10">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Conteúdo do footer */}
          <div className="flex flex-col items-center">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4 sm:mb-5">
              <img src={logoArcode} alt="Logo Arcode" className="h-8 sm:h-10 w-auto object-contain" />
            </div>
            
            {/* Copyright */}
            <p className="text-xs text-white">© 2024 ARCODE. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-6 right-6 sm:bottom-8 sm:right-8 bg-[#5F0EE4] p-3 sm:p-4 rounded-full shadow-lg transform transition-all duration-300 hover:scale-110 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        }`}
      >
        <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 transform rotate-[-90deg]" />
      </button>
    </div>
  );
}

export default App;