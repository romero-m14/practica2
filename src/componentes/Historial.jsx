import React from "react";

const Historial = ({ lista, deleteTransaction }) => {
  return (
    <div className="space-y-4 mt-2 md:mt-0">
      <div className="flex items-center justify-between border-b pb-2 md:border-none md:pb-0">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-[#f25c22] flex items-center justify-center relative before:content-[''] before:absolute before:w-1 before:h-1 before:bg-[#f25c22] before:top-0.5">
            <div className="w-1 h-1.5 border-l border-b border-[#f25c22] absolute top-0.5 left-1"></div>
          </div>
          <h2 className="text-sm font-bold text-slate-700 md:text-base md:text-[#0f172a]">
            Historial
          </h2>
        </div>
        <span className="text-[11px] font-medium text-gray-400 uppercase hidden md:inline">
          Últimos movimientos
        </span>
      </div>

      <div className="space-y-3">
        {lista.map((item) => (
          <div
            key={item.id}
            className={`flex justify-between items-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm border-l-4 ${
              item.amount >= 0 ? "border-l-[#10b981]" : "border-l-[#ef4444]"
            }`}
          >
            <div>
              <p className="text-sm font-bold text-[#334155]">{item.text}</p>
              <p className="text-[10px] text-gray-400 uppercase tracking-wide mt-0.5">
                {item.amount >= 0 ? "HOY, 09:00 AM" : "AYER, 08:30 PM"}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`text-sm font-bold ${item.amount >= 0 ? "text-[#10b981]" : "text-[#ef4444]"}`}
              >
                {item.amount >= 0
                  ? `+$${item.amount.toFixed(2)}`
                  : `-$${Math.abs(item.amount).toFixed(2)}`}
              </span>
              <button
                type="button"
                onClick={() => deleteTransaction(item.id)}
                className="text-gray-400 hover:text-red-500 font-bold px-1 text-xs"
              >
                ✕
              </button>
            </div>
          </div>
        ))}

        {lista.length === 0 && (
          <p className="text-center py-8 text-xs font-medium text-gray-400">
            No hay movimientos registrados. ¡Agrega uno!
          </p>
        )}
      </div>
    </div>
  );
};

export default Historial;
