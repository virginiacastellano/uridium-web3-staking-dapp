const Tether = artifacts.require('Tether')
const URI = artifacts.require('URI')
const DecentralBank = artifacts.require('DecentralBank')

require('chai')
.use(require('chai-as-promised'))
.should()

contract('DecentralBank', ([owner, customer, rewardManager, outsider]) => {
    let tether, uri, decentralBank

    function tokens(number) {
        return web3.utils.toWei(number, 'ether')
    }

    before(async () => {
        tether = await Tether.new()
        uri = await URI.new()
        decentralBank = await DecentralBank.new(uri.address, tether.address)

        await uri.transfer(decentralBank.address, tokens('1000000'))
        await tether.transfer(customer, tokens('100'), {from: owner})
    })

    describe('Mock Tether Deployment', async () => {
        it('matches name successfully', async () => {
            const name = await tether.name()
            assert.equal(name, 'Mock Tether Token')
        })
    })

    describe('Reward Token Deployment', async () => {
        it('matches name successfully', async () => {
            const name = await uri.name()
            assert.equal(name, 'Uridium')
        })
    })

    describe('Decentral Bank Deployment', async () => {
        it('matches name successfully', async () => {
            const name = await decentralBank.name()
            assert.equal(name, 'Uridium Finance')
        })

        it('contract starts with owner as reward manager', async () => {
            const currentRewardManager = await decentralBank.rewardManager()
            assert.equal(currentRewardManager, owner)
        })

        it('contract has reward tokens', async () => {
            let balance = await uri.balanceOf(decentralBank.address)
            assert.equal(balance.toString(), tokens('1000000'))
        })
    })

    describe('Role Management', async () => {
        it('owner can assign reward manager', async () => {
            await decentralBank.setRewardManager(rewardManager, { from: owner })
            const currentRewardManager = await decentralBank.rewardManager()
            assert.equal(currentRewardManager, rewardManager)
        })

        it('non-owner cannot assign reward manager', async () => {
            await decentralBank.setRewardManager(outsider, { from: customer }).should.be.rejected
        })
    })

    describe('Yield Farming', async () => {
        it('rewards tokens for staking', async () => {
            let result

            result = await tether.balanceOf(customer)
            assert.equal(result.toString(), tokens('100'), 'customer mock wallet balance before staking')

            await tether.approve(decentralBank.address, tokens('100'), {from: customer})
            await decentralBank.depositTokens(tokens('100'), {from: customer})

            result = await tether.balanceOf(customer)
            assert.equal(result.toString(), tokens('0'), 'customer mock wallet balance after staking 100 tokens')

            result = await tether.balanceOf(decentralBank.address)
            assert.equal(result.toString(), tokens('100'), 'decentral bank mock wallet balance after staking from customer')

            result = await decentralBank.isStaking(customer)
            assert.equal(result.toString(), 'true', 'customer is staking status after staking')

            result = await decentralBank.totalStaked()
            assert.equal(result.toString(), tokens('100'), 'protocol tvl should track total staked')

            await decentralBank.issueTokens({from: rewardManager})

            result = await uri.balanceOf(customer)
            assert.equal(result.toString(), tokens('11.111111111111111111'), 'customer receives rewards based on stake')

            await decentralBank.issueTokens({from: outsider}).should.be.rejected

            await decentralBank.unstakeTokens({from: customer})

            result = await tether.balanceOf(customer)
            assert.equal(result.toString(), tokens('100'), 'customer mock wallet balance after unstaking')

            result = await tether.balanceOf(decentralBank.address)
            assert.equal(result.toString(), tokens('0'), 'decentral bank mock wallet balance after unstaking from customer')

            result = await decentralBank.isStaking(customer)
            assert.equal(result.toString(), 'false', 'customer is no longer staking after unstaking')
        })

        it('rejects zero-value staking', async () => {
            await decentralBank.depositTokens(tokens('0'), {from: customer}).should.be.rejected
        })

        it('rejects unstake when there is no active stake', async () => {
            await decentralBank.unstakeTokens({from: customer}).should.be.rejected
        })
    })

    describe('Emergency Pause', async () => {
        it('non-owner cannot pause', async () => {
            await decentralBank.pause({from: customer}).should.be.rejected
        })

        it('blocks deposits and rewards while paused, but users can still withdraw', async () => {
            await tether.approve(decentralBank.address, tokens('10'), {from: customer})
            await decentralBank.depositTokens(tokens('10'), {from: customer})

            await decentralBank.pause({from: owner})
            assert.equal(await decentralBank.paused(), true)

            await tether.approve(decentralBank.address, tokens('10'), {from: customer})
            await decentralBank.depositTokens(tokens('10'), {from: customer}).should.be.rejected
            await decentralBank.issueTokens({from: owner}).should.be.rejected

            await decentralBank.unstakeTokens({from: customer})
            const result = await tether.balanceOf(customer)
            assert.equal(result.toString(), tokens('100'), 'user recovers the full stake while paused')

            await decentralBank.unpause({from: owner})
            assert.equal(await decentralBank.paused(), false)
        })
    })

    describe('Accounting', async () => {
        it('TVL goes back to zero after everyone withdraws', async () => {
            const tvl = await decentralBank.totalStaked()
            assert.equal(tvl.toString(), '0')
        })

        it('rejects deposits without enough allowance', async () => {
            await tether.approve(decentralBank.address, 0, {from: customer})
            await decentralBank.depositTokens(tokens('1'), {from: customer}).should.be.rejected
        })
    })
})
