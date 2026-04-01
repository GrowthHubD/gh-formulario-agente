const fs = require('fs');

const html_head = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GH - Forms</title>
  <link rel="icon" type="image/png" href="favicon.png" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            brand: { 50: '#f0ebff', 100: '#e0d5ff', 200: '#c2abff', 300: '#a380ff', 400: '#8B6FFF', 500: '#6B4EFF', 600: '#5538e0', 700: '#3f25b8', 800: '#2d1a90', 900: '#1c1060' },
            dark: { bg: '#0D0D14', surface: '#13131F', card: '#1A1A2E', border: '#2A2A40', hover: '#22223A' }
          },
          fontFamily: { sans: ['Inter', 'sans-serif'] },
          animation: { 'fade-in': 'fadeIn 0.4s ease forwards', 'slide-up': 'slideUp 0.4s ease forwards', 'draw': 'draw 0.6s ease forwards' },
          keyframes: {
            fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
            slideUp: { from: { opacity: '0', transform: 'translateY(24px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
            draw: { from: { 'stroke-dashoffset': '100' }, to: { 'stroke-dashoffset': '0' } }
          }
        }
      }
    }
  </script>
  <style>
    * { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
    body { background-color: #000000; color: #F0F0FF; font-family: 'Inter', sans-serif; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #13131F; }
    ::-webkit-scrollbar-thumb { background: #2A2A40; border-radius: 3px; }
    ::-webkit-scrollbar-thumb:hover { background: #6B4EFF; }
    .progress-fill { transition: width 0.5s cubic-bezier(0.4,0,0.2,1); }
    .step { display: none; margin-top: 2rem; animation: slideUp 0.45s ease forwards; }
    .step.active { display: block; }
    .card-option { background: #1A1A2E; border: 1.5px solid #2A2A40; border-radius: 12px; cursor: pointer; transition: all 0.2s ease; user-select: none; }
    .card-option:hover { border-color: #6B4EFF; background: #1F1F38; transform: translateY(-1px); }
    .card-option.selected { border-color: #6B4EFF; background: rgba(107,78,255,0.12); box-shadow: 0 0 0 1px #6B4EFF, 0 4px 20px rgba(107,78,255,0.15); }
    .card-option.selected .check-dot { opacity: 1; transform: scale(1); }
    .check-dot { opacity: 0; transform: scale(0.5); transition: all 0.2s ease; }
    .gh-input { background: #1A1A2E; border: 1.5px solid #2A2A40; border-radius: 10px; color: #F0F0FF; padding: 12px 16px; width: 100%; outline: none; transition: border-color 0.2s, box-shadow 0.2s; font-size: 15px; font-family: 'Inter', sans-serif; }
    .gh-input:focus { border-color: #6B4EFF; box-shadow: 0 0 0 3px rgba(107,78,255,0.15); }
    .gh-input::placeholder { color: #5A5A7A; }
    .gh-input.error { border-color: #FF4E4E; box-shadow: 0 0 0 3px rgba(255,78,78,0.1); }
    textarea.gh-input { resize: none; min-height: 100px; }
    input[type=range] { -webkit-appearance: none; width: 100%; height: 4px; background: #2A2A40; border-radius: 2px; outline: none; }
    input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%; background: #6B4EFF; cursor: pointer; border: 2px solid #0D0D14; box-shadow: 0 0 8px rgba(107,78,255,0.5); }
    .btn-primary { background: linear-gradient(135deg, #6B4EFF 0%, #8B6FFF 100%); color: white; border: none; border-radius: 12px; padding: 14px 32px; font-weight: 600; font-size: 15px; cursor: pointer; transition: all 0.2s ease; position: relative; overflow: hidden; width: 100%; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(107,78,255,0.35); }
    .btn-ghost { background: transparent; color: #8B8BA7; border: 1.5px solid #2A2A40; border-radius: 12px; padding: 13px 24px; font-weight: 500; font-size: 15px; cursor: pointer; transition: all 0.2s ease; width: 100%; text-align: center; }
    .btn-ghost:hover { border-color: #6B4EFF; color: #F0F0FF; background: rgba(107,78,255,0.08); }
    .gh-label { font-size: 13px; font-weight: 500; color: #8B8BA7; margin-bottom: 6px; display: block; letter-spacing: 0.02em; text-transform: uppercase; }
    .error-msg { color: #FF6B6B; font-size: 12px; margin-top: 5px; display: none; }
    .error-msg.show { display: block; }
    .mesh-bg { background-color: #000000; }
    .tag { display: inline-flex; align-items: center; padding: 4px 10px; background: rgba(107,78,255,0.15); color: #c2abff; border-radius: 16px; font-size: 12px; font-weight: 500; margin: 4px; border: 1px solid rgba(107,78,255,0.3); }
  </style>
</head>
<body class="mesh-bg min-h-screen">
  <div class="relative min-h-screen flex flex-col items-center justify-center px-4 py-12">
    <div id="progress-container" class="fixed top-0 left-0 right-0 z-50 hidden">
      <div class="h-1 bg-dark-border">
        <div id="progress-bar" class="progress-fill h-full bg-gradient-to-r from-brand-500 to-brand-400" style="width: 0%"></div>
      </div>
      <div class="bg-dark-surface/95 backdrop-blur-md border-b border-white/5 shadow-xl">
        <div class="max-w-xl mx-auto flex items-center justify-between px-6 h-16">
          <div class="flex items-center">
            <img src="logo_gh.svg" alt="Growth Hub" class="h-9 w-auto opacity-90 hover:opacity-100 transition-opacity" />
          </div>
          <div class="flex items-center gap-4">
            <span id="step-label" class="hidden sm:block text-xs text-brand-400 font-medium uppercase tracking-wider"></span>
            <span id="step-counter" class="text-xs font-bold font-mono" style="color:#5A5A7A"></span>
          </div>
        </div>
      </div>
    </div>
    <div class="w-full max-w-xl" id="form-card">
`;

function nav_buttons(i) {
    return `
        <div class="flex gap-3 mt-8">
          <button class="btn-ghost flex-1" onclick="goToStep(${i-1})">← Voltar</button>
          <button class="btn-primary flex-1" onclick="validateAndNext(${i})"><span>Próximo →</span></button>
        </div>
`;
}

const final_btn = `
        <div class="flex gap-3 mt-8">
          <button class="btn-ghost flex-1" onclick="goToStep(17)">← Voltar</button>
          <button class="btn-primary flex-1" onclick="validateAndNext(18)"><span>Finalizar Criação 🚀</span></button>
        </div>
`;

const step0 = `
      <div class="step active" id="step-0">
        <div class="text-center flex flex-col items-center gap-6 animate-slide-up">
          <div class="flex flex-col items-center">
            <img src="logo_gh.svg" alt="Growth Hub" class="h-32 w-auto -mb-2" />
            <h1 class="text-4xl font-extrabold text-white leading-tight mb-8">Seu agente está<br /><span class="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-300">prestes a nascer</span></h1>
          </div>
          <button class="btn-primary w-full max-w-xs text-lg py-4" onclick="goToStep(1)"><span>Começar agora →</span></button>
        </div>
      </div>
`;

const step1 = `
      <div class="step" id="step-1">
        <div class="mb-8">
          <p class="text-brand-400 text-xs font-semibold tracking-widest uppercase mb-2">Etapa 1 de 18</p>
          <h2 class="text-2xl font-bold text-white mb-1">Identificação do Usuário</h2>
          <p class="text-[#8B8BA7] text-sm">Primeiro, precisamos saber quem você é</p>
        </div>
        <div>
          <label class="gh-label">Seu nome *</label>
          <input type="text" class="gh-input" id="usr-nome" placeholder="Digite seu nome" />
          <p class="error-msg" id="err-usr-nome">Por favor, informe seu nome.</p>
        </div>
        ${nav_buttons(1)}
      </div>
`;

const step2 = `
      <div class="step" id="step-2">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Nome do Agente</h2>
          <p class="text-[#8B8BA7] text-sm">A Growth Hub escolhe nomes de 3 letras. Você quer escolher ou deixa a gente decidir?</p>
        </div>
        <div class="space-y-4">
          <div class="grid grid-cols-2 gap-3" id="nome-agente-group">
            <div class="card-option p-4 text-center relative" data-group="nome-agente" data-value="GH" onclick="selectCard(this); document.getElementById('agente-nome-input').classList.add('hidden');">
              <span class="text-lg font-bold text-white">Vocês escolhem</span>
            </div>
            <div class="card-option p-4 text-center relative" data-group="nome-agente" data-value="EU" onclick="selectCard(this); document.getElementById('agente-nome-input').classList.remove('hidden');">
              <span class="text-lg font-bold text-white">Eu escolho</span>
            </div>
          </div>
          <p class="error-msg" id="err-nome-agente">Selecione uma opção.</p>

          <div id="agente-nome-input" class="hidden mt-4">
            <label class="gh-label">Digite o nome do seu agente *</label>
            <input type="text" class="gh-input" id="agente-nome-txt" placeholder="EX: MAX, LEO, IAN..." />
            <p class="error-msg" id="err-agente-nome-txt">Por favor, informe o nome.</p>
          </div>
        </div>
        ${nav_buttons(2)}
      </div>
`;

const step3 = `
      <div class="step" id="step-3">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Gênero do Agente</h2>
          <p class="text-[#8B8BA7] text-sm">Seu agente terá uma identidade masculina, feminina ou neutra?</p>
        </div>
        <div class="flex flex-col gap-3" id="genero-group">
          <div class="card-option p-4 flex items-center gap-3 relative" data-group="genero" data-value="M" onclick="selectCard(this)">
            <span class="text-2xl">👱‍♂️</span>
            <span class="text-base font-semibold text-white">Masculino</span>
          </div>
          <div class="card-option p-4 flex items-center gap-3 relative" data-group="genero" data-value="F" onclick="selectCard(this)">
            <span class="text-2xl">👱‍♀️</span>
            <span class="text-base font-semibold text-white">Feminino</span>
          </div>
          <div class="card-option p-4 flex items-center gap-3 relative" data-group="genero" data-value="N" onclick="selectCard(this)">
            <span class="text-2xl">🤖</span>
            <span class="text-base font-semibold text-white">Indiferente</span>
          </div>
        </div>
        <p class="error-msg" id="err-genero">Selecione o gênero.</p>
        ${nav_buttons(3)}
      </div>
`;

const step4 = `
      <div class="step" id="step-4">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Tom de Voz</h2>
          <p class="text-[#8B8BA7] text-sm">Como você quer que seu agente se comunique?</p>
        </div>
        <div class="space-y-6">
          <input type="range" id="tom-voz-slider" min="0" max="4" step="1" value="2" oninput="updateTomVoz(this.value)" />
          <div class="flex justify-between text-xs text-[#5A5A7A]">
            <span>Formal</span>
            <span>Casual</span>
          </div>
          <div class="text-center p-4 bg-dark-surface rounded-lg border border-dark-border">
            <span id="tom-voz-titulo" class="text-brand-400 text-lg font-semibold block mb-1">Equilibrado</span>
            <span id="tom-voz-desc" class="text-sm text-[#8B8BA7]">Profissional, mas amigável e acessível.</span>
          </div>
        </div>
        ${nav_buttons(4)}
      </div>
`;

const step5 = `
      <div class="step" id="step-5">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Estilos de Comunicação</h2>
          <p class="text-[#8B8BA7] text-sm">Escolha todos os estilos que combinam com sua marca</p>
        </div>
        <div class="grid grid-cols-2 gap-3 mb-4">
          <div class="card-option p-3 flex items-center gap-2" data-group="estilos" data-value="Direto" onclick="toggleEstilo(this)">
            <span>🎯</span><span class="text-sm font-medium text-white">Direto/Objetivo</span>
          </div>
          <div class="card-option p-3 flex items-center gap-2" data-group="estilos" data-value="Acolhedor" onclick="toggleEstilo(this)">
            <span>🤗</span><span class="text-sm font-medium text-white">Acolhedor</span>
          </div>
          <div class="card-option p-3 flex items-center gap-2" data-group="estilos" data-value="Autoridade" onclick="toggleEstilo(this)">
            <span>📚</span><span class="text-sm font-medium text-white">Autoridade</span>
          </div>
          <div class="card-option p-3 flex items-center gap-2" data-group="estilos" data-value="Descontraído" onclick="toggleEstilo(this)">
            <span>😎</span><span class="text-sm font-medium text-white">Descontraído</span>
          </div>
          <div class="card-option p-3 flex items-center gap-2" data-group="estilos" data-value="Animado" onclick="toggleEstilo(this)">
            <span>✨</span><span class="text-sm font-medium text-white">Animado</span>
          </div>
          <div class="card-option p-3 flex items-center gap-2" data-group="estilos" data-value="Minimalista" onclick="toggleEstilo(this)">
            <span>🧊</span><span class="text-sm font-medium text-white">Minimalista</span>
          </div>
        </div>
        <p class="error-msg" id="err-estilos">Escolha pelo menos 1 estilo.</p>
        <div class="p-4 bg-dark-bg border border-dark-border rounded-lg mt-4 min-h-[80px]">
          <p class="text-xs text-[#8B8BA7] mb-2 font-medium uppercase tracking-wider">Selecionados:</p>
          <div id="estilos-tags-container" class="flex flex-wrap"></div>
        </div>
        ${nav_buttons(5)}
      </div>
`;

const step6 = `
      <div class="step" id="step-6">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Uso de Emojis</h2>
          <p class="text-[#8B8BA7] text-sm">Emojis podem tornar a conversa mais leve e expressiva</p>
        </div>
        <div class="space-y-6">
          <input type="range" id="emoji-slider" min="0" max="4" step="1" value="2" oninput="updateEmoji(this.value)" />
          <div class="flex justify-between text-xs text-[#5A5A7A]">
            <span>Sem emojis</span>
            <span>Use à vontade</span>
          </div>
          <div class="text-center p-4 bg-dark-surface rounded-lg border border-dark-border flex flex-col items-center">
            <span id="emoji-icone" class="text-4xl mb-2">🙂</span>
            <span id="emoji-titulo" class="text-brand-400 text-lg font-semibold">Moderado</span>
          </div>
        </div>
        ${nav_buttons(6)}
      </div>
`;

const step7 = `
      <div class="step" id="step-7">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Uso de Gírias</h2>
          <p class="text-[#8B8BA7] text-sm">Pode deixar a conversa mais próxima, mas nem sempre é apropriado</p>
        </div>
        <div class="space-y-6">
          <input type="range" id="giria-slider" min="0" max="4" step="1" value="2" oninput="updateGiria(this.value)" />
          <div class="text-center p-4 bg-dark-surface rounded-lg border border-dark-border mt-4">
            <span id="giria-titulo" class="text-brand-400 text-lg font-semibold block mb-1">Moderado</span>
            <span id="giria-desc" class="text-sm text-[#8B8BA7]">Gírias do dia a dia fazem parte ativa do vocabulário.</span>
          </div>
        </div>
        ${nav_buttons(7)}
      </div>
`;

const step8 = `
      <div class="step" id="step-8">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Palavras Favoritas</h2>
          <p class="text-[#8B8BA7] text-sm">Quais palavras ou frases seu agente DEVE usar? <span class="text-xs font-normal">(Opcional)</span></p>
        </div>
        <textarea class="gh-input" id="fav-words" placeholder="Ex: Top, Show de bola, Maravilha..."></textarea>
        ${nav_buttons(8)}
      </div>
`;

const step9 = `
      <div class="step" id="step-9">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Palavras Proibidas</h2>
          <p class="text-[#8B8BA7] text-sm">Quais palavras ou frases seu agente NÃO PODE usar? <span class="text-xs font-normal">(Opcional)</span></p>
        </div>
        <textarea class="gh-input" id="ban-words" placeholder="Ex: Caro, Problema, Falha..."></textarea>
        ${nav_buttons(9)}
      </div>
`;

const step10 = `
      <div class="step" id="step-10">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Personalidade</h2>
          <p class="text-[#8B8BA7] text-sm">Se seu agente fosse uma pessoa, como seria?</p>
        </div>
        <div>
          <textarea class="gh-input" id="personalidade" placeholder="Escreva um breve parágrafo detalhando como o agente deve agir..."></textarea>
          <p class="error-msg" id="err-perso">Descreva a personalidade do seu agente.</p>
        </div>
        ${nav_buttons(10)}
      </div>
`;

const step11 = `
      <div class="step" id="step-11">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Tipo de Persona</h2>
          <p class="text-[#8B8BA7] text-sm">Qual arquétipo melhor define seu agente?</p>
        </div>
        <div class="flex flex-col gap-3">
          <div class="card-option p-4 flex gap-4 items-start" data-group="persona" data-value="Amigo" onclick="selectCard(this)">
             <span class="text-3xl mt-1">🤝</span>
             <div><h4 class="text-white font-bold">Amigo</h4><p class="text-sm text-[#8B8BA7]">Companheiro, focado em criar vínculo e empatia.</p></div>
          </div>
          <div class="card-option p-4 flex gap-4 items-start" data-group="persona" data-value="Especialista" onclick="selectCard(this)">
             <span class="text-3xl mt-1">🧐</span>
             <div><h4 class="text-white font-bold">Especialista</h4><p class="text-sm text-[#8B8BA7]">Autoridade no assunto, respostas precisas e técnicas.</p></div>
          </div>
          <div class="card-option p-4 flex gap-4 items-start" data-group="persona" data-value="Consultor" onclick="selectCard(this)">
             <span class="text-3xl mt-1">💼</span>
             <div><h4 class="text-white font-bold">Consultor</h4><p class="text-sm text-[#8B8BA7]">Estratégico, focado em ajudar o cliente a tomar a melhor decisão.</p></div>
          </div>
          <div class="card-option p-4 flex gap-4 items-start" data-group="persona" data-value="Atendente" onclick="selectCard(this)">
             <span class="text-3xl mt-1">🎧</span>
             <div><h4 class="text-white font-bold">Atendente</h4><p class="text-sm text-[#8B8BA7]">Focado em resolver problemas rapidamente de forma educada.</p></div>
          </div>
        </div>
        <p class="error-msg" id="err-persona">Selecione o tipo de persona.</p>
        ${nav_buttons(11)}
      </div>
`;

const step12 = `
      <div class="step" id="step-12">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Humor</h2>
          <p class="text-[#8B8BA7] text-sm">Seu agente pode usar humor leve na conversa?</p>
        </div>
        <div class="space-y-6">
          <input type="range" id="humor-slider" min="0" max="3" step="1" value="1" oninput="updateHumor(this.value)" />
          <div class="text-center p-4 bg-dark-surface rounded-lg border border-dark-border mt-4 flex flex-col items-center">
            <span id="humor-icone" class="text-3xl mb-2">😊</span>
            <span id="humor-titulo" class="text-brand-400 text-lg font-semibold block mb-1">Comedido</span>
            <span id="humor-desc" class="text-sm text-[#8B8BA7]">Bem humorado, mas sem forçar piadas.</span>
          </div>
        </div>
        ${nav_buttons(12)}
      </div>
`;

const step13 = `
      <div class="step" id="step-13">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Estilo de Resposta</h2>
          <p class="text-[#8B8BA7] text-sm">Como você prefere que o agente responda?</p>
        </div>
        <div class="flex flex-col gap-3">
          <div class="card-option p-4 flex gap-3 items-center" data-group="estilo-resp" data-value="Curtas" onclick="selectCard(this)">
             <span class="text-2xl">⚡</span>
             <div><h4 class="text-white font-bold text-sm">Frases Curtas</h4><p class="text-xs text-[#8B8BA7]">Diretas e curtas</p></div>
          </div>
          <div class="card-option p-4 flex gap-3 items-center" data-group="estilo-resp" data-value="Detalhadas" onclick="selectCard(this)">
             <span class="text-2xl">📖</span>
             <div><h4 class="text-white font-bold text-sm">Explicações Detalhadas</h4><p class="text-xs text-[#8B8BA7]">Textos mais longos e explicativos</p></div>
          </div>
          <div class="card-option p-4 flex gap-3 items-center" data-group="estilo-resp" data-value="Equilibrado" onclick="selectCard(this)">
             <span class="text-2xl">⚖️</span>
             <div><h4 class="text-white font-bold text-sm">Equilibrado</h4><p class="text-xs text-[#8B8BA7]">Adapta-se à necessidade da conversa</p></div>
          </div>
        </div>
        <p class="error-msg" id="err-estiloresp">Selecione o estilo de resposta.</p>
        ${nav_buttons(13)}
      </div>
`;

const step14 = `
      <div class="step" id="step-14">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Perguntas Investigativas</h2>
          <p class="text-[#8B8BA7] text-sm">O agente deve fazer perguntas para entender melhor a situação?</p>
        </div>
        <div class="space-y-6">
          <input type="range" id="pergunta-slider" min="0" max="2" step="1" value="1" oninput="updatePergunta(this.value)" />
          <div class="text-center p-4 bg-dark-surface rounded-lg border border-dark-border mt-4 flex flex-col items-center">
            <span class="text-3xl mb-2 text-brand-400">🔍</span>
            <span id="perg-titulo" class="text-white text-lg font-semibold block mb-1">Intermediário</span>
            <span id="perg-desc" class="text-sm text-[#8B8BA7]">Faz perguntas de triagem essenciais.</span>
          </div>
        </div>
        ${nav_buttons(14)}
      </div>
`;

const step15 = `
      <div class="step" id="step-15">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Assuntos Proibidos</h2>
          <p class="text-[#8B8BA7] text-sm">Existe algum assunto que o agente NÃO deve abordar? <span class="text-xs font-normal">(Opcional)</span></p>
        </div>
        <textarea class="gh-input" id="ban-topics" placeholder="Ex: Política, Religião, Assuntos Jurídicos..."></textarea>
        ${nav_buttons(15)}
      </div>
`;

const step16 = `
      <div class="step" id="step-16">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Valores Financeiros</h2>
          <p class="text-[#8B8BA7] text-sm">O agente pode mencionar preços e valores diretamente?</p>
        </div>
        <div class="flex flex-col gap-3">
          <div class="card-option p-4 text-center" data-group="valores" data-value="Sim" onclick="selectCard(this)">
             <span class="text-base font-bold text-white">Sim</span>
          </div>
          <div class="card-option p-4 text-center" data-group="valores" data-value="Não" onclick="selectCard(this)">
             <span class="text-base font-bold text-white">Não, apenas redirecionar</span>
          </div>
        </div>
        <p class="error-msg" id="err-valores">Selecione uma opção.</p>
        ${nav_buttons(16)}
      </div>
`;

const step17 = `
      <div class="step" id="step-17">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Concorrentes</h2>
          <p class="text-[#8B8BA7] text-sm">O agente pode comparar sua empresa com concorrentes?</p>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div class="card-option p-4 text-center" data-group="concorrentes" data-value="Sim" onclick="selectCard(this)">
             <span class="text-base font-bold text-white">Sim</span>
          </div>
          <div class="card-option p-4 text-center" data-group="concorrentes" data-value="Não" onclick="selectCard(this)">
             <span class="text-base font-bold text-white">Não</span>
          </div>
        </div>
        <p class="error-msg" id="err-concorrentes">Selecione uma opção.</p>
        ${nav_buttons(17)}
      </div>
`;

const step18 = `
      <div class="step" id="step-18">
        <div class="mb-8">
          <h2 class="text-2xl font-bold text-white mb-1">Perguntas Fora do Escopo</h2>
          <p class="text-[#8B8BA7] text-sm">Como o agente deve lidar com perguntas que fogem do conhecimento?</p>
        </div>
        <textarea class="gh-input" id="fora-escopo" placeholder="Ex: Informar que não sabe e transferir para um humano..."></textarea>
        <p class="error-msg" id="err-fora">Por favor, descreva essa ação.</p>
        ${final_btn}
      </div>
`;

const success = `
      <div class="step" id="step-19">
        <div class="text-center flex flex-col items-center gap-6 animate-slide-up">
          <div class="relative w-28 h-28">
            <div class="absolute inset-0 rounded-full bg-brand-500/20 animate-ping" style="animation-duration:2s;"></div>
            <div class="relative w-28 h-28 rounded-full bg-dark-card border-2 border-brand-500 flex items-center justify-center">
              <span class="text-4xl text-brand-400">✨</span>
            </div>
          </div>
          <div>
            <h2 class="text-3xl font-extrabold text-white mb-3">Tudo Pronto! 🎉</h2>
            <p class="text-[#8B8BA7] text-base leading-relaxed max-w-sm mx-auto">
              Sua persona agora está definida e configurada para o sucesso. O seu agente de IA já sabe de onde começar.
            </p>
          </div>
          <button class="btn-primary w-full max-w-sm" onclick="location.reload()"><span>Voltar para o Início</span></button>
        </div>
      </div>
    </div>
  </div>
`;

const script_js = `
  <script>
    let currentStep = 0;
    const totalSteps = 18;
    const webhookUrl = "https://webhook.iacompanyhorizon.com.br/webhook/formualrio-agentes-ia";


    function goToStep(n, push = true) {
      document.getElementById('step-' + currentStep).classList.remove('active');
      currentStep = n;
      document.getElementById('step-' + n).classList.add('active');

      const progressContainer = document.getElementById('progress-container');
      if (n === 0 || n === 19) {
        progressContainer.classList.add('hidden');
      } else {
        progressContainer.classList.remove('hidden');
        document.getElementById('progress-bar').style.width = Math.round((n / totalSteps) * 100) + '%';
        document.getElementById('step-label').textContent = 'Etapa ' + n + ' de ' + totalSteps;
        document.getElementById('step-counter').textContent = Math.round((n / totalSteps) * 100) + '%';
      }
      
      if(push) {
        history.pushState({ step: n }, "", "");
      }
      
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    window.addEventListener('popstate', (e) => {
      if (e.state && typeof e.state.step === 'number') {
        goToStep(e.state.step, false);
      }
    });

    // Inicializa o estado inicial
    history.replaceState({ step: 0 }, "", "");


    function selectCard(el) {
      const group = el.dataset.group;
      document.querySelectorAll('[data-group="'+group+'"]').forEach(c => c.classList.remove('selected'));
      el.classList.add('selected');
    }

    function toggleEstilo(el) {
       el.classList.toggle('selected');
       renderTags();
    }
    
    function renderTags() {
       const selected = document.querySelectorAll('[data-group="estilos"].selected');
       const cont = document.getElementById('estilos-tags-container');
       cont.innerHTML = '';
       selected.forEach(s => {
          const tag = document.createElement('span');
          tag.className = 'tag';
          tag.innerText = s.dataset.value;
          cont.appendChild(tag);
       });
    }

    function updateTomVoz(v) {
       const textos = [
         {t: "Extremamente Formal", d: "Usa vocabulário culto, sem contrações."},
         {t: "Formal", d: "Respeitoso e sério, mas natural."},
         {t: "Equilibrado", d: "Profissional, mas amigável e acessível."},
         {t: "Casual", d: "Linguagem solta, uso de contrações comuns."},
         {t: "Despojado", d: "Super relaxado, informal e dinâmico."}
       ];
       document.getElementById('tom-voz-titulo').textContent = textos[v].t;
       document.getElementById('tom-voz-desc').textContent = textos[v].d;
    }

    function updateEmoji(v) {
       const emot = [
         { i: "😐", t: "Nenhum" },
         { i: "🙂", t: "Raro" },
         { i: "😊", t: "Moderado" },
         { i: "😄", t: "Frequente" },
         { i: "🤩", t: "Intenso" }
       ];
       document.getElementById('emoji-icone').textContent = emot[v].i;
       document.getElementById('emoji-titulo').textContent = emot[v].t;
    }

    function updateGiria(v) {
       const obj = [
         { t: "Nenhuma", d: "Totalmente limpo de gírias e coloquialismos." },
         { t: "Levemente", d: "Usa algumas expressões comuns de forma natural." },
         { t: "Moderado", d: "Gírias do dia a dia fazem parte ativa do vocabulário." },
         { t: "Frequente", d: "Uso pesado de gírias comuns, sempre que a conversa permitir." },
         { t: "Pesado", d: "Muitas gírias, comunicação bem nichada." }
       ];
       document.getElementById('giria-titulo').textContent = obj[v].t;
       document.getElementById('giria-desc').textContent = obj[v].d;
    }
    
    function updateHumor(v) {
       const obj = [
         { i: "😐", t: "Sério", d: "Total foco no objetivo, sem desvios humorísticos." },
         { i: "😊", t: "Comedido", d: "Bem humorado, mas sem forçar piadas." },
         { i: "😂", t: "Divertido", d: "Sabe usar ironias ou quebrar o gelo com graça." },
         { i: "🎭", t: "Super Engraçado", d: "Conta piadas e usa tom quase cômico se possível." }
       ];
       document.getElementById('humor-icone').textContent = obj[v].i;
       document.getElementById('humor-titulo').textContent = obj[v].t;
       document.getElementById('humor-desc').textContent = obj[v].d;
    }

    function updatePergunta(v) {
       const obj = [
         { t: "Reativo", d: "Só responde ao que o usuário perguntar." },
         { t: "Intermediário", d: "Faz perguntas de triagem essenciais." },
         { t: "Proativo", d: "Guiará a conversa com perguntas investigativas constantes." }
       ];
       document.getElementById('perg-titulo').textContent = obj[v].t;
       document.getElementById('perg-desc').textContent = obj[v].d;
    }

    function showError(fieldId, errId) {
      if(fieldId) document.getElementById(fieldId).classList.add('error');
      if(errId) document.getElementById(errId).classList.add('show');
    }

    function clearErrors() {
      document.querySelectorAll('.error-msg').forEach(e => e.classList.remove('show'));
      document.querySelectorAll('.gh-input').forEach(e => e.classList.remove('error'));
    }

    function getSelected(group) {
      return document.querySelector('[data-group="'+group+'"].selected');
    }

    function collectFormData() {
      const data = {
        usuario: {
          nome: document.getElementById('usr-nome').value.trim()
        },
        agente: {
          preferencia_nome: getSelected('nome-agente')?.dataset.value,
          nome_personalizado: document.getElementById('agente-nome-txt').value.trim(),
          genero: getSelected('genero')?.dataset.value,
          personalidade: document.getElementById('personalidade').value.trim(),
          persona_arquétipo: getSelected('persona')?.dataset.value
        },
        comunicacao: {
          tom_voz: {
            nivel: document.getElementById('tom-voz-slider').value,
            descricao: document.getElementById('tom-voz-titulo').textContent
          },
          estilos: Array.from(document.querySelectorAll('[data-group="estilos"].selected')).map(el => el.dataset.value),
          emojis: {
            nivel: document.getElementById('emoji-slider').value,
            descricao: document.getElementById('emoji-titulo').textContent
          },
          girias: {
            nivel: document.getElementById('giria-slider').value,
            descricao: document.getElementById('giria-titulo').textContent
          },
          humor: {
            nivel: document.getElementById('humor-slider').value,
            descricao: document.getElementById('humor-titulo').textContent
          },
          estilo_resposta: getSelected('estilo-resp')?.dataset.value,
          perguntas_investigativas: {
            nivel: document.getElementById('pergunta-slider').value,
            descricao: document.getElementById('perg-titulo').textContent
          }
        },
        regras: {
          palavras_favoritas: document.getElementById('fav-words').value.trim(),
          palavras_proibidas: document.getElementById('ban-words').value.trim(),
          assuntos_proibidos: document.getElementById('ban-topics').value.trim(),
          menciona_valores: getSelected('valores')?.dataset.value,
          compara_concorrentes: getSelected('concorrentes')?.dataset.value,
          fora_escopo: document.getElementById('fora-escopo').value.trim()
        },
        metadata: {
            timestamp: new Date().toISOString(),
            form_version: "1.0.0"
        }
      };
      return data;
    }

    async function submitToN8N() {
        const btn = document.querySelector('#step-18 .btn-primary');
        const originalText = btn.innerHTML;
        
        try {
            btn.disabled = true;
            btn.innerHTML = '<span class="flex items-center justify-center gap-2">Enviando... <div class="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div></span>';
            
            const payload = collectFormData();
            
            const response = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) throw new Error('Erro ao enviar dados');

            goToStep(19);
        } catch (error) {
            console.error('Submission error:', error);
            alert('Erro ao enviar os dados. Por favor, tente novamente ou fale com o suporte.');
            btn.disabled = false;
            btn.innerHTML = originalText;
        }
    }


    function validateAndNext(step) {
       clearErrors();
       let ok = true;
       
       if (step === 1 && !document.getElementById('usr-nome').value.trim()) { showError('usr-nome', 'err-usr-nome'); ok = false; }
       if (step === 2) {
          const sel = getSelected('nome-agente');
          if(!sel) { showError(null, 'err-nome-agente'); ok = false; }
          else if(sel.dataset.value === 'EU' && !document.getElementById('agente-nome-txt').value.trim()){
             showError('agente-nome-txt', 'err-agente-nome-txt'); ok = false;
          }
       }
       if (step === 3 && !getSelected('genero')){ showError(null, 'err-genero'); ok = false; }
       if (step === 5 && document.querySelectorAll('[data-group="estilos"].selected').length === 0){ showError(null, 'err-estilos'); ok = false; }
       if (step === 10 && !document.getElementById('personalidade').value.trim()){ showError('personalidade', 'err-perso'); ok = false; }
       if (step === 11 && !getSelected('persona')){ showError(null, 'err-persona'); ok = false; }
       if (step === 13 && !getSelected('estilo-resp')){ showError(null, 'err-estiloresp'); ok = false; }
       if (step === 16 && !getSelected('valores')){ showError(null, 'err-valores'); ok = false; }
       if (step === 17 && !getSelected('concorrentes')){ showError(null, 'err-concorrentes'); ok = false; }
       if (step === 18 && !document.getElementById('fora-escopo').value.trim()){ showError('fora-escopo', 'err-fora'); ok = false; }

       if (!ok) {
         const firstErr = document.querySelector('.error-msg.show, .gh-input.error');
         if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' });
         return;
       }
       
       if (step === 18) submitToN8N();
       else goToStep(step + 1);
    }
  </script>
</body>
</html>
`;

const full_html = html_head + step0 + step1 + step2 + step3 + step4 + step5 + step6 + step7 + step8 + step9 + step10 + step11 + step12 + step13 + step14 + step15 + step16 + step17 + step18 + success + script_js;

fs.writeFileSync('index.html', full_html);
console.log('Done generating index.html');
