export default function BalanceStats({
    tetherBalance,
    uridiumBalance,
    stakingBalance,
    totalStaked,
    totalRewardsIssued,
    rewardManager,
    protocolPaused,
    isRewardAdmin,
}) {
    const statCards = [
        { label: 'USDT Wallet', value: tetherBalance },
        { label: 'URI Rewards', value: uridiumBalance },
        { label: 'Your Stake', value: stakingBalance },
        { label: 'Protocol TVL', value: totalStaked },
        { label: 'Rewards Issued', value: totalRewardsIssued },
        { label: 'Protocol Status', value: protocolPaused ? 'Paused' : 'Active' },
    ]

    return (
        <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Uridium - DeFi Staking Protocol</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Dashboard on-chain leyendo balances, TVL, recompensas emitidas y permisos del protocolo.
                    </p>
                </div>
                <div className="rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                    <p><span className="font-semibold text-gray-900">Reward Manager:</span> {rewardManager || 'N/A'}</p>
                    <p className="mt-1"><span className="font-semibold text-gray-900">Your Role:</span> {isRewardAdmin ? 'Reward admin' : 'Staker'}</p>
                </div>
            </div>

            <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {statCards.map((card) => (
                    <div key={card.label} className="px-4 py-5 bg-white shadow rounded-lg overflow-hidden sm:p-6">
                        <dt className="text-sm font-medium text-gray-500 truncate">{card.label}</dt>
                        <dd className="mt-1 text-3xl font-semibold text-gray-900">{card.value}</dd>
                    </div>
                ))}
            </dl>
        </div>
    )
}
