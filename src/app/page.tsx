"use client";

import { Users, DollarSign, MessageSquare, ArrowUpRight, Activity } from "lucide-react";

const stats = [
  { name: "Total de Leads", value: "8.234", change: "+12.5%", changeType: "positive", icon: Users },
  { name: "Receita (Mês)", value: "R$ 45.231,89", change: "+5.4%", changeType: "positive", icon: DollarSign },
  { name: "Mensagens WhatsApp", value: "1.234", change: "-2.1%", changeType: "negative", icon: MessageSquare },
  { name: "Orçamentos Fechados", value: "342", change: "+18.2%", changeType: "positive", icon: ArrowUpRight },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Visão geral do desempenho da sua Auto Peças.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm">
            Exportar Relatório
          </button>
          <button className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
            Novo Orçamento
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <div
            key={item.name}
            className="relative overflow-hidden rounded-xl bg-white p-5 shadow-sm border border-slate-100 transition-all hover:shadow-md"
          >
            <dt>
              <div className="absolute rounded-lg bg-primary-50 p-3">
                <item.icon className="h-6 w-6 text-primary-600" aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-slate-500">{item.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline pb-1 sm:pb-2">
              <p className="text-2xl font-semibold text-slate-900">{item.value}</p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  item.changeType === "positive" ? "text-green-600" : "text-red-600"
                }`}
              >
                {item.change}
              </p>
            </dd>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-900">Vendas Recentes</h2>
            <button className="text-sm text-primary-600 font-medium hover:text-primary-700">Ver tudo</button>
          </div>
          <div className="h-64 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-100 rounded-lg bg-slate-50/50">
            <Activity className="h-8 w-8 text-slate-300 mb-2" />
            <p>Gráfico de vendas será renderizado aqui.</p>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Atividades Recentes</h2>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Novo orçamento aprovado</p>
                  <p className="text-xs text-slate-500">Cliente: Oficina do João • Há {i * 10} min</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
