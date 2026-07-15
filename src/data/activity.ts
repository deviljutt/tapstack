export type ActivityItem = {
  id: string
  title: string
  date: string
  icon: 'topup' | 'game' | 'star' | 'redeem' | 'withdraw'
  amounts: { value: string; tone: 'green' | 'red' | 'purple' }[]
}

export const recentActivity: ActivityItem[] = [
  {
    id: '1',
    title: 'Top Up — Card ending 4242',
    date: 'Jun 5',
    icon: 'topup',
    amounts: [{ value: '+$100.00', tone: 'green' }],
  },
  {
    id: '2',
    title: 'Ocean Sluggerz — Golden Dragon',
    date: 'Jun 5',
    icon: 'game',
    amounts: [
      { value: '-$25.00', tone: 'red' },
      { value: '+250 pts', tone: 'purple' },
    ],
  },
  {
    id: '3',
    title: 'Spin Wheel reward',
    date: 'Jun 4',
    icon: 'star',
    amounts: [{ value: '+150 pts', tone: 'purple' }],
  },
  {
    id: '4',
    title: 'Points redeemed for cash',
    date: 'Jun 4',
    icon: 'redeem',
    amounts: [
      { value: '+$10.00', tone: 'green' },
      { value: '-1,000 pts', tone: 'red' },
    ],
  },
  {
    id: '5',
    title: 'Victory Valley — Fire Kirin',
    date: 'Jun 3',
    icon: 'game',
    amounts: [
      { value: '-$12.50', tone: 'red' },
      { value: '+125 pts', tone: 'purple' },
    ],
  },
  {
    id: '6',
    title: 'Withdraw — Bank',
    date: 'Jun 1',
    icon: 'withdraw',
    amounts: [{ value: '-$50.00', tone: 'red' }],
  },
]
