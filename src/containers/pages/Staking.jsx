import { useEffect, useState } from "react"
import { connect } from "react-redux"
import EventFeed from "../../components/staking/EventFeed"
import StakingController from "../../components/staking/StakingController"
import Layout from "../../hocs/Layout"
import { loadBlockchainData } from "../../redux/actions/wallet"

const Staking = ({
    account,
    tether,
    tether_balance,
    uridium_balance,
    decentralBank,
    stakingBalance,
    total_staked,
    total_rewards_issued,
    reward_manager,
    protocol_paused,
    loading_success,
    loadBlockchainData
}) => {
    const [ownerAddress, setOwnerAddress] = useState('')
    const [rewardManagerAddress, setRewardManagerAddress] = useState('')
    const [events, setEvents] = useState([])

    useEffect(() => {
        const loadRoles = async () => {
            if (!decentralBank) return
            const owner = await decentralBank.methods.owner().call()
            const rewardManager = await decentralBank.methods.rewardManager().call()
            setOwnerAddress(owner)
            setRewardManagerAddress(rewardManager)
        }

        loadRoles()
    }, [decentralBank])

    useEffect(() => {
        const loadEvents = async () => {
            if (!decentralBank || !window.web3) return

            const [deposits, withdrawals, rewards] = await Promise.all([
                decentralBank.getPastEvents('TokensDeposited', { fromBlock: 0, toBlock: 'latest' }),
                decentralBank.getPastEvents('TokensUnstaked', { fromBlock: 0, toBlock: 'latest' }),
                decentralBank.getPastEvents('RewardIssued', { fromBlock: 0, toBlock: 'latest' }),
            ])

            const mergedEvents = [...deposits, ...withdrawals, ...rewards]
            const uniqueBlocks = [...new Set(mergedEvents.map((eventItem) => eventItem.blockNumber))]
            const blockEntries = await Promise.all(
                uniqueBlocks.map(async (blockNumber) => {
                    const block = await window.web3.eth.getBlock(blockNumber)
                    return [blockNumber, block]
                })
            )
            const blockMap = Object.fromEntries(blockEntries)

            const normalizedEvents = mergedEvents
                .map((eventItem) => {
                    const block = blockMap[eventItem.blockNumber]
                    const amountRaw =
                        eventItem.returnValues.amount ||
                        eventItem.returnValues.totalStakedByUser ||
                        '0'
                    const amount = window.web3.utils.fromWei(amountRaw.toString(), 'Ether')
                    const actor =
                        eventItem.returnValues.staker ||
                        eventItem.returnValues.recipient ||
                        eventItem.returnValues.account ||
                        eventItem.returnValues.newRewardManager ||
                        ''

                    let summary = `${eventItem.event} - ${amount}`
                    if (eventItem.event === 'TokensDeposited') {
                        summary = `${actor} deposited ${amount} mUSDT`
                    } else if (eventItem.event === 'TokensUnstaked') {
                        summary = `${actor} withdrew ${amount} mUSDT`
                    } else if (eventItem.event === 'RewardIssued') {
                        summary = `${actor} received ${amount} URI`
                    }

                    return {
                        ...eventItem,
                        summary,
                        timestampLabel: block
                            ? new Date(Number(block.timestamp) * 1000).toLocaleString()
                            : 'Unknown time',
                    }
                })
                .sort((a, b) => {
                    if (b.blockNumber !== a.blockNumber) return b.blockNumber - a.blockNumber
                    return b.logIndex - a.logIndex
                })

            setEvents(normalizedEvents)
        }

        loadEvents()
    }, [decentralBank, tether_balance, uridium_balance, stakingBalance, total_staked, total_rewards_issued])

    const stakeTokens = (amount) => {
        if(!amount || !tether || !decentralBank || !account) {
            return
        }

        const amountInWei = window.web3.utils.toWei(amount, 'Ether')

        tether.methods.approve(decentralBank._address, amountInWei).send({from: account }).on('transactionHash', () => {
            decentralBank.methods.depositTokens(amountInWei).send({from: account}).on('transactionHash', () => {
                loadBlockchainData()
            })
        })
    }

    const unstakeTokens = () => {
        if(!decentralBank || !account) {
            return
        }

        decentralBank.methods.unstakeTokens().send({from: account}).on('transactionHash', () => {
            loadBlockchainData()
        })
    }

    const issueTokens = () => {
        if(!decentralBank || !account) {
            return
        }

        decentralBank.methods.issueTokens().send({from: account}).on('transactionHash', () => {
            loadBlockchainData()
        })
    }

    const isRewardAdmin = Boolean(
        account &&
        (
            (ownerAddress && account.toLowerCase() === ownerAddress.toLowerCase()) ||
            (rewardManagerAddress && account.toLowerCase() === rewardManagerAddress.toLowerCase())
        )
    )

    return(
        <Layout>
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="mb-10 max-w-3xl">
                    <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Staking Lab</p>
                    <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">Deposita mUSDT y gana URI</h1>
                    <p className="mt-4 text-gray-600">
                        Esta pantalla ejecuta el flujo real del protocolo: approve, deposit, reward y unstake
                        contra tu red local de Ganache.
                    </p>
                    <div className="mt-4 rounded-2xl border border-gray-200 bg-white p-4 text-sm text-gray-600 shadow-sm">
                        <p><span className="font-semibold text-gray-900">Owner:</span> {ownerAddress || 'cargando...'}</p>
                        <p className="mt-2"><span className="font-semibold text-gray-900">Reward Manager:</span> {rewardManagerAddress || 'cargando...'}</p>
                        <p className="mt-2">
                            `Airdrop` llama a `issueTokens()`. En esta version lo puede ejecutar el owner o el reward manager.
                        </p>
                    </div>
                </div>
                <StakingController
                    loading_success={loading_success}
                    tetherBalance={tether_balance}
                    uridiumBalance={uridium_balance}
                    stakingBalance={stakingBalance}
                    totalStaked={total_staked}
                    totalRewardsIssued={total_rewards_issued}
                    rewardManager={reward_manager}
                    protocolPaused={protocol_paused}
                    stakeTokens={stakeTokens}
                    unstakeTokens={unstakeTokens}
                    issueTokens={issueTokens}
                    isRewardAdmin={isRewardAdmin}
                />
                <EventFeed events={events} />
            </section>
        </Layout>
    )
}

const mapStateToProps = state => ({
    account: state.wallet.account,
    tether: state.wallet.tether,
    tether_balance: state.wallet.tether_balance,
    uridium_balance: state.wallet.uridium_balance,
    decentralBank: state.wallet.decentralBank,
    stakingBalance: state.wallet.stakingBalance,
    total_staked: state.wallet.total_staked,
    total_rewards_issued: state.wallet.total_rewards_issued,
    reward_manager: state.wallet.reward_manager,
    protocol_paused: state.wallet.protocol_paused,
    loading_success: state.wallet.loading_success,
  })
  
  export default connect(mapStateToProps, { loadBlockchainData }) (Staking)
