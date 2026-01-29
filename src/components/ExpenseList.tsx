import { useMemo } from "react"
import { useBudget } from "../hooks/useBudget"
import { ExpenseDetails } from "./ExpenseDetails"
import { ArchiveBoxIcon } from "@heroicons/react/24/solid"

export const ExpenseList = () => {

    const { state } = useBudget()

    const filteredExpenses = state.currentCategory ? state.expenses.filter(expense => expense.category === state.currentCategory) : state.expenses

    const isEmpty = useMemo(() => filteredExpenses.length === 0, [state.expenses])
    return (
        <>
            {isEmpty ? (
                <div className="bg-white shadow-lg rounded-lg p-10 flex flex-col items-center justify-center border-2 border-dashed border-gray-200">
                    {/* Icono Moderno */}
                    <div className="bg-blue-50 p-4 rounded-full mb-4">
                        <ArchiveBoxIcon className="w-12 h-12 text-blue-500" />
                    </div>

                    {/* Texto Descriptivo */}
                    <p className="text-gray-800 text-xl font-bold">No hay gastos aún</p>
                    <p className="text-gray-500 text-center mt-2">
                        ¡Empieza agregando uno nuevo!
                    </p>
                </div>
            ) : (
                <>
                    <p className="text-gray-600 text-2xl font-bold mt-5">Listado de Gastos</p>

                    {/* Contenedor con Scroll para la lista */}
                    <div className="bg-white shadow-lg rounded-lg p-5 overflow-y-auto max-h-[60vh] lg:max-h-[70vh] custom-scroll">
                        {filteredExpenses.map(expense => (
                            <ExpenseDetails
                                key={expense.id}
                                expense={expense}
                            />
                        ))}
                    </div>
                </>
            )}
        </>
    )
}
