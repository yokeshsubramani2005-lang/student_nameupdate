"use client";
import Link from 'next/link';
import { use, useState, useEffect } from 'react';
import { getAssets, getSquad, updateSquadName, askSquadAI } from '../../../actions';

export default function SquadDetails({ params }: { params: Promise<{ squadId: string }> }) {
  const { squadId } = use(params);
  const id = squadId || '0000';

  const [squadName, setSquadName] = useState(`SQUAD ${id.slice(-4)}`);
  const [isEditing, setIsEditing] = useState(false);

  const [messages, setMessages] = useState<{sender: string, text: string}[]>([
    { sender: 'SYSTEM', text: 'Encrypted relay established. End-to-end operational.' },
    { sender: 'Stark', text: 'Team, drop the latest physics notes here.' }
  ]);
  const [chatInput, setChatInput] = useState('');
  
  const [assets, setAssets] = useState<any[]>([]);

  // Load Data
  useEffect(() => {
    getAssets().then(setAssets);
    getSquad(id).then(s => {
       if (s && s.name) setSquadName(s.name)
    });
  }, [id]);

  const sendMsg = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput;
    setMessages(prev => [...prev, { sender: 'YOU', text: userMsg }]);
    setChatInput('');
    
    // Call the Squad AI
    const aiResponseText = await askSquadAI(userMsg);
    
    setMessages(prev => [...prev, { 
        sender: 'SQUAD AI', 
        text: aiResponseText 
    }]);
  }

  return (
    <div className="bg-background text-on-background min-h-screen">
      {/* Top Navbar */}
      <nav className="bg-zinc-950/80 backdrop-blur-xl w-full z-50 shadow-sm flex items-center px-6 h-16 sticky top-0 border-b border-red-500/20">
        <Link href="/communities" className="text-red-500 flex items-center gap-2 hover:bg-zinc-800/50 p-2 rounded-lg transition-colors">
          <span className="material-symbols-outlined">arrow_back</span>
          <span className="font-headline font-bold uppercase tracking-widest text-xs">Back to Hub</span>
        </Link>
        
        {/* MUTABLE SQUAD NAME */}
        {isEditing ? (
          <input 
            autoFocus
            className="ml-auto bg-zinc-950/50 text-red-500 font-['Space_Grotesk'] tracking-widest uppercase font-black italic text-lg border-b border-red-500 focus:outline-none px-2 w-64 text-right"
            value={squadName}
            onChange={(e) => setSquadName(e.target.value)}
            onBlur={() => { setIsEditing(false); updateSquadName(id, squadName); }}
            onKeyDown={(e) => {
              if (e.key === 'Enter') { setIsEditing(false); updateSquadName(id, squadName); }
            }}
          />
        ) : (
          <span 
             onClick={() => setIsEditing(true)} 
             className="ml-auto font-['Space_Grotesk'] tracking-widest uppercase font-black italic text-lg text-red-500 cursor-pointer hover:bg-zinc-800/50 px-2 rounded-lg transition-colors border border-transparent hover:border-red-500/20 flex items-center gap-2"
             title="Click to Rename Unit"
          >
             {squadName} <span className="material-symbols-outlined text-sm opacity-60">edit</span>
          </span>
        )}
      </nav>

      <main className="pt-12 pb-32 px-6 max-w-5xl mx-auto space-y-8">
        <header className="border-b border-outline-variant/10 pb-8">
          <span className="inline-block px-3 py-1 bg-red-500/10 text-red-500 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 border border-red-500/20">Secured Channel</span>
          <h1 className="font-headline text-4xl md:text-5xl font-black uppercase tracking-tighter">Tactical Operation Room</h1>
          <p className="text-on-surface-variant mt-4 font-body opacity-80">Welcome to the private interior hub for this unit. Drop intel, view schedules, and collaborate.</p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Live Chat Panel */}
          <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10 flex flex-col h-[500px]">
             <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/10 pb-4">
                <span className="material-symbols-outlined text-tertiary">chat</span>
                <h3 className="font-headline font-bold text-xl uppercase tracking-tighter">Live Encrypted Comms</h3>
             </div>
             
             {/* Chat Log */}
             <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`p-3 rounded-lg max-w-[85%] ${msg.sender === 'YOU' ? 'bg-tertiary/20 text-tertiary ml-auto border border-tertiary/20' : msg.sender === 'SQUAD AI' ? 'bg-primary-container/20 text-[#ffb3ad] border border-primary-container/30' : 'bg-surface-container-high text-on-surface border border-outline-variant/5'}`}>
                    <span className={`text-[10px] font-bold tracking-widest uppercase block mb-1 ${msg.sender === 'YOU' ? 'text-tertiary' : msg.sender === 'SQUAD AI' ? 'text-primary' : 'text-on-surface-variant'}`}>{msg.sender}</span>
                    <p className="font-body text-sm line-clamp-3 overflow-hidden">{msg.text}</p>
                  </div>
                ))}
             </div>

             {/* Chat Input */}
             <form onSubmit={sendMsg} className="mt-4 flex gap-2 pt-4 border-t border-outline-variant/10">
               <input 
                 value={chatInput} 
                 onChange={e => setChatInput(e.target.value)} 
                 type="text" 
                 className="flex-1 bg-surface-container-highest border-none rounded-lg p-3 text-sm focus:ring-1 focus:ring-tertiary" 
                 placeholder="Transmit secure message..." 
               />
               <button type="submit" className="px-5 py-2 bg-tertiary text-black rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-[#ffe35c] transition-colors"><span className="material-symbols-outlined text-sm">send</span></button>
             </form>
          </div>

          {/* Connected Assets Panel */}
          <div className="bg-surface-container-low rounded-xl p-6 border border-outline-variant/10 flex flex-col h-[500px]">
             <div className="flex items-center gap-3 mb-6 border-b border-outline-variant/10 pb-4">
                <span className="material-symbols-outlined text-primary">folder_shared</span>
                <h3 className="font-headline font-bold text-xl uppercase tracking-tighter">Squad Intel Drop</h3>
             </div>
             
             <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar">
                {assets.length === 0 ? (
                  <p className="text-sm text-on-surface-variant font-light text-center py-10 opacity-70">No data assets uploaded to the core yet.</p>
                ) : assets.map(asset => (
                  <div key={asset.id} className="flex items-center justify-between bg-surface-container-high p-3 rounded-lg border border-outline-variant/5">
                    <div className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary text-xl">description</span>
                      <div className="truncate">
                        <p className="text-xs font-bold font-headline uppercase truncate w-48">{asset.name}</p>
                        <p className="text-[9px] uppercase tracking-widest text-on-surface-variant">{(asset.sizeBytes/1024).toFixed(1)} KB</p>
                      </div>
                    </div>
                    <Link href="/materials" className="text-primary hover:text-red-400"><span className="material-symbols-outlined text-sm">open_in_new</span></Link>
                  </div>
                ))}
             </div>

             <div className="mt-4 pt-4 border-t border-outline-variant/10 text-center">
               <span className="text-xs text-on-surface-variant uppercase tracking-widest mb-3 block">{assets.length} Files Discovered</span>
               <Link href="/materials" className="w-full inline-block py-3 bg-primary/10 text-primary border border-primary/20 rounded-lg font-bold text-xs uppercase tracking-widest hover:bg-primary/20 transition-colors">ACCESS MAIN HUB</Link>
             </div>
          </div>
        </section>

      </main>
    </div>
  );
}
