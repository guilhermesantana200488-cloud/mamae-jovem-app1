export interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'text';
  duration?: string;
  videoUrl?: string;
  content?: string;
  completed?: boolean;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: 'yellow' | 'rose' | 'blue';
  lessons: Lesson[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  completed: boolean;
  time: string;
}

export interface StimulusCard {
  id: string;
  title: string;
  description: string;
  ageRange: string;
  icon: string;
}

export const COURSE_DATA: Module[] = [
  {
    id: 'modulo-1',
    title: 'Guia da Gravidez Jovem',
    description: 'O que toda jovem grávida gostaria de receber.',
    icon: '🤰',
    color: 'yellow',
    lessons: [
      {
        id: 'l1-1',
        title: 'Bem-vinda ao Guia!',
        type: 'video',
        duration: '5 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        completed: false,
      },
      {
        id: 'l1-2',
        title: 'Como o Bebê Cresce',
        type: 'text',
        duration: '8 min leitura',
        content: `
          <h2>O Desenvolvimento do Seu Bebê</h2>
          <p>Durante a gravidez, seu corpo passa por transformações incríveis enquanto seu bebê se desenvolve. Vamos entender juntas esse processo mágico!</p>
          
          <h3>🌱 Primeiro Trimestre (1-12 semanas)</h3>
          <p>Nas primeiras semanas, seu bebê é do tamanho de uma semente de papoula! É quando os órgãos principais começam a se formar. Você pode sentir:</p>
          <ul>
            <li>Náuseas matinais (que podem durar o dia todo)</li>
            <li>Cansaço intenso</li>
            <li>Seios sensíveis</li>
          </ul>
          <p><strong>Dica:</strong> Descanse sempre que puder e coma pequenas porções ao longo do dia.</p>

          <h3>🌸 Segundo Trimestre (13-26 semanas)</h3>
          <p>A fase mais gostosa! O bebê já está formado e começa a crescer. Você vai sentir os primeiros chutinhos - é emocionante demais!</p>
          <ul>
            <li>Mais energia e disposição</li>
            <li>Barriga começando a aparecer</li>
            <li>Movimentos do bebê</li>
          </ul>

          <h3>🌺 Terceiro Trimestre (27-40 semanas)</h3>
          <p>A reta final! Seu bebê está se preparando para conhecer o mundo. Pode ser desconfortável, mas logo vocês vão se encontrar.</p>
          <ul>
            <li>Dificuldade para dormir</li>
            <li>Vontade frequente de fazer xixi</li>
            <li>Contrações de treinamento</li>
          </ul>
        `,
        completed: false,
      },
      {
        id: 'l1-3',
        title: 'O Que Fazer em Cada Trimestre',
        type: 'text',
        duration: '10 min leitura',
        content: `
          <h2>Seu Checklist por Trimestre</h2>
          
          <h3>📋 Primeiro Trimestre</h3>
          <ul>
            <li>✅ Marcar primeira consulta de pré-natal</li>
            <li>✅ Começar a tomar ácido fólico</li>
            <li>✅ Fazer os primeiros exames de sangue</li>
            <li>✅ Contar para pessoas próximas (quando se sentir pronta)</li>
          </ul>

          <h3>📋 Segundo Trimestre</h3>
          <ul>
            <li>✅ Fazer o ultrassom morfológico</li>
            <li>✅ Começar a montar o enxoval básico</li>
            <li>✅ Pensar no nome do bebê</li>
            <li>✅ Fazer o teste de glicose</li>
          </ul>

          <h3>📋 Terceiro Trimestre</h3>
          <ul>
            <li>✅ Montar a bolsa da maternidade</li>
            <li>✅ Fazer o curso de preparação (se possível)</li>
            <li>✅ Deixar documentos organizados</li>
            <li>✅ Preparar o cantinho do bebê</li>
          </ul>
        `,
        completed: false,
      },
      {
        id: 'l1-4',
        title: 'Montando Sua Rotina Leve',
        type: 'text',
        duration: '6 min leitura',
        content: `
          <h2>Uma Rotina Possível para Você</h2>
          <p>Sabemos que sua vida é corrida. Talvez você estude, trabalhe ou cuide de outras responsabilidades. Por isso, criamos uma rotina flexível.</p>

          <h3>☀️ Manhã</h3>
          <ul>
            <li>Tome seu café com calma (evite sair em jejum)</li>
            <li>5 minutos de alongamento suave</li>
            <li>Tome suas vitaminas</li>
          </ul>

          <h3>🌤️ Tarde</h3>
          <ul>
            <li>Lanche saudável entre as refeições</li>
            <li>Beba água (tenha uma garrafinha sempre por perto)</li>
            <li>Se possível, descanse 15 minutinhos</li>
          </ul>

          <h3>🌙 Noite</h3>
          <ul>
            <li>Jantar leve e nutritivo</li>
            <li>Banho relaxante</li>
            <li>Evite telas 1h antes de dormir</li>
            <li>Durma de lado (com travesseiro entre as pernas)</li>
          </ul>
        `,
        completed: false,
      },
      {
        id: 'l1-5',
        title: 'Emoções e Sinais de Alerta',
        type: 'text',
        duration: '7 min leitura',
        content: `
          <h2>Seus Sentimentos São Válidos</h2>
          <p>É normal sentir medo, ansiedade e até tristeza durante a gravidez. Você não está sozinha e não precisa dar conta de tudo.</p>

          <h3>💜 Sentimentos comuns:</h3>
          <ul>
            <li>Medo do parto</li>
            <li>Insegurança sobre ser mãe</li>
            <li>Preocupação com dinheiro</li>
            <li>Saudade da vida "de antes"</li>
          </ul>
          <p><strong>Tudo isso é normal!</strong> Converse com alguém de confiança.</p>

          <h3>🚨 Sinais de Alerta - Procure ajuda médica:</h3>
          <ul>
            <li>Sangramento vaginal</li>
            <li>Dor forte na barriga</li>
            <li>Febre acima de 38°C</li>
            <li>Inchaço súbito no rosto ou mãos</li>
            <li>Dor de cabeça intensa que não passa</li>
            <li>Bebê mexendo menos que o normal</li>
          </ul>
          <p><strong>Na dúvida, sempre procure seu médico ou vá à emergência.</strong></p>
        `,
        completed: false,
      },
    ],
  },
  {
    id: 'modulo-2',
    title: 'Manual da Maternidade Real',
    description: 'Simples, direto e possível.',
    icon: '👶',
    color: 'rose',
    lessons: [
      {
        id: 'l2-1',
        title: 'Cuidados Básicos com o Recém-Nascido',
        type: 'video',
        duration: '8 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        completed: false,
      },
      {
        id: 'l2-2',
        title: 'O Banho do Bebê (Passo a Passo)',
        type: 'video',
        duration: '6 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        completed: false,
      },
      {
        id: 'l2-3',
        title: 'Troca de Fralda sem Mistério',
        type: 'video',
        duration: '4 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        completed: false,
      },
      {
        id: 'l2-4',
        title: 'Higiene do Bebê',
        type: 'text',
        duration: '5 min leitura',
        content: `
          <h2>Mantendo Seu Bebê Limpinho</h2>
          
          <h3>🧴 Cuidados diários:</h3>
          <ul>
            <li><strong>Umbigo:</strong> Limpe com álcool 70% ou soro, 2-3x ao dia até cair</li>
            <li><strong>Olhinhos:</strong> Algodão com soro, de dentro para fora</li>
            <li><strong>Ouvidos:</strong> Apenas a parte externa com toalha</li>
            <li><strong>Nariz:</strong> Soro fisiológico quando necessário</li>
            <li><strong>Unhas:</strong> Corte quando estiverem grandes (tesourinha de bebê)</li>
          </ul>

          <h3>🛁 Frequência do banho:</h3>
          <p>Não precisa dar banho todo dia! 2-3 vezes por semana é suficiente nos primeiros meses. Nos outros dias, faça a higiene com algodão e água morna.</p>
        `,
        completed: false,
      },
      {
        id: 'l2-5',
        title: 'Sono Realista do Bebê',
        type: 'text',
        duration: '8 min leitura',
        content: `
          <h2>A Verdade Sobre o Sono</h2>
          <p>Vamos ser honestas: bebês acordam à noite. É biologicamente normal. Mas existem formas de facilitar sua vida.</p>

          <h3>😴 O que esperar:</h3>
          <ul>
            <li><strong>0-3 meses:</strong> Acordam a cada 2-3 horas para mamar</li>
            <li><strong>3-6 meses:</strong> Podem fazer intervalos de 4-5 horas</li>
            <li><strong>6+ meses:</strong> Alguns dormem a noite toda (outros não, tá tudo bem!)</li>
          </ul>

          <h3>💤 Dicas que funcionam:</h3>
          <ul>
            <li>Estabeleça uma rotina simples antes de dormir</li>
            <li>Ambiente escuro e silencioso</li>
            <li>Ruído branco pode ajudar muito</li>
            <li>Não compare com outros bebês</li>
            <li>Durma quando o bebê dormir (de verdade!)</li>
          </ul>
        `,
        completed: false,
      },
      {
        id: 'l2-6',
        title: 'Cólicas: O que Fazer',
        type: 'text',
        duration: '6 min leitura',
        content: `
          <h2>Sobrevivendo às Cólicas</h2>
          <p>As cólicas geralmente aparecem por volta das 2 semanas e melhoram aos 3-4 meses. É temporário!</p>

          <h3>🍼 O que pode ajudar:</h3>
          <ul>
            <li>Massagem na barriguinha (movimentos circulares no sentido horário)</li>
            <li>Dobrar as perninhas em direção à barriga</li>
            <li>Bolsa de água morna (enrolada em pano)</li>
            <li>Colo com barriga para baixo no seu braço</li>
            <li>Movimento de balanço suave</li>
          </ul>

          <h3>❌ Mitos populares:</h3>
          <ul>
            <li>"É porque você comeu feijão" - alimentação da mãe raramente causa cólica</li>
            <li>"Água de erva-doce resolve" - não dê nada sem orientação médica</li>
            <li>"Bebê com cólica é manhoso" - não é! É uma fase normal</li>
          </ul>
        `,
        completed: false,
      },
    ],
  },
  {
    id: 'modulo-3',
    title: 'Rotina Inteligente',
    description: 'Para quem estuda e trabalha.',
    icon: '📅',
    color: 'blue',
    lessons: [
      {
        id: 'l3-1',
        title: 'Introdução aos Planners',
        type: 'video',
        duration: '4 min',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        completed: false,
      },
      {
        id: 'l3-2',
        title: 'Rotina de 10 Minutos',
        type: 'text',
        duration: '4 min leitura',
        content: `
          <h2>Rotina Express - 10 Minutos</h2>
          <p>Para aqueles dias caóticos em que você só tem 10 minutinhos:</p>

          <h3>⚡ Kit Sobrevivência:</h3>
          <ul>
            <li><strong>2 min:</strong> Trocar fralda do bebê</li>
            <li><strong>3 min:</strong> Amamentar/dar mamadeira rápida</li>
            <li><strong>2 min:</strong> Escovar seus dentes e lavar o rosto</li>
            <li><strong>3 min:</strong> Comer algo (mesmo que seja uma fruta)</li>
          </ul>
          
          <p><strong>Lembre-se:</strong> Feito é melhor que perfeito!</p>
        `,
        completed: false,
      },
      {
        id: 'l3-3',
        title: 'Rotina de 20 Minutos',
        type: 'text',
        duration: '5 min leitura',
        content: `
          <h2>Rotina Básica - 20 Minutos</h2>
          <p>Um pouco mais de tempo = muito mais organização!</p>

          <h3>📝 Sequência sugerida:</h3>
          <ul>
            <li><strong>5 min:</strong> Cuidados com o bebê (fralda + roupa)</li>
            <li><strong>5 min:</strong> Sua higiene básica</li>
            <li><strong>5 min:</strong> Alimentação para vocês duas</li>
            <li><strong>5 min:</strong> Organizar um cômodo (só um!)</li>
          </ul>

          <h3>🎯 Foque em:</h3>
          <ul>
            <li>Uma tarefa de cada vez</li>
            <li>Deixar as coisas "no bom" (não perfeitas)</li>
            <li>Usar timer para não se perder</li>
          </ul>
        `,
        completed: false,
      },
      {
        id: 'l3-4',
        title: 'Rotina de 30 Minutos',
        type: 'text',
        duration: '6 min leitura',
        content: `
          <h2>Rotina Completa - 30 Minutos</h2>
          <p>Com meia hora você consegue muito!</p>

          <h3>🌟 Manhã Completa:</h3>
          <ul>
            <li><strong>7 min:</strong> Cuidados completos com bebê</li>
            <li><strong>8 min:</strong> Seu banho e arrumação</li>
            <li><strong>7 min:</strong> Café da manhã nutritivo</li>
            <li><strong>8 min:</strong> Organização do dia (lista + prioridades)</li>
          </ul>

          <h3>📚 Se você estuda:</h3>
          <ul>
            <li>Deixe material separado na noite anterior</li>
            <li>Tenha uma bolsa sempre pronta com fraldas extras</li>
            <li>Avise seus professores sobre sua situação</li>
          </ul>

          <h3>💼 Se você trabalha:</h3>
          <ul>
            <li>Prepare a bolsa do bebê e a sua juntas</li>
            <li>Tenha um plano B para emergências</li>
            <li>Não tenha vergonha de pedir ajuda</li>
          </ul>
        `,
        completed: false,
      },
      {
        id: 'l3-5',
        title: 'Cronograma Semanal Pronto',
        type: 'text',
        duration: '7 min leitura',
        content: `
          <h2>Seu Cronograma da Semana</h2>
          
          <h3>📆 Segunda:</h3>
          <p>Dia de organizar a semana. Fazer lista de compras, agendar consultas.</p>

          <h3>📆 Terça:</h3>
          <p>Dia de tarefas domésticas rápidas. Lavar roupas do bebê.</p>

          <h3>📆 Quarta:</h3>
          <p>Dia de autocuidado. Nem que sejam 15 minutos só seus.</p>

          <h3>📆 Quinta:</h3>
          <p>Dia de estudar/trabalhar com foco. Peça ajuda se precisar.</p>

          <h3>📆 Sexta:</h3>
          <p>Dia mais leve. Termine pendências pequenas.</p>

          <h3>📆 Fim de semana:</h3>
          <p>Descanse! Aceite ajuda. Curta seu bebê sem culpa.</p>
        `,
        completed: false,
      },
    ],
  },
];

export const CHECKLIST_DATA: ChecklistItem[] = [
  { id: 'c1', text: 'Arrumar a cama (só esticar o lençol)', completed: false, time: '2 min' },
  { id: 'c2', text: 'Lavar louça do café', completed: false, time: '5 min' },
  { id: 'c3', text: 'Guardar 5 coisas fora do lugar', completed: false, time: '3 min' },
  { id: 'c4', text: 'Passar pano na pia do banheiro', completed: false, time: '2 min' },
  { id: 'c5', text: 'Dobrar uma leva de roupas', completed: false, time: '5 min' },
  { id: 'c6', text: 'Varrer um cômodo (só um!)', completed: false, time: '5 min' },
  { id: 'c7', text: 'Organizar bolsa de saída', completed: false, time: '3 min' },
  { id: 'c8', text: 'Jogar lixo fora', completed: false, time: '2 min' },
  { id: 'c9', text: 'Limpar mesa de jantar', completed: false, time: '2 min' },
  { id: 'c10', text: 'Separar roupas para lavar', completed: false, time: '3 min' },
];

export const STIMULUS_DATA: StimulusCard[] = [
  {
    id: 's1',
    title: 'Conversa com o Bebê',
    description: 'Fale com seu bebê durante as atividades do dia. Ele ama ouvir sua voz!',
    ageRange: '0-6 meses',
    icon: '💬',
  },
  {
    id: 's2',
    title: 'Músicas e Cantigas',
    description: 'Cante para seu bebê. Não precisa ser afinada, ele só quer ouvir você!',
    ageRange: '0-6 meses',
    icon: '🎵',
  },
  {
    id: 's3',
    title: 'Tummy Time',
    description: 'Coloque de bruços por alguns minutos para fortalecer o pescocinho.',
    ageRange: '1-6 meses',
    icon: '🏋️',
  },
  {
    id: 's4',
    title: 'Objetos Coloridos',
    description: 'Mostre objetos de cores fortes (preto, branco, vermelho) para estimular a visão.',
    ageRange: '0-3 meses',
    icon: '🎨',
  },
  {
    id: 's5',
    title: 'Massagem Relaxante',
    description: 'Massageie suavemente braços e pernas após o banho. Fortalece o vínculo!',
    ageRange: '0-6 meses',
    icon: '🤲',
  },
  {
    id: 's6',
    title: 'Espelho Mágico',
    description: 'Mostre o reflexo do bebê no espelho. Ele vai amar se descobrir!',
    ageRange: '3-6 meses',
    icon: '🪞',
  },
];
