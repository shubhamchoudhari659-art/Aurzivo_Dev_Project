import {useEffect, useRef, useState} from 'react';
import {MessageCircle, Send, Sparkles, X} from 'lucide-react';
import {CONTACT_EMAIL, createWhatsAppUrl} from '../data/site.js';

const initialMessage = 'Hi! I’m AURZIVO’s virtual assistant. Ask me about our digital services or solar enquiries.';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([{role: 'model', content: initialMessage}]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [faqMode, setFaqMode] = useState(false);
  const messageEnd = useRef(null);

  useEffect(() => {
    messageEnd.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, open]);

  async function sendMessage(event) {
    event.preventDefault();
    const content = input.trim();
    if (!content || sending) return;

    const nextMessages = [...messages, {role: 'user', content}];
    setMessages(nextMessages);
    setInput('');
    setError('');
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: nextMessages.slice(1).slice(-12).map(({role, content: text}) => ({role, content: text})),
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The assistant could not respond.');
      setFaqMode(result.mode === 'faq');
      setMessages((current) => [...current, {role: 'model', content: result.reply}]);
    } catch (requestError) {
      const message = requestError instanceof Error ? requestError.message : '';
      setError(message === 'Failed to fetch'
        ? 'Cannot reach the chat service. Please try again later.'
        : message || `The assistant is unavailable. Email ${CONTACT_EMAIL} or contact us on WhatsApp.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="chat-widget">
      {open && (
        <section className="chat-panel" aria-label="AURZIVO AI assistant">
          <header className="chat-header">
            <span className="chat-avatar"><Sparkles size={18} aria-hidden="true" /></span>
            <span><b>AURZIVO assistant</b><small>{faqMode ? 'Quick answers · FAQ mode' : 'Ask about energy or digital services'}</small></span>
            <button type="button" className="chat-close" aria-label="Close chat" onClick={() => setOpen(false)}><X size={19} /></button>
          </header>
          <div className="chat-messages" role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((message, index) => (
              <p className={`chat-message ${message.role === 'user' ? 'chat-user' : 'chat-assistant'}`} key={`${index}-${message.role}`}>
                {message.content}
              </p>
            ))}
            {sending && <p className="chat-message chat-assistant chat-typing">Thinking…</p>}
            <div ref={messageEnd} />
          </div>
          {error && <p className="chat-error" role="alert">{error} <a href={createWhatsAppUrl()}>Message us</a>.</p>}
          <form className="chat-form" onSubmit={sendMessage}>
            <label className="sr-only" htmlFor="chat-input">Ask AURZIVO a question</label>
            <input id="chat-input" value={input} onChange={(event) => setInput(event.target.value)} maxLength="1200" placeholder="Type your question…" disabled={sending} required />
            <button type="submit" aria-label="Send message" disabled={sending || !input.trim()}><Send size={17} aria-hidden="true" /></button>
          </form>
        </section>
      )}
      <button className="chat-launcher" type="button" aria-label={open ? 'Close AI chat' : 'Open AI chat'} aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? <X size={22} /> : <><MessageCircle size={21} /><span>Ask AI</span></>}
      </button>
    </div>
  );
}
