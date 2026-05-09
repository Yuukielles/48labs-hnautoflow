import { User, Store, Bell, Shield, Database } from "lucide-react";

export default function ConfiguracoesPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Configurações</h1>
          <p className="text-sm text-slate-500 mt-1">Gerencie as preferências da sua conta e integrações.</p>
        </div>
        <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
          Salvar Alterações
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-64 shrink-0">
          <nav className="flex flex-col gap-1">
            <a href="#" className="bg-primary-50 text-primary-700 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2">
              <Store className="h-4 w-4" /> Dados da Empresa
            </a>
            <a href="#" className="text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors">
              <User className="h-4 w-4" /> Perfil
            </a>
            <a href="#" className="text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors">
              <Database className="h-4 w-4" /> Integrações (API)
            </a>
            <a href="#" className="text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors">
              <Bell className="h-4 w-4" /> Notificações
            </a>
            <a href="#" className="text-slate-600 hover:bg-slate-50 hover:text-slate-900 px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors">
              <Shield className="h-4 w-4" /> Segurança
            </a>
          </nav>
        </div>

        <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Dados da Empresa</h2>
          
          <div className="space-y-5 max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Nome Fantasia</label>
                <input type="text" defaultValue="HN Auto Peças" className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Razão Social</label>
                <input type="text" defaultValue="HN Comércio de Peças LTDA" className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">CNPJ</label>
              <input type="text" defaultValue="12.345.678/0001-90" className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Telefone WhatsApp</label>
                <input type="text" defaultValue="(11) 99999-9999" className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">E-mail de Contato</label>
                <input type="email" defaultValue="contato@hnauto.com.br" className="w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm" />
              </div>
            </div>

            <hr className="border-slate-200 my-6" />
            
            <h3 className="text-sm font-medium text-slate-900 mb-4">Integração WhatsApp API</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-900">Status da Conexão</p>
                  <p className="text-xs text-slate-500 mt-1">Sua conta está conectada e recebendo mensagens.</p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-green-50 text-green-700">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  Conectado
                </span>
              </div>
              <div className="mt-4 flex gap-3">
                <button className="text-sm text-primary-600 font-medium hover:text-primary-700">Testar Conexão</button>
                <button className="text-sm text-red-600 font-medium hover:text-red-700">Desconectar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
