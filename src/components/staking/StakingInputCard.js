import InputItem from './InputItem'

const StakingInputCard = ({
    stakeTokens,
    unstakeTokens,
    issueTokens,
    isRewardAdmin,
}) => {
    return (
        <div>
            <InputItem 
                stakeTokens={stakeTokens}
                unstakeTokens={unstakeTokens}
                issueTokens={issueTokens}
                isRewardAdmin={isRewardAdmin}
            />
        </div>
    )
}

export default StakingInputCard
