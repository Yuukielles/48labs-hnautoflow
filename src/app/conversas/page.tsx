import { MessageSquare, Settings, Phone } from "lucide-react";

export default function ConversasPage() {
  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] animate-in fade-in duration-500">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Conversas</h1>
          <p className="text-sm text-slate-500 mt-1">Atendimento via WhatsApp integrado.</p>
        </div>
      </div>

      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 flex overflow-hidden">
        {/* Chat List */}
        <div className="w-1/3 border-r border-slate-100 flex flex-col">
          <div className="p-4 border-b border-slate-100">
            <input 
              type="text" 
              placeholder="Buscar conversa..." 
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex-1 overflow-y-auto">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors flex gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold shrink-0">
                  C{i}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-sm font-medium text-slate-900 truncate">Cliente {i}</h3>
                    <span className="text-xs text-slate-400">10:4{i}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">Tem a peça do Gol G5?</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-slate-50/30">
          <div className="h-16 border-b border-slate-100 bg-white flex items-center justify-between px-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold shrink-0">
                C1
              </div>
              <div>
                <h2 className="text-sm font-semibold text-slate-900">Cliente 1</h2>
                <p className="text-xs text-green-600 font-medium">Online</p>
              </div>
            </div>
            <div className="flex gap-2 text-slate-400">
              <button className="p-2 hover:bg-slate-100 rounded-full transition-colors"><Phone className="w-5 h-5" /></button>
              <button className="p-2 hover:bg-slate-100 rounded-full transition-colors"><Settings className="w-5 h-5" /></button>
            </div>
          </div>
          
          <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
            <div className="self-start max-w-[80%] bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-2 shadow-sm">
              <p className="text-sm text-slate-700">Bom dia! Vocês tem a bomba d'água do Gol G5?</p>
              <span className="text-[10px] text-slate-400 mt-1 block">10:41</span>
            </div>
            <div className="self-end max-w-[80%] bg-primary-600 text-white rounded-2xl rounded-tr-sm px-4 py-2 shadow-sm">
              <p className="text-sm">Bom dia! Temos sim. Original ou paralela?</p>
              <span className="text-[10px] text-primary-100 mt-1 block text-right">10:42</span>
            </div>
          </div>
          
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="Digite sua mensagem..." 
                className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
                Enviar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
