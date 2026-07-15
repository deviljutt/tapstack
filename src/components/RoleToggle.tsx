type Role = 'players' | 'admin'

type RoleToggleProps = {
  value: Role
  onChange: (role: Role) => void
  variant?: 'player' | 'admin'
}

export function RoleToggle({
  value,
  onChange,
  variant = 'player',
}: RoleToggleProps) {
  const isAdmin = variant === 'admin'

  return (
    <div
      className={`flex p-1 rounded-2xl ${
        isAdmin ? 'bg-[#f0f1f3]' : 'bg-[#f0f1f3]'
      }`}
    >
      <button
        type="button"
        onClick={() => onChange('players')}
        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
          value === 'players'
            ? 'bg-white text-gray-900 shadow-sm'
            : 'bg-transparent text-gray-400'
        }`}
      >
        Players
      </button>
      <button
        type="button"
        onClick={() => onChange('admin')}
        className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all ${
          value === 'admin'
            ? isAdmin
              ? 'bg-[#fce8eb] text-[#d6455d] shadow-sm'
              : 'bg-white text-gray-900 shadow-sm'
            : 'bg-transparent text-gray-400'
        }`}
      >
        Admin
      </button>
    </div>
  )
}

export type { Role }
