import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const responses = {
  syllabus: 'You can find the syllabus in the Academics section. Select your branch and semester to view subjects and download PDFs.',
  timetable: 'Timetables are available in the Academics section. You can also set your branch/semester in the Dashboard for a personalized view.',
  exam: 'Exam schedules are posted in the Announcements section. The End Semester Exams for 2026 begin on May 5th.',
  result: 'Results are declared in the Announcements section, usually 3-4 weeks after exams. Check the portal regularly.',
  cgpa: 'Use the CGPA Calculator in the Tools section to calculate your GPA and CGPA from grades or SGPA values.',
  placement: 'Placement resources are in the Student Resources section. A major drive with TCS, Infosys, and Wipro is scheduled for April 2026.',
  notes: 'Notes and study material are available in the Student Resources section. Filter by branch and category.',
  pyq: 'Previous Year Questions (PYQs) are in the Student Resources section. Filter by PYQ category and your branch.',
  contact: 'MITS Gwalior: Gola Ka Mandir, Gwalior (M.P.) - 474005. Phone: +91-751-2409300. Email: vicechancellor@mitsgwalior.in',
  fee: 'For fee-related queries, please contact the accounts office at MITS or visit the official website.',
  admission: 'Admissions at MITS are through JEE Main / MP PET. Visit the official website for the latest admission details.',
  hostel: 'MITS has separate hostels for boys and girls. Contact the hostel warden or admin office for availability.',
  scholarship: 'Scholarship applications are open. Check the Announcements section for deadlines and eligibility criteria.',
  default: "I'm not sure about that. Try asking about: syllabus, timetable, exams, results, CGPA, placement, notes, PYQs, or contact info.",
};

function getResponse(msg) {
  const m = msg.toLowerCase();
  if (m.includes('syllabus') || m.includes('scheme') || m.includes('subject')) return responses.syllabus;
  if (m.includes('timetable') || m.includes('time table') || m.includes('schedule')) return responses.timetable;
  if (m.includes('exam') || m.includes('examination')) return responses.exam;
  if (m.includes('result') || m.includes('marks') || m.includes('grade')) return responses.result;
  if (m.includes('cgpa') || m.includes('gpa') || m.includes('sgpa') || m.includes('calculator')) return responses.cgpa;
  if (m.includes('placement') || m.includes('job') || m.includes('company') || m.includes('recruit')) return responses.placement;
  if (m.includes('note') || m.includes('study material')) return responses.notes;
  if (m.includes('pyq') || m.includes('previous year') || m.includes('question paper')) return responses.pyq;
  if (m.includes('contact') || m.includes('address') || m.includes('phone') || m.includes('email')) return responses.contact;
  if (m.includes('fee') || m.includes('tuition') || m.includes('payment')) return responses.fee;
  if (m.includes('admission') || m.includes('apply') || m.includes('jee')) return responses.admission;
  if (m.includes('hostel') || m.includes('accommodation') || m.includes('room')) return responses.hostel;
  if (m.includes('scholarship') || m.includes('financial')) return responses.scholarship;
  return responses.default;
}

const suggestions = ['3rd sem syllabus CSE', 'Exam schedule', 'CGPA calculator', 'Placement info', 'Contact details'];

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I\'m the MITS Assistant. Ask me about syllabus, exams, results, placements, or anything else!' }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages(prev => [...prev, { from: 'user', text: msg }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(prev => [...prev, { from: 'bot', text: getResponse(msg) }]);
    }, 800);
  };

  return (
    <>
      {/* Chat toggle button */}
      <button className={`chat-toggle${open ? ' open' : ''}`} onClick={() => setOpen(!open)} aria-label="Chat assistant">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
        {!open && <span className="chat-pulse" />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar"><Bot size={18} /></div>
            <div>
              <strong>MITS Assistant</strong>
              <span className="chat-status">● Online</span>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)}><X size={16} /></button>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>
                {m.from === 'bot' && <div className="msg-avatar"><Bot size={14} /></div>}
                <div className="msg-bubble">{m.text}</div>
              </div>
            ))}
            {typing && (
              <div className="chat-msg bot">
                <div className="msg-avatar"><Bot size={14} /></div>
                <div className="msg-bubble typing">
                  <span /><span /><span />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div className="chat-suggestions">
            {suggestions.map(s => (
              <button key={s} className="suggestion-chip" onClick={() => send(s)}>{s}</button>
            ))}
          </div>

          <div className="chat-input-wrap">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Ask anything..."
              className="chat-input"
            />
            <button className="chat-send" onClick={() => send()} aria-label="Send">
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
