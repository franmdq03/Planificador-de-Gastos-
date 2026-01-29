import { useEffect, useMemo } from "react"
import { BudgetForm } from "./components/BudgetForm"
import { useBudget } from "./hooks/useBudget"
import { BudgetTracker } from "./components/BudgetTracker"
import { ExpenseModal } from "./components/ExpenseModal"
import { ExpenseList } from "./components/ExpenseList"
import { FilterByCategory } from "./components/FilterByCategory"

function App() {
  const { state } = useBudget()
  const isValidBudget = useMemo(() => state.budget > 0, [state.budget])

  useEffect(() => {
    localStorage.setItem('budget', state.budget.toString())
    localStorage.setItem('expenses', JSON.stringify(state.expenses))
  }, [state])

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-blue-600 py-8 shadow-md">
        <h1 className="uppercase text-center font-black text-4xl text-white">
          Planificador de Gastos
        </h1>
      </header>

      {/* Contenedor Principal */}
      <div className={`mx-auto p-5 md:p-10
       ${isValidBudget ? 'container flex flex-col lg:grid lg:grid-cols-2 gap-10 lg:items-start'
          : 'max-w-3xl'
        }`}
      >

        {/* Lado Izquierdo: BudgetTracker o Formulario */}
        <div className="bg-white shadow-lg rounded-lg p-10 z-10 relative">
          {isValidBudget ? <BudgetTracker /> : <BudgetForm />}
        </div>

        {/* Lado Derecho: Filtros y Lista */}
        {isValidBudget && (
          <main className="flex flex-col gap-5 mt-5 lg:mt-0">
            <FilterByCategory />

            <ExpenseList />

            <ExpenseModal />
          </main>
        )}
      </div>
    </div>
  )
}

export default App
