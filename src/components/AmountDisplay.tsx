import { formatearCurrencySoles } from "../helpers"

type AmountDisplayProps = {
    label?: string
    amount: number
}

export const AmountDisplay = ({label, amount} : AmountDisplayProps) => {
  return (
    <p className="text-lg text-blue-600 text-center">
        {label && `${label}: `}
        <span className="font-black text-black">{formatearCurrencySoles(amount)}</span>
    </p>
  )
}
