import { Plus, PackageSearch } from "lucide-react";

export default function CatalogoPage() {
  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Catálogo</h1>
          <p className="text-sm text-slate-500 mt-1">Gerencie suas peças e estoque.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors shadow-sm">
          <Plus className="h-4 w-4" />
          Nova Peça
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-all group">
            <div className="h-40 bg-slate-50 border-b border-slate-100 flex items-center justify-center text-slate-300 group-hover:bg-slate-100 transition-colors">
              <PackageSearch className="h-10 w-10" />
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-slate-900 leading-tight">Pastilha de Freio Cobreq</h3>
                <span className="text-primary-600 font-bold text-sm bg-primary-50 px-2 py-0.5 rounded">R$ 89,90</span>
              </div>
              <p className="text-xs text-slate-500 mb-3">Cód: CBR-123{i} • Aplicação: Gol, Voyage, Saveiro</p>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500">Estoque:</span>
                <span className="font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">12 unid.</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
