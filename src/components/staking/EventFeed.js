const shortenAddress = (address) => {
    if (!address) return 'N/A'
    return `${address.slice(0, 6)}...${address.slice(-4)}`
}

const eventLabels = {
    TokensDeposited: 'Deposit',
    TokensUnstaked: 'Withdraw',
    RewardIssued: 'Reward',
}

export default function EventFeed({ events }) {
    return (
        <div className="mt-8 rounded-lg bg-white shadow-2xl">
            <div className="border-b border-gray-200 px-6 py-5">
                <h3 className="text-lg font-medium text-gray-900">Activity Feed</h3>
                <p className="mt-1 text-sm text-gray-500">
                    Historial on-chain leyendo eventos reales emitidos por el contrato.
                </p>
            </div>

            <div className="px-6 py-5">
                {events.length === 0 ? (
                    <p className="text-sm text-gray-500">
                        Todavia no hay eventos para mostrar. Haz un deposit, airdrop o withdraw para poblar el historial.
                    </p>
                ) : (
                    <div className="space-y-4">
                        {events.map((eventItem) => (
                            <div
                                key={`${eventItem.event}-${eventItem.transactionHash}-${eventItem.logIndex}`}
                                className="rounded-2xl border border-gray-200 p-4"
                            >
                                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
                                            {eventLabels[eventItem.event] || eventItem.event}
                                        </p>
                                        <p className="mt-2 text-base font-semibold text-gray-900">
                                            {eventItem.summary}
                                        </p>
                                        <p className="mt-2 text-sm text-gray-500">
                                            Tx: {shortenAddress(eventItem.transactionHash)}
                                        </p>
                                    </div>
                                    <div className="text-sm text-gray-500 sm:text-right">
                                        <p>Block #{eventItem.blockNumber}</p>
                                        <p className="mt-1">{eventItem.timestampLabel}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
