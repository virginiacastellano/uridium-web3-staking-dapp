import BalanceStats from "./BalanceStats"
import StakingInputCard from './StakingInputCard'

const StakingController = ({
    tetherBalance,
    uridiumBalance,
    stakingBalance,
    totalStaked,
    totalRewardsIssued,
    rewardManager,
    protocolPaused,
    loading_success,
    stakeTokens,
    unstakeTokens,
    issueTokens,
    isRewardAdmin,
}) => {
    return (
        <div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <div className="bg-white overflow-hidden my-8 shadow-2xl rounded-lg divide-y divide-gray-200">
                        {loading_success ? 
                        <>
                            <div className="px-4 py-5 sm:px-6">
                                <BalanceStats 
                                    tetherBalance={window.web3.utils.fromWei(tetherBalance, 'Ether')}
                                    uridiumBalance={window.web3.utils.fromWei(uridiumBalance, 'Ether')}
                                    stakingBalance={window.web3.utils.fromWei(stakingBalance, 'Ether')}
                                    totalStaked={window.web3.utils.fromWei(totalStaked, 'Ether')}
                                    totalRewardsIssued={window.web3.utils.fromWei(totalRewardsIssued, 'Ether')}
                                    rewardManager={rewardManager}
                                    protocolPaused={protocolPaused}
                                    isRewardAdmin={isRewardAdmin}
                                />
                            </div>
                            <div className="px-4 py-5 sm:p-6">
                                <StakingInputCard 
                                    stakeTokens={stakeTokens}
                                    unstakeTokens={unstakeTokens}
                                    issueTokens={issueTokens}
                                    isRewardAdmin={isRewardAdmin}
                                />
                            </div>
                        </>:
                        <div className="animate-pulse p-2">
                            <div className="rounded w-full h-52 bg-gray-200"></div>
                            <div className="flex flex-col mt-5">
                                <div className="w-full h-5 bg-gray-200 rounded"></div>
                                <div className="mt-2 w-10/12 h-3 bg-gray-200 rounded"></div>
                                <div className="mt-2 w-8/12 h-3 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StakingController
