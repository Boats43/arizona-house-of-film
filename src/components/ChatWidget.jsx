import { useState, useEffect, useRef } from 'react';

const DEFAULT_OPENER = "Hi! I'm the Arizona House of Film assistant. What can I help you with today?";

const OPENING_MESSAGE = { role: 'assistant', content: DEFAULT_OPENER };

function getPageContext() {
  const path = window.location.pathname;

  if (path.includes('/ai-window-film-estimator')) return {
    trigger: 'auto', delay: 3000,
    opener: "Ready to analyze your windows — tap the camera icon to upload your photos and I'll give you an instant estimate with in-stock and premium pricing options.",
  };
  if (path.includes('/window-film-cost') || path.includes('/cost-estimator')) return {
    trigger: 'auto', delay: 10000,
    opener: "Want a faster estimate? Tell me your square footage and film type — I can give you a ballpark right now without filling out a form.",
  };
  if (path.includes('/energy-rebates')) return {
    trigger: 'auto', delay: 12000,
    opener: "SRP rebate deadline: installed by April 30, 2027; submit within 6 months of installation. Are you an SRP customer? I can tell you exactly which films qualify.",
  };
  if (path.includes('/security-film-vs-tempered') || path.includes('/shatterproof')) return {
    trigger: 'auto', delay: 15000,
    opener: "Comparing security options? I can walk you through the difference between 4mil, 8mil, and 14mil film and what's right for your situation.",
  };
  if (path.includes('/best-window-film-arizona') || path.includes('/ceramic')) return {
    trigger: 'auto', delay: 15000,
    opener: "Looking for the best film for Arizona heat? The answer depends on your glass type and priorities. What matters most — heat rejection, visibility, or price?",
  };
  if (path.includes('/blog/')) return {
    trigger: 'auto', delay: 30000,
    opener: "Have questions about what you're reading? I can go deeper on any window film topic or help you figure out what's right for your project.",
  };
  if (path.includes('/gallery')) return {
    trigger: 'auto', delay: 20000,
    opener: "See something you like? I can tell you exactly what film that is and get you a free estimate for your project.",
  };
  if (path.includes('/commercial-window-tinting-') || path.includes('/residential-window-tinting-')) {
    const parts = path.replace(/^\//, '').split('-');
    const city = parts[parts.length - 1].replace(/\b\w/g, l => l.toUpperCase());
    return { trigger: 'auto', delay: 20000, opener: `Looking for window film in ${city}? We do projects there regularly. What type of property are we talking about?` };
  }
  if (path.includes('/service-areas/') || path.includes('/window-tinting-')) {
    const citySlug = path.split('/').pop();
    const cityName = citySlug.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    return { trigger: 'auto', delay: 20000, opener: `We service ${cityName} regularly — usually within 2-3 days for most projects. Are you looking for residential or commercial window film?` };
  }
  if (path.includes('/films/casper')) return { trigger: 'auto', delay: 15000, opener: "I see you're looking at Casper Cloaking Film — it makes screens invisible from outside while staying clear from inside. Is this for a conference room or office space?" };
  if (path.includes('/films/frosted') || path.includes('/films/etched')) return { trigger: 'auto', delay: 20000, opener: "Looking for privacy film? I can help you find the right opacity and pattern for your space. Is this for a bathroom, office, or entryway?" };
  if (path.includes('/safety') || path.includes('/security')) return { trigger: 'auto', delay: 15000, opener: "Security film questions? I can walk you through our 4-21 mil options and what's right for your property type. Residential or commercial?" };
  if (path.includes('/commercial')) return { trigger: 'auto', delay: 20000, opener: "Looking at commercial window film? We work with GCs and property managers across Arizona. What type of building are we talking about?" };
  if (path.includes('/residential')) return { trigger: 'auto', delay: 20000, opener: "Looking to tint your home? I can help find the right film for Arizona heat. What's your main goal — heat reduction, privacy, or UV protection?" };
  if (path.includes('/brands/huper-optik')) return { trigger: 'auto', delay: 15000, opener: "Hüper Optik is our newest brand — German nano-ceramic technology, no signal interference, 99% UV rejection. Which series are you interested in — Ceramic, Select, or Safety?" };
  if (path.includes('/brands/')) return { trigger: 'auto', delay: 20000, opener: "Have questions about this film brand? I can compare specs, pricing ranges, and help you pick the right product for your project." };
  if (path.includes('/industries/government')) return { trigger: 'auto', delay: 10000, opener: "Government or institutional project? We handle compliance documentation, security clearances, and blast mitigation specs. What facility type are you working with?" };
  if (path.includes('/industries/')) return { trigger: 'auto', delay: 20000, opener: "Have questions about window film for your industry? I can recommend specific films and connect you with our team for a free estimate." };
  if (path.includes('/store')) return { trigger: 'manual_only', opener: "Need help finding a specific film? Tell me what you're looking for — pattern, opacity, application — and I'll find the right SKU from our 618-film catalog." };
  if (path.includes('/contact') || path.includes('/book-now')) return { trigger: 'auto', delay: 8000, opener: "I can help get your estimate started right now — no form needed. What type of project are you looking at?" };
  return { trigger: 'manual_only', opener: DEFAULT_OPENER };
}

function formatMessage(text) {
  const URL_RE = /(https?:\/\/[^\s"<>]+|arizonahouseoffilm\.com\/[^\s"<>]*)/g;
  const BOLD_RE = /\*\*(.+?)\*\*/g;
  const parts = text.split(URL_RE);
  return parts.map((part, i) => {
    if (URL_RE.test(part)) {
      const href = part.startsWith('http') ? part : `https://${part}`;
      return <a key={i} href={href} target="_blank" rel="noopener noreferrer" style={{ color: '#22c55e', textDecoration: 'underline' }}>{part}</a>;
    }
    const boldParts = part.split(BOLD_RE);
    if (boldParts.length === 1) return part;
    return boldParts.map((bp, j) => j % 2 === 1 ? <strong key={`${i}-${j}`}>{bp}</strong> : bp);
  });
}

const NOT_A_NAME = /\b(estimate|quote|film|window|tint|heat|privacy|cost|install|need|want|help|looking|getting|price|pricing|ballpark|photo|send|ceramic|frosted|security|decorative|residential|commercial)\b/i;
const TRIVIAL_WORDS = /^(yes|no|ok|okay|sure|hello|hi|hey|thanks|thank you|yep|nope|yeah|nah)$/i;

function looksLikeName(text) {
  if (!text || text.length > 40) return false;
  if (!/^[A-Za-z]+(?:\s[A-Za-z]+){0,2}$/.test(text)) return false;
  if (NOT_A_NAME.test(text)) return false;
  if (TRIVIAL_WORDS.test(text)) return false;
  return true;
}

function extractContactInfo(messages) {
  const info = {};
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    if (msg.role !== 'user') continue;
    const text = msg.content.trim();
    if (!info.email) {
      const emailMatch = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/);
      if (emailMatch) info.email = emailMatch[0];
    }
    if (!info.phone) {
      const digits = text.replace(/\D/g, '');
      if (digits.length >= 10) info.phone = text.match(/[\d().\-+\s]{10,}/)?.[0]?.trim() || digits;
    }
    if (!info.name && i > 0) {
      const prior = messages[i - 1];
      const priorAsked = prior?.role === 'assistant' && /\bname\b/i.test(prior.content) && /\b(what|who|may|can|could|your)\b/i.test(prior.content);
      if (priorAsked && looksLikeName(text)) info.name = text;
    }
  }
  if (!info.name) {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].role !== 'user') continue;
      const text = messages[i].content.trim();
      if (looksLikeName(text) && !/@/.test(text)) { info.name = text; break; }
    }
  }
  return info;
}

export default function ChatWidget() {
  const restoredRef = useRef(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = sessionStorage.getItem('ahof_chat');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 1) { restoredRef.current = true; return parsed; }
      }
    } catch {}
    return [OPENING_MESSAGE];
  });
  const [open, setOpen] = useState(restoredRef.current);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [analyzingImage, setAnalyzingImage] = useState(false);
  const [leadCaptured, setLeadCaptured] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', email: '', phone: '', location: '', budget: '', callTime: '' });
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [pulse, setPulse] = useState(true);
  const [pendingImage, setPendingImage] = useState(null);
  const [photoHistory, setPhotoHistory] = useState([]);
  const [showPhotoConsent, setShowPhotoConsent] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);
  const pendingInputRef = useRef(null);

  useEffect(() => {
    if (messages.length > 1) sessionStorage.setItem('ahof_chat', JSON.stringify(messages));
  }, [messages]);
  useEffect(() => {
    if (photoHistory.length > 0) sessionStorage.setItem('ahof_photos', JSON.stringify(photoHistory.map(p => ({ label: p.label, mediaType: p.mediaType }))));
  }, [photoHistory]);

  useEffect(() => {
    if (restoredRef.current) return;
    const context = getPageContext();
    if (context.trigger === 'auto' && !sessionStorage.getItem('ahof_chat_opened')) {
      const timer = setTimeout(() => { setOpen(true); setMessages([{ role: 'assistant', content: context.opener }]); sessionStorage.setItem('ahof_chat_opened', 'true'); }, context.delay);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => { if (open) setPulse(false); }, [open]);

  // Allow any page to force-open the chat by dispatching a custom event.
  // Used by /ai-window-film-estimator CTAs — idempotent, never toggles closed.
  useEffect(() => {
    const forceOpen = () => {
      if (!open) {
        const context = getPageContext();
        if (messages.length === 1 && messages[0].content === DEFAULT_OPENER) {
          setMessages([{ role: 'assistant', content: context.opener }]);
        }
        sessionStorage.setItem('ahof_chat_opened', 'true');
        setOpen(true);
      }
    };
    window.addEventListener('ahof:open-chat', forceOpen);
    return () => window.removeEventListener('ahof:open-chat', forceOpen);
  }, [open, messages]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);
  useEffect(() => {
    if (open) { document.body.style.overflow = 'hidden'; setTimeout(() => inputRef.current?.focus(), 100); }
    else { document.body.style.overflow = ''; }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const ESTIMATE_RE = /\b(estimate|quote|how much|ballpark|cost|price|pricing)\b/i;

  const sendMessage = async (text) => {
    if ((!text.trim() && !pendingImage) || loading) return;

    const imageToSend = pendingImage;
    let updatedPhotoHistory = photoHistory;
    if (imageToSend) {
      const label = `Photo ${photoHistory.length + 1}`;
      updatedPhotoHistory = [...photoHistory, { data: imageToSend.data, mediaType: imageToSend.mediaType, preview: imageToSend.preview, label }];
      setPhotoHistory(updatedPhotoHistory);
    }

    const isEstimateTrigger = !imageToSend && ESTIMATE_RE.test(text) && updatedPhotoHistory.length >= 2;

    const displayContent = pendingImage
      ? (text.trim() ? text : `📷 ${updatedPhotoHistory[updatedPhotoHistory.length - 1]?.label || 'Sent a photo'}`)
      : text;
    const photoLabel = imageToSend ? updatedPhotoHistory[updatedPhotoHistory.length - 1]?.label : undefined;
    const userMessage = { role: 'user', content: displayContent, ...(imageToSend ? { image: imageToSend.preview, photoLabel } : {}) };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setPendingImage(null);
    setInput('');
    setLoading(true);
    if (imageToSend || isEstimateTrigger) setAnalyzingImage(true);

    const detected = extractContactInfo(newMessages);
    if (detected.name || detected.email || detected.phone) {
      setLeadForm(prev => ({
        ...prev,
        ...(detected.name && !prev.name ? { name: detected.name } : {}),
        ...(detected.email && !prev.email ? { email: detected.email } : {}),
        ...(detected.phone && !prev.phone ? { phone: detected.phone } : {}),
      }));
    }

    if (!leadCaptured && !showLeadForm && text.includes('@') && text.includes('.')) {
      setTimeout(() => setShowLeadForm(true), 500);
    }

    try {
      const payload = { messages: newMessages.map(m => ({ role: m.role, content: m.content })) };
      if (isEstimateTrigger) {
        payload.photos = updatedPhotoHistory.map(p => ({ data: p.data, mediaType: p.mediaType, label: p.label }));
        payload.projectEstimate = true;
      } else if (imageToSend) {
        payload.image = { data: imageToSend.data, mediaType: imageToSend.mediaType };
      }
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error('API error');
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assistantText = '';
      setMessages(prev => [...prev, { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value);
        for (const line of chunk.split('\n')) {
          if (line.startsWith('data: ') && line !== 'data: [DONE]') {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.text) {
                assistantText += data.text;
                setMessages(prev => { const u = [...prev]; u[u.length - 1] = { role: 'assistant', content: assistantText }; return u; });
              }
            } catch {}
          }
        }
      }

      if (!leadCaptured && !showLeadForm) {
        const lower = assistantText.toLowerCase();
        const askingForInfo = lower.includes('name') && (lower.includes('email') || lower.includes('phone'));
        const enoughMessages = newMessages.length + 1 >= 8;
        if (askingForInfo || enoughMessages) {
          const allMsgs = [...newMessages, { role: 'assistant', content: assistantText }];
          const d2 = extractContactInfo(allMsgs);
          if (d2.name || d2.email || d2.phone) {
            setLeadForm(prev => ({ ...prev, ...(d2.name && !prev.name ? { name: d2.name } : {}), ...(d2.email && !prev.email ? { email: d2.email } : {}), ...(d2.phone && !prev.phone ? { phone: d2.phone } : {}) }));
          }
          setTimeout(() => setShowLeadForm(true), 1000);
        }
      }

    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting. Please call (480) 788-1591 or email arizonahouseoffilm@gmail.com." }]);
    } finally {
      setLoading(false);
      setAnalyzingImage(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  const submitLead = async () => {
    if (!leadForm.name || !leadForm.email) return;
    const summary = messages.map(m => `${m.role === 'user' ? 'Customer' : 'Assistant'}: ${m.content}`).join('\n\n');
    const photoPayload = photoHistory.slice(0, 5).map(p => ({
      data: p.data, mediaType: p.mediaType || 'image/jpeg', label: p.label,
    }));
    const payload = {
      leadData: {
        name: leadForm.name, email: leadForm.email, phone: leadForm.phone, location: leadForm.location,
        budget: leadForm.budget, callTime: leadForm.callTime,
        photoCount: photoHistory.length, photos: photoPayload, summary,
        sourcePage: window.location.pathname,
      },
    };
    try {
      const resp = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      console.log('Lead submit response:', resp.status);
      setLeadCaptured(true);
      setShowLeadForm(false);
      const timeMsg = leadForm.callTime ? ` Our team will contact you ${leadForm.callTime.toLowerCase()}.` : '';
      setMessages(prev => [...prev, { role: 'assistant', content: `Thanks ${leadForm.name}! Our team will reach out to ${leadForm.email} within 24 hours to schedule your free on-site estimate.${timeMsg} You can also call (480) 788-1591 for immediate assistance.` }]);
    } catch (e) { console.error('Lead error:', e); }
  };

  const handleKeyDown = (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } };

  const compressImage = (file) => new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const img = new Image();
    const reader = new FileReader();
    reader.onload = (e) => {
      img.onload = () => {
        const scale = Math.min(1, 1200 / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8).split(',')[1]);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });

  const handleImageSelect = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    e.target.value = '';

    if (files.length === 1) {
      // Single photo — set as pending, let sendMessage handle everything
      const base64 = await compressImage(files[0]);
      const preview = `data:image/jpeg;base64,${base64}`;
      setPendingImage({ data: base64, mediaType: 'image/jpeg', preview });
      return;
    }

    // Batch: compress all first, then update state once with correct labels
    const compressed = [];
    for (const file of files) {
      compressed.push(await compressImage(file));
    }

    // Build new photos with correct sequential labels
    const batchPhotos = [];
    setPhotoHistory(prev => {
      const newPhotos = compressed.map((base64, i) => ({
        data: base64, mediaType: 'image/jpeg',
        preview: `data:image/jpeg;base64,${base64}`,
        label: `Photo ${prev.length + i + 1}`,
      }));
      batchPhotos.push(...newPhotos);
      return [...prev, ...newPhotos];
    });

    // Add all thumbnails to chat
    // Use setTimeout to let setPhotoHistory flush first
    setTimeout(async () => {
      const thumbMsgs = batchPhotos.map(p => ({
        role: 'user', content: `📷 ${p.label}`, image: p.preview, photoLabel: p.label,
      }));
      setMessages(prev => [...prev, ...thumbMsgs]);

      // Auto-analyze batch — send all photos to Claude immediately
      setLoading(true);
      setAnalyzingImage(true);
      try {
        const payload = {
          messages: [{ role: 'user', content: `I've uploaded ${batchPhotos.length} window photos. Please analyze them.` }],
          photos: batchPhotos.map(p => ({ data: p.data, mediaType: p.mediaType, label: p.label })),
          projectEstimate: true,
        };
        const response = await fetch('/api/chat', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!response.ok) throw new Error('API error');
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let assistantText = '';
        setMessages(prev => [...prev, { role: 'assistant', content: '' }]);
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          for (const line of decoder.decode(value).split('\n')) {
            if (line.startsWith('data: ') && line !== 'data: [DONE]') {
              try {
                const d = JSON.parse(line.slice(6));
                if (d.text) {
                  assistantText += d.text;
                  setMessages(prev => { const u = [...prev]; u[u.length - 1] = { role: 'assistant', content: assistantText }; return u; });
                }
              } catch {}
            }
          }
        }
      } catch {
        setMessages(prev => [...prev, { role: 'assistant', content: "I had trouble analyzing those photos. You can send them one at a time, or type your question and I'll help." }]);
      } finally {
        setLoading(false);
        setAnalyzingImage(false);
      }
    }, 50);
  };

  return (
    <>
      <button
        data-chat-toggle
        onClick={() => {
          if (!open) {
            const context = getPageContext();
            if (messages.length === 1 && messages[0].content === DEFAULT_OPENER) setMessages([{ role: 'assistant', content: context.opener }]);
            sessionStorage.setItem('ahof_chat_opened', 'true');
          }
          setOpen(o => !o);
        }}
        aria-label="Open chat"
        aria-expanded={open}
        style={{
          position:'fixed', bottom:'24px', right:'24px', zIndex:9999,
          width:'60px', height:'60px', borderRadius:'50%',
          background:'linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)',
          border:'2px solid #22c55e', cursor:'pointer',
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow: pulse ? '0 0 0 0 rgba(34,197,94,0.7)' : '0 4px 20px rgba(0,0,0,0.3)',
          animation: pulse ? 'chatPulse 2s infinite' : 'none', transition:'transform 0.2s',
        }}
        onMouseEnter={e => e.currentTarget.style.transform='scale(1.08)'}
        onMouseLeave={e => e.currentTarget.style.transform='scale(1)'}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        ) : (
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
        )}
      </button>

      {open && (
        <div style={{
          position:'fixed', bottom:'96px', right:'24px', zIndex:9998,
          width:'min(380px, calc(100vw - 32px))', height:'min(520px, calc(100vh - 120px))',
          background:'#0f0f1a', border:'1px solid rgba(34,197,94,0.3)', borderRadius:'16px',
          boxShadow:'0 20px 60px rgba(0,0,0,0.5)', display:'flex', flexDirection:'column', overflow:'hidden',
          fontFamily:'system-ui,-apple-system,sans-serif',
        }}>
          {/* Header */}
          <div style={{ background:'linear-gradient(135deg,#1a1a2e 0%,#16213e 100%)', borderBottom:'1px solid rgba(34,197,94,0.2)', padding:'14px 16px', display:'flex', alignItems:'center', gap:'10px' }}>
            <div style={{ width:'36px', height:'36px', borderRadius:'50%', background:'rgba(34,197,94,0.15)', border:'1.5px solid #22c55e', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
            </div>
            <div>
              <div style={{ color:'#fff', fontWeight:700, fontSize:'14px', lineHeight:1.2 }}>Arizona House of Film</div>
              <div style={{ color:'#22c55e', fontSize:'11px', display:'flex', alignItems:'center', gap:'4px' }}>
                <span style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#22c55e', display:'inline-block' }}/>Online · ROC #314088
              </div>
            </div>
          </div>

          {/* Messages */}
          <div style={{ flex:1, overflowY:'auto', padding:'16px', display:'flex', flexDirection:'column', gap:'10px' }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display:'flex', justifyContent: msg.role==='user' ? 'flex-end' : 'flex-start' }}>
                <div style={{
                  maxWidth:'80%', padding:'10px 14px',
                  borderRadius: msg.role==='user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: msg.role==='user' ? 'linear-gradient(135deg,#22c55e,#16a34a)' : 'rgba(255,255,255,0.06)',
                  color:'#fff', fontSize:'13px', lineHeight:'1.5',
                  border: msg.role==='assistant' ? '1px solid rgba(255,255,255,0.08)' : 'none',
                  whiteSpace:'pre-wrap',
                }}>
                  {msg.image && (
                    <div style={{ marginBottom:'6px' }}>
                      <img src={msg.image} alt="Uploaded photo" style={{ maxWidth:'100%', maxHeight:'160px', borderRadius:'8px', display:'block' }} />
                      {msg.photoLabel && <span style={{ fontSize:'10px', color:'rgba(255,255,255,0.6)', marginTop:'2px', display:'block' }}>{msg.photoLabel}</span>}
                    </div>
                  )}
                  {msg.role === 'assistant' ? formatMessage(msg.content) : msg.content}
                  {msg.role === 'assistant' && msg.content && /\btotal.*\$[\d,]+/i.test(msg.content) && photoHistory.length >= 1 && !leadCaptured && (
                    <button onClick={() => setShowLeadForm(true)} style={{
                      marginTop:'8px', display:'block', width:'100%',
                      background:'#22c55e', color:'#000', border:'none',
                      borderRadius:'8px', padding:'8px 12px', fontWeight:700, fontSize:'12px', cursor:'pointer',
                    }}>Get Exact Quote →</button>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div style={{ display:'flex', justifyContent:'flex-start' }}>
                <div style={{ padding:'10px 14px', borderRadius:'16px 16px 16px 4px', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.08)', display:'flex', gap:'6px', alignItems:'center' }}>
                  {analyzingImage && (
                    <span style={{ color:'#9ca3af', fontSize:'12px', marginRight:'2px' }}>
                      {photoHistory.length >= 2 ? `Analyzing ${photoHistory.length} photos for estimate` : 'Analyzing your window photo'}
                    </span>
                  )}
                  {[0,1,2].map(i => (
                    <span key={i} style={{ width:'6px', height:'6px', borderRadius:'50%', background:'#22c55e', display:'inline-block', animation:`typingDot 1.2s ${i*0.2}s infinite` }}/>
                  ))}
                </div>
              </div>
            )}

            {showLeadForm && !leadCaptured && (
              <div style={{ background:'rgba(34,197,94,0.08)', border:'1px solid rgba(34,197,94,0.3)', borderRadius:'12px', padding:'14px', display:'flex', flexDirection:'column', gap:'8px' }}>
                <div style={{ color:'#22c55e', fontSize:'12px', fontWeight:700, marginBottom:'4px' }}>GET YOUR FREE ESTIMATE</div>
                {['name','email','phone','location'].map(field => (
                  <input key={field} type={field==='email' ? 'email' : 'text'}
                    placeholder={field==='name' ? 'Your name *' : field==='email' ? 'Email address *' : field==='phone' ? 'Phone number' : 'City or address'}
                    value={leadForm[field]} onChange={e => setLeadForm(prev => ({ ...prev, [field]: e.target.value }))}
                    style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:'8px', padding:'8px 12px', color:'#fff', fontSize:'13px', outline:'none', width:'100%' }}
                  />
                ))}
                <div>
                  <div style={{ color:'#9ca3af', fontSize:'11px', marginBottom:'4px' }}>Budget range</div>
                  <div style={{ display:'flex', gap:'4px' }}>
                    {['Under $1,000', '$1,000-$3,000', '$3,000+'].map(opt => (
                      <button key={opt} onClick={() => setLeadForm(prev => ({ ...prev, budget: opt }))} style={{
                        flex:1, padding:'6px 4px', borderRadius:'6px', fontSize:'10px', fontWeight:600, cursor:'pointer',
                        background: leadForm.budget === opt ? 'rgba(34,197,94,0.25)' : 'rgba(255,255,255,0.06)',
                        color: leadForm.budget === opt ? '#22c55e' : '#9ca3af',
                        border: leadForm.budget === opt ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.12)',
                      }}>{opt}</button>
                    ))}
                  </div>
                </div>
                <div>
                  <div style={{ color:'#9ca3af', fontSize:'11px', marginBottom:'4px' }}>Best time to call</div>
                  <div style={{ display:'flex', gap:'4px' }}>
                    {['Morning (8-12)', 'Afternoon (12-5)', 'Evening (5-8)'].map(opt => (
                      <button key={opt} onClick={() => setLeadForm(prev => ({ ...prev, callTime: opt }))} style={{
                        flex:1, padding:'6px 4px', borderRadius:'6px', fontSize:'10px', fontWeight:600, cursor:'pointer',
                        background: leadForm.callTime === opt ? 'rgba(34,197,94,0.25)' : 'rgba(255,255,255,0.06)',
                        color: leadForm.callTime === opt ? '#22c55e' : '#9ca3af',
                        border: leadForm.callTime === opt ? '1px solid #22c55e' : '1px solid rgba(255,255,255,0.12)',
                      }}>{opt}</button>
                    ))}
                  </div>
                </div>
                <button onClick={submitLead} disabled={!leadForm.name || !leadForm.email} style={{
                  background:'#22c55e', color:'#000', border:'none', borderRadius:'8px', padding:'9px', fontWeight:700, fontSize:'13px',
                  cursor: leadForm.name && leadForm.email ? 'pointer' : 'not-allowed', opacity: leadForm.name && leadForm.email ? 1 : 0.5,
                }}>Send My Info →</button>
              </div>
            )}
            <div ref={bottomRef}/>
          </div>

          {!showLeadForm && !leadCaptured && (
            <button onClick={() => setShowLeadForm(true)} style={{
              background:'none', border:'none', cursor:'pointer', color:'#22c55e', fontSize:'12px', fontWeight:600,
              padding:'6px 16px', textAlign:'center', borderTop:'1px solid rgba(255,255,255,0.06)',
            }}>Get Free Estimate</button>
          )}

          <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" onChange={handleImageSelect} style={{ display:'none' }} />
          <input ref={galleryInputRef} type="file" accept="image/*" multiple onChange={handleImageSelect} style={{ display:'none' }} />

          {pendingImage && (
            <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', padding:'8px 12px', background:'#0f0f1a', display:'flex', alignItems:'center', gap:'8px' }}>
              <img src={pendingImage.preview} alt="Preview" style={{ width:'48px', height:'48px', objectFit:'cover', borderRadius:'6px', border:'1px solid rgba(34,197,94,0.3)' }} />
              <span style={{ color:'#9ca3af', fontSize:'12px', flex:1 }}>Photo ready to send</span>
              <button onClick={() => setPendingImage(null)} style={{ background:'none', border:'none', color:'#ef4444', cursor:'pointer', fontSize:'16px', padding:'2px 6px' }}>×</button>
            </div>
          )}

          {/* Input bar */}
          <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', padding:'12px', display:'flex', gap:'8px', background:'#0f0f1a' }}>
            <input ref={inputRef} value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKeyDown}
              placeholder={pendingImage ? "Add a message or tap send..." : photoHistory.length > 0 ? "Add more photos or type 'estimate'..." : "Ask about window film..."}
              disabled={loading}
              style={{ flex:1, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'10px', padding:'9px 14px', color:'#fff', fontSize:'13px', outline:'none' }}
            />
            <button onClick={() => { pendingInputRef.current = cameraInputRef; if (sessionStorage.getItem('ahof_photo_consent')) cameraInputRef.current?.click(); else setShowPhotoConsent(true); }}
              disabled={loading} aria-label="Take photo" title="Take photo"
              style={{ background:'none', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'10px', width:'38px', height:'38px', cursor: loading ? 'not-allowed' : 'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, opacity: loading ? 0.4 : 1 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            </button>
            <button onClick={() => { pendingInputRef.current = galleryInputRef; if (sessionStorage.getItem('ahof_photo_consent')) galleryInputRef.current?.click(); else setShowPhotoConsent(true); }}
              disabled={loading} aria-label="Choose from gallery" title="Choose from gallery"
              style={{ background:'none', border:'1px solid rgba(255,255,255,0.1)', borderRadius:'10px', width:'38px', height:'38px', cursor: loading ? 'not-allowed' : 'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, opacity: loading ? 0.4 : 1 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
            </button>
            <button onClick={() => sendMessage(input)} disabled={(!input.trim() && !pendingImage) || loading}
              style={{
                background: (input.trim() || pendingImage) && !loading ? '#22c55e' : 'rgba(34,197,94,0.2)',
                border:'none', borderRadius:'10px', width:'38px', height:'38px',
                cursor: (input.trim() || pendingImage) && !loading ? 'pointer' : 'not-allowed',
                display:'flex', alignItems:'center', justifyContent:'center', transition:'background 0.2s', flexShrink:0,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={(input.trim() || pendingImage) && !loading ? '#000' : '#22c55e'} strokeWidth="2.5">
                <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>
      )}

      {showPhotoConsent && (
        <div style={{ position:'fixed', inset:0, zIndex:10000, background:'rgba(0,0,0,0.6)', display:'flex', alignItems:'center', justifyContent:'center' }}>
          <div style={{ background:'#1a1a2e', border:'1px solid rgba(34,197,94,0.3)', borderRadius:'12px', padding:'20px', maxWidth:'300px', width:'90%', fontFamily:'system-ui,-apple-system,sans-serif' }}>
            <div style={{ fontSize:'16px', marginBottom:'8px' }}><span role="img" aria-label="camera">📷</span> Photo Analysis</div>
            <p style={{ color:'#9ca3af', fontSize:'13px', lineHeight:'1.5', margin:'0 0 16px' }}>Your photo will be analyzed by AI to recommend window film. Images are not stored and are deleted after analysis.</p>
            <div style={{ display:'flex', gap:'8px' }}>
              <button onClick={() => { sessionStorage.setItem('ahof_photo_consent', 'true'); setShowPhotoConsent(false); pendingInputRef.current?.current?.click(); }}
                style={{ flex:1, background:'#22c55e', color:'#000', border:'none', borderRadius:'8px', padding:'10px', fontWeight:700, fontSize:'13px', cursor:'pointer' }}>Got it</button>
              <button onClick={() => setShowPhotoConsent(false)}
                style={{ flex:1, background:'rgba(255,255,255,0.1)', color:'#fff', border:'none', borderRadius:'8px', padding:'10px', fontWeight:600, fontSize:'13px', cursor:'pointer' }}>Cancel</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes chatPulse { 0% { box-shadow: 0 0 0 0 rgba(34,197,94,0.7); } 70% { box-shadow: 0 0 0 12px rgba(34,197,94,0); } 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0); } }
        @keyframes typingDot { 0%,60%,100% { transform:translateY(0); opacity:0.4; } 30% { transform:translateY(-4px); opacity:1; } }
      `}</style>
    </>
  );
}
