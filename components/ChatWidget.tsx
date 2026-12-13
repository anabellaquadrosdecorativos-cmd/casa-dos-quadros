import { useEffect, useRef, useState } from 'react';
import { MessageCircle, MessageSquare, X } from 'lucide-react';
import { buildWhatsAppUrl, CollectionTheme } from '../data/collections';

interface ChatWidgetProps {
  theme: CollectionTheme;
  contextName: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pagamento-envio',
    question: 'Como funciona o envio e pagamento?',
    answer:
      'Escolha seus quadros e finalize o pedido. Nossa equipe entra em contato para combinar a melhor forma de envio e pagamento (Pix ou cartão em até 12x com acréscimo da operadora). O prazo médio de produção e entrega é de 5 a 8 dias úteis.',
  },
  {
    id: 'borda-vs-moldura',
    question: 'Qual a diferença de Borda Infinita e Com Moldura?',
    answer:
      'Os quadros Grande Formato (80×60 cm até 150×100 cm) são produzidos no estilo moderno Borda Infinita, sem moldura, com a imagem contínua nas laterais e prontos para pendurar. Já os tamanhos clássicos (30×20 cm, 40×30 cm e 60×40 cm) acompanham moldura em madeira + proteção frontal em acetato.',
  },
  {
    id: 'personalizados',
    question: 'Como encomendar Personalizados?',
    answer:
      'Para quadros personalizados com foto, solicitamos um sinal de 30% via Pix para iniciar a produção. Basta enviar sua foto pelo WhatsApp abaixo para avaliarmos a resolução e combinarmos os detalhes do seu pedido.',
  },
  {
    id: 'kits',
    question: 'Quais os Kits com desconto?',
    answer:
      'Na Linha Clássica (Com Moldura + Acetato), temos Kits com 3 peças com valor promocional: Kit 3 peças 30×20 cm por R$ 119,90 (unidade R$ 49,90) e Kit 3 peças 40×30 cm por R$ 169,90 (unidade R$ 69,90).',
  },
];

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  topic?: string;
}

export function ChatWidget({ theme, contextName }: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: `Olá! Você está em ${contextName}. Escolha uma dúvida abaixo ou fale direto com nossa equipe no WhatsApp:`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        sender: 'bot',
        text: `Olá! Você está em ${contextName}. Escolha uma dúvida abaixo ou fale direto com nossa equipe no WhatsApp:`,
      },
    ]);
  }, [contextName]);

  useEffect(() => {
    if (scrollRef.current && isOpen) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleFaqClick = (faq: FaqItem) => {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${faq.id}`,
      sender: 'user',
      text: faq.question,
    };
    const botMsg: ChatMessage = {
      id: `b-${Date.now()}-${faq.id}`,
      sender: 'bot',
      text: faq.answer,
      topic: faq.question,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const buildContextWhatsApp = (topic?: string) => {
    const text = topic
      ? `Olá! Estava vendo "${contextName}" no site da Casa dos Quadros e gostaria de atendimento sobre: "${topic}".`
      : `Olá! Estava vendo "${contextName}" no site da Casa dos Quadros e gostaria de falar com um atendente.`;
    return buildWhatsAppUrl(text);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end sm:bottom-5 sm:right-5">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Tirar Dúvidas - Casa dos Quadros"
          className="mb-3 flex w-[calc(100vw-2rem)] max-w-[375px] flex-col overflow-hidden rounded-2xl shadow-2xl"
          style={{
            backgroundColor: theme.cardBg,
            border: `1px solid ${theme.borderSubtle}`,
            maxHeight: 'min(80vh, 560px)',
          }}
        >
          <div
            className="flex items-center justify-between gap-3 px-4 py-3.5"
            style={{
              backgroundColor: theme.buttonBg,
              color: theme.buttonText,
            }}
          >
            <div>
              <h3 className="text-sm font-semibold leading-tight">
                Atendimento - Casa dos Quadros
              </h3>
              <p className="mt-0.5 text-[11px] opacity-85 truncate max-w-[260px]">
                {contextName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fechar janela de atendimento"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg transition-opacity hover:opacity-80 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto px-4 py-4"
            style={{ backgroundColor: theme.pageBg }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className="max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px]"
                  style={
                    msg.sender === 'user'
                      ? {
                          backgroundColor: theme.buttonBg,
                          color: theme.buttonText,
                        }
                      : {
                          backgroundColor: theme.surfaceBg,
                          color: theme.textPrimary,
                          border: `1px solid ${theme.borderSubtle}`,
                        }
                  }
                >
                  <p>{msg.text}</p>

                  {msg.sender === 'bot' && (
                    <a
                      href={buildContextWhatsApp(msg.topic)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold whitespace-nowrap transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: '#1F7A4D',
                        color: '#FFFFFF',
                      }}
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Falar com atendente no WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div
            className="p-3 space-y-1.5"
            style={{
              backgroundColor: theme.cardBg,
              borderTop: `1px solid ${theme.borderSubtle}`,
            }}
          >
            <p className="text-[11px] font-semibold px-1" style={{ color: theme.textMuted }}>
              Perguntas rápidas:
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {FAQ_ITEMS.map((faq) => (
                <button
                  key={faq.id}
                  type="button"
                  onClick={() => handleFaqClick(faq)}
                  className="w-full rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    color: theme.textPrimary,
                    border: `1px solid ${theme.borderSubtle}`,
                  }}
                >
                  {faq.question}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Botão flutuante sempre visível no canto inferior direito */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Fechar atendimento' : 'Tirar Dúvidas - Casa dos Quadros'}
        className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-xs font-semibold shadow-lg transition-transform duration-150 active:scale-[0.97] cursor-pointer sm:text-sm"
        style={{
          backgroundColor: theme.buttonBg,
          color: theme.buttonText,
          border: `1px solid ${theme.isDark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.08)'}`,
        }}
      >
        {isOpen ? (
          <>
            <X className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Fechar</span>
          </>
        ) : (
          <>
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Tirar Dúvidas · WhatsApp</span>
          </>
        )}
      </button>
    </div>
  );
}
