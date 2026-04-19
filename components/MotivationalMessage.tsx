interface Props {
  message: string
}

export default function MotivationalMessage({ message }: Props) {
  return (
    <p className="text-center text-white/70 text-sm px-6 pb-4 italic">
      "{message}"
    </p>
  )
}
