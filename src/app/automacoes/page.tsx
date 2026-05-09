import { Workflow, Plus, Zap, MessageSquare, Bot } from "lucide-react";

export default function AutomacoesPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Automações</h1>
          <p className="text-sm text-slate-500 mt-1">Configure regras para envio automático e IA.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
          <Plus className="h-4 w-4" />
          Nova Automação
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col items-start hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-green-500"></div>
          <div className="h-12 w-12 rounded-lg bg-primary-50 flex items-center justify-center text-primary-600 mb-4">
            <MessageSquare className="h-6 w-6" />
          </div>
          <h3 className="font-semibold text-slate-900 text-lg mb-1">Boas-vindas WhatsApp</h3>
          <p className="text-sm text-slate-500 mb-4">Envia uma mensagem automática assim que o cliente entra em contato pela primeira vez.</p>
          <div className="mt-auto flex items-center justify-between w-full pt-4 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Ativo
            </span>
            <button className="text-sm text-primary-600 font-medium hover:text-primary-700">Editar</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col items-start hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-slate-300"></div>
          <div className="h-12 w-12 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 mb-4">
            <Bot className="h-6 w-6" />
          </div>
          <h3 className="font-semibold text-slate-900 text-lg mb-1">Qualificação por IA</h3>
          <p className="text-sm text-slate-500 mb-4">A IA responde perguntas iniciais e coleta dados antes de passar para o atendente.</p>
          <div className="mt-auto flex items-center justify-between w-full pt-4 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-slate-100 text-slate-600">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
              Inativo
            </span>
            <button className="text-sm text-primary-600 font-medium hover:text-primary-700">Configurar</button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col items-start hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="absolute top-0 right-0 w-2 h-full bg-green-500"></div>
          <div className="h-12 w-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
            <Zap className="h-6 w-6" />
          </div>
          <h3 className="font-semibold text-slate-900 text-lg mb-1">Lembrete de Carrinho</h3>
          <p className="text-sm text-slate-500 mb-4">Envia um lembrete no WhatsApp para orçamentos enviados e não respondidos em 24h.</p>
          <div className="mt-auto flex items-center justify-between w-full pt-4 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
              Ativo
            </span>
            <button className="text-sm text-primary-600 font-medium hover:text-primary-700">Editar</button>
          </div>
        </div>
      </div>
    </div>
  );
}
