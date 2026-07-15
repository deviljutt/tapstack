export type VendorGame = {
  id: string
  name: string
  emoji: string
  iconBg: string
  active: boolean
  mode: 'auto' | 'manual'
  balance: string
  loadColor: string
}

/** Demo game lists keyed by vendor id */
export const vendorGamesById: Record<string, VendorGame[]> = {
  '3': [
    {
      id: 'gd-1',
      name: 'Golden Dragon',
      emoji: '🐲',
      iconBg: 'bg-[#ffe8d0]',
      active: true,
      mode: 'auto',
      balance: '$0.00',
      loadColor: 'bg-[#e8f0ff] text-[#3b82f6] border-[#c7dbff]',
    },
    {
      id: 'gd-2',
      name: 'River Sweeps',
      emoji: '🌊',
      iconBg: 'bg-[#dbeafe]',
      active: true,
      mode: 'manual',
      balance: '$0.00',
      loadColor: 'bg-[#ede9fe] text-[#7c5cbf] border-[#ddd6fe]',
    },
    {
      id: 'gd-3',
      name: 'Fire Kirin',
      emoji: '🔥',
      iconBg: 'bg-[#fee2e2]',
      active: false,
      mode: 'auto',
      balance: '$12.50',
      loadColor: 'bg-[#e8f0ff] text-[#3b82f6] border-[#c7dbff]',
    },
    {
      id: 'gd-4',
      name: 'Panda Master',
      emoji: '🐼',
      iconBg: 'bg-[#dcfce7]',
      active: true,
      mode: 'auto',
      balance: '$5.00',
      loadColor: 'bg-[#dcfce7] text-[#16a34a] border-[#bbf7d0]',
    },
    {
      id: 'gd-5',
      name: 'Ultra Monster',
      emoji: '👾',
      iconBg: 'bg-[#f3e8ff]',
      active: false,
      mode: 'manual',
      balance: '$0.00',
      loadColor: 'bg-[#ede9fe] text-[#7c5cbf] border-[#ddd6fe]',
    },
  ],
}

const defaultGames: VendorGame[] = [
  {
    id: 'g-1',
    name: 'Classic Slots',
    emoji: '🎰',
    iconBg: 'bg-[#ffe8d0]',
    active: true,
    mode: 'auto',
    balance: '$0.00',
    loadColor: 'bg-[#e8f0ff] text-[#3b82f6] border-[#c7dbff]',
  },
  {
    id: 'g-2',
    name: 'Fish Hunter',
    emoji: '🐟',
    iconBg: 'bg-[#dbeafe]',
    active: true,
    mode: 'manual',
    balance: '$8.00',
    loadColor: 'bg-[#ede9fe] text-[#7c5cbf] border-[#ddd6fe]',
  },
  {
    id: 'g-3',
    name: 'Fortune Tree',
    emoji: '🌳',
    iconBg: 'bg-[#dcfce7]',
    active: false,
    mode: 'auto',
    balance: '$0.00',
    loadColor: 'bg-[#e8f0ff] text-[#3b82f6] border-[#c7dbff]',
  },
  {
    id: 'g-4',
    name: 'Mega Spin',
    emoji: '🎡',
    iconBg: 'bg-[#fce7f3]',
    active: true,
    mode: 'auto',
    balance: '$3.25',
    loadColor: 'bg-[#dcfce7] text-[#16a34a] border-[#bbf7d0]',
  },
]

export function getVendorGames(vendorId: string): VendorGame[] {
  return vendorGamesById[vendorId] ?? defaultGames
}
