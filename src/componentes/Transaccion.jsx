import React from "react";

const Transaccion = ({ text, amount, setText, setAmount, addTransaction }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 border-b pb-2 md:border-none md:pb-0">
        <div className="w-4 h-4 rounded-full bg-[#f25c22] flex items-center justify-center text-white text-[10px] font-bold">
          +
        </div>
        <h2 className="text-sm font-bold text-slate-700 md:text-base md:text-[#0f172a]">
          Nueva Transacción
        </h2>
      </div>

      <form onSubmit={addTransaction} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#334155] md:text-gray-400 mb-1">
            Concepto
          </label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Ej. Alquiler"
            className="w-full p-3 bg-white border border-gray-200 rounded-xl outline-none text-sm shadow-sm focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#334155] md:text-gray-400 mb-1">
            Monto{" "}
            <span className="text-[10px] text-gray-400 font-normal md:hidden">
              (negativo - gasto, positivo - ingreso)
            </span>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="$ 0.00"
            className="w-full p-3 bg-white border border-gray-200 rounded-xl outline-none text-sm shadow-sm focus:border-indigo-500"
          />
          <span className="text-[11px] text-gray-400 italic mt-1 hidden md:block">
            (Positivo = ingreso, negativo = gasto)
          </span>
        </div>

        <button
          type="submit"
          className="w-full bg-[#4f46e5] md:bg-[#f25c22] text-white p-3.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95"
        >
          Agregar Transacción
        </button>
      </form>
    </div>
  );
};

export default Transaccion;
