import { useState, useRef, useEffect } from 'react';
import Icon from '../../components/Icon';

const conversations = [
  {
    id: 'support',
    name: 'Connectin Support',
    avatar: 'CS',
    isAdmin: true,
    online: true,
    lastMessage: "We're here to help! Let us know if you need anything.",
    time: 'Just now',
    unread: 1,
    messages: [
      { id: 1, from: 'them', text: "Welcome to Connectin! We're glad to have you on board.", time: '10:00 AM' },
      { id: 2, from: 'them', text: "If you have any questions about using the platform, setting up your profile, or finding the right connections — don't hesitate to reach out.", time: '10:01 AM' },
      { id: 3, from: 'me', text: "Thanks! I'm excited to get started. How do I boost my profile visibility?", time: '10:15 AM' },
      { id: 4, from: 'them', text: 'Great question! You can upgrade to our Premium plan to get a visibility boost on search results. You can also complete your profile fully — businesses with complete profiles get 3x more connection requests.', time: '10:18 AM' },
      { id: 5, from: 'them', text: "We're here to help! Let us know if you need anything.", time: '10:19 AM' },
    ],
  },
  {
    id: 'tv',
    name: 'TechVentures Inc.',
    avatar: 'TV',
    isAdmin: false,
    online: true,
    lastMessage: "That sounds great! Let's schedule a call this week.",
    time: '2h ago',
    unread: 2,
    messages: [
      { id: 1, from: 'them', text: 'Hi John! We saw your company profile and think there could be a great synergy between our products.', time: '9:00 AM' },
      { id: 2, from: 'me', text: "Hi! Thanks for reaching out. I checked your profile too — your API platform looks impressive. What kind of partnership are you thinking about?", time: '9:30 AM' },
      { id: 3, from: 'them', text: "We're looking for an integration partner to help us connect our CRM tools with enterprise clients. Your team's experience seems like a perfect fit.", time: '9:45 AM' },
      { id: 4, from: 'me', text: "That's definitely something we can help with. We've done similar integrations for other B2B platforms.", time: '10:00 AM' },
      { id: 5, from: 'them', text: "That sounds great! Let's schedule a call this week.", time: '10:05 AM' },
    ],
  },
  {
    id: 'gs',
    name: 'GreenScale Solutions',
    avatar: 'GS',
    isAdmin: false,
    online: false,
    lastMessage: 'Looking forward to the proposal.',
    time: 'Yesterday',
    unread: 0,
    messages: [
      { id: 1, from: 'them', text: 'Hello! We connected at the B2B Mixer last month. Wanted to follow up on the health-tech collaboration.', time: 'Mon 2:00 PM' },
      { id: 2, from: 'me', text: "Yes, I remember! Great to reconnect. We've been working on a pilot program that might align well.", time: 'Mon 3:15 PM' },
      { id: 3, from: 'them', text: 'That sounds interesting. Could you share more details? Maybe a brief proposal?', time: 'Mon 4:00 PM' },
      { id: 4, from: 'me', text: "Sure, I'll put something together and send it over by end of week.", time: 'Tue 9:00 AM' },
      { id: 5, from: 'them', text: 'Looking forward to the proposal.', time: 'Tue 9:15 AM' },
    ],
  },
  {
    id: 'ac',
    name: 'Atlas Capital Group',
    avatar: 'AC',
    isAdmin: false,
    online: true,
    lastMessage: "We'd love to learn more about your growth metrics.",
    time: 'Yesterday',
    unread: 0,
    messages: [
      { id: 1, from: 'them', text: "Hi John, we're an early-stage VC and your company caught our attention. Are you currently raising?", time: 'Mon 11:00 AM' },
      { id: 2, from: 'me', text: "We're exploring options for our Series A. Would be great to chat.", time: 'Mon 2:00 PM' },
      { id: 3, from: 'them', text: "We'd love to learn more about your growth metrics.", time: 'Mon 2:30 PM' },
    ],
  },
  {
    id: 'bs',
    name: 'Bloom Strategy',
    avatar: 'BS',
    isAdmin: false,
    online: false,
    lastMessage: 'Thanks for the intro!',
    time: '3 days ago',
    unread: 0,
    messages: [
      { id: 1, from: 'me', text: 'Hi! I saw your consulting profile. We might need GTM strategy help for our new product line.', time: 'Fri 10:00 AM' },
      { id: 2, from: 'them', text: "Hi John! We'd be happy to help. Can you share more about the product and target market?", time: 'Fri 11:30 AM' },
      { id: 3, from: 'me', text: "It's a B2B SaaS tool targeting mid-market companies in West Africa. I'll send over a brief.", time: 'Fri 12:00 PM' },
      { id: 4, from: 'them', text: 'Thanks for the intro!', time: 'Fri 12:15 PM' },
    ],
  },
];

const MessagesPage = () => {
  const [activeConvo, setActiveConvo] = useState(conversations[0]);
  const [newMessage, setNewMessage] = useState('');
  const [localMessages, setLocalMessages] = useState({});
  const [showConvoList, setShowConvoList] = useState(true);
  const messagesEndRef = useRef(null);

  const currentMessages = [
    ...activeConvo.messages,
    ...(localMessages[activeConvo.id] || []),
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [currentMessages.length, activeConvo.id]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const msg = {
      id: Date.now(),
      from: 'me',
      text: newMessage.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setLocalMessages((prev) => ({
      ...prev,
      [activeConvo.id]: [...(prev[activeConvo.id] || []), msg],
    }));
    setNewMessage('');
  };

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <style>{`
        .dm-box{display:grid;grid-template-columns:340px minmax(0,1fr);height:min(720px,calc(100vh - 140px));min-height:480px;padding:0;overflow:hidden}
        .dm-list{display:flex;flex-direction:column;min-height:0;box-shadow:1px 0 0 var(--line)}
        .dm-chat{display:flex;flex-direction:column;min-height:0;min-width:0}
        .dm-back{display:none}
        @media (max-width:860px){
          .dm-box{grid-template-columns:minmax(0,1fr)}
          .dm-list.off,.dm-chat.off{display:none}
          .dm-back{display:inline-flex}
        }
      `}</style>
      <div className="pn-hd">
        <div>
          <h2 className="d3">Messages</h2>
          <p className="small">Chat with your connections and the Connectin team.</p>
        </div>
      </div>

      <div className="card dm-box">
        <div className={`dm-list${showConvoList ? '' : ' off'}`}>
          <div style={{ padding: 16 }}>
            <label className="inp-wrap">
              <Icon n="search" />
              <input type="text" placeholder="Search conversations..." className="inp pill" />
            </label>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '0 10px 10px', display: 'grid', gap: 4, alignContent: 'start' }}>
            {conversations.map((convo) => (
              <button
                key={convo.id}
                onClick={() => { setActiveConvo(convo); setShowConvoList(false); }}
                style={{
                  display: 'flex', alignItems: 'flex-start', gap: 12, padding: 12, textAlign: 'left', width: '100%',
                  borderRadius: 'var(--r-m)', background: activeConvo.id === convo.id ? 'var(--mist)' : 'transparent',
                }}
              >
                <div className={`av t0${convo.online ? '' : ''}`} style={convo.isAdmin ? { background: 'var(--lime)', color: '#000' } : undefined}>
                  {convo.avatar}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                      <strong style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{convo.name}</strong>
                      {convo.isAdmin && <span className="chip chip-lime chip-sm">TEAM</span>}
                    </div>
                    <span className="tiny" style={{ flex: 'none' }}>{convo.time}</span>
                  </div>
                  <p className="tiny" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{convo.lastMessage}</p>
                </div>
                {convo.unread > 0 && <span className="chip chip-dark chip-sm">{convo.unread}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className={`dm-chat${showConvoList ? ' off' : ''}`}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', boxShadow: '0 1px 0 var(--line)' }}>
            <button type="button" className="btn btn-ghost btn-xs dm-back" aria-label="Back" onClick={() => setShowConvoList(true)}>
              <Icon n="chevron-down" style={{ transform: 'rotate(90deg)' }} />
            </button>
            <div className="av sm t0" style={activeConvo.isAdmin ? { background: 'var(--lime)', color: '#000' } : undefined}>{activeConvo.avatar}</div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <strong>{activeConvo.name}</strong>
                {activeConvo.isAdmin && <span className="chip chip-lime chip-sm">TEAM</span>}
              </div>
              <span className={`chip chip-sm ${activeConvo.online ? 'chip-ok' : 'chip-mute'}`}>
                {activeConvo.online ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'grid', gap: 14, alignContent: 'start', background: 'var(--mist)' }}>
            {currentMessages.map((msg) => (
              <div key={msg.id} style={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start' }}>
                <div style={{ maxWidth: '78%' }}>
                  <div
                    style={{
                      padding: '12px 16px', fontSize: 15, lineHeight: 1.45,
                      ...(msg.from === 'me'
                        ? { background: 'var(--deep)', color: '#fff', borderRadius: 'var(--r-m) var(--r-m) 7px var(--r-m)' }
                        : { background: '#fff', color: 'var(--fg)', boxShadow: '0 0 0 1px var(--line)', borderRadius: 'var(--r-m) var(--r-m) var(--r-m) 7px' }),
                    }}
                  >
                    {msg.text}
                  </div>
                  <p className="tiny" style={{ marginTop: 4, textAlign: msg.from === 'me' ? 'right' : 'left' }}>{msg.time}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSend} style={{ padding: 16, display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 -1px 0 var(--line)' }}>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="inp pill"
              style={{ flex: 1 }}
            />
            <button type="submit" className="btn btn-accent btn-sm" disabled={!newMessage.trim()} aria-label="Send">
              <Icon n="send" /> Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;
