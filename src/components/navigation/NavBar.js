import { Fragment, useEffect } from 'react'
import { Popover, Transition } from '@headlessui/react'
import { MenuIcon, XIcon } from '@heroicons/react/outline'
import { Link, NavLink } from 'react-router-dom'
import { connect } from 'react-redux'
import { setLoadWeb3, loadBlockchainData } from '../../redux/actions/wallet'

const navigation = [
  { name: 'Markets', href: '/markets' },
  { name: 'Governance', href: '/governance' },
  { name: 'Staking', href: '/staking' },
  { name: 'Docs', href: '/documents' },
]

const linkClasses = ({ isActive }) =>
  `text-base font-medium transition-colors ${
    isActive ? 'text-gray-900' : 'text-gray-500 hover:text-gray-900'
  }`

const shortenAddress = (account) => {
  if (!account) return 'Not connected'
  return `${account.slice(0, 6)}...${account.slice(-4)}`
}

function NavBar({ account, setLoadWeb3, loadBlockchainData }) {
  useEffect(() => {
    const initialize = async () => {
      await setLoadWeb3()
      await loadBlockchainData()
    }

    initialize()

    if (window.ethereum) {
      const handleAccountsChanged = async () => {
        await setLoadWeb3()
        await loadBlockchainData()
      }

      const handleChainChanged = () => {
        window.location.reload()
      }

      window.ethereum.on('accountsChanged', handleAccountsChanged)
      window.ethereum.on('chainChanged', handleChainChanged)

      return () => {
        if (window.ethereum.removeListener) {
          window.ethereum.removeListener('accountsChanged', handleAccountsChanged)
          window.ethereum.removeListener('chainChanged', handleChainChanged)
        }
      }
    }
  }, [setLoadWeb3, loadBlockchainData])

  return (
    <Popover className="relative border-b border-gray-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-5 md:gap-10">
          <div className="flex flex-1">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-900 text-sm font-semibold text-white">
                U
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-gray-500">Uridium</p>
                <p className="text-base font-semibold text-gray-900">DeFi Staking Protocol</p>
              </div>
            </Link>
          </div>

          <div className="-my-2 -mr-2 md:hidden">
            <Popover.Button className="inline-flex items-center justify-center rounded-md bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-900">
              <span className="sr-only">Open menu</span>
              <MenuIcon className="h-6 w-6" aria-hidden="true" />
            </Popover.Button>
          </div>

          <div className="hidden md:flex md:flex-1 md:items-center md:justify-end md:gap-10">
            <Popover.Group as="nav" className="flex items-center space-x-10">
              {navigation.map((item) => (
                <NavLink key={item.name} to={item.href} className={linkClasses}>
                  {item.name}
                </NavLink>
              ))}
            </Popover.Group>

            <div className="rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700">
              Wallet: {shortenAddress(account)}
            </div>
          </div>
        </div>
      </div>

      <Transition
        as={Fragment}
        enter="duration-200 ease-out"
        enterFrom="opacity-0 scale-95"
        enterTo="opacity-100 scale-100"
        leave="duration-100 ease-in"
        leaveFrom="opacity-100 scale-100"
        leaveTo="opacity-0 scale-95"
      >
        <Popover.Panel
          focus
          className="absolute inset-x-0 top-0 z-30 origin-top-right p-2 transition transform md:hidden"
        >
          <div className="divide-y-2 divide-gray-100 rounded-lg bg-white shadow-lg ring-1 ring-black ring-opacity-5">
            <div className="px-5 pt-5 pb-6 sm:pb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-900 text-sm font-semibold text-white">
                    U
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Uridium</p>
                    <p className="text-xs text-gray-500">DeFi Staking Protocol</p>
                  </div>
                </div>
                <div className="-mr-2">
                  <Popover.Button className="inline-flex items-center justify-center rounded-md bg-gray-100 p-2 text-gray-600 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-gray-900">
                    <span className="sr-only">Close menu</span>
                    <XIcon className="h-6 w-6" aria-hidden="true" />
                  </Popover.Button>
                </div>
              </div>

              <div className="mt-6 sm:mt-8">
                <nav>
                  <div className="grid gap-4">
                    {navigation.map((item) => (
                      <NavLink
                        key={item.name}
                        to={item.href}
                        className={({ isActive }) =>
                          `rounded-lg px-3 py-3 text-base font-medium ${
                            isActive ? 'bg-gray-900 text-white' : 'text-gray-700 hover:bg-gray-50'
                          }`
                        }
                      >
                        {item.name}
                      </NavLink>
                    ))}
                  </div>

                  <div className="mt-8 rounded-xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700">
                    Wallet: {shortenAddress(account)}
                  </div>
                </nav>
              </div>
            </div>

            <div className="px-5 py-6 text-sm text-gray-500">
              Stake mock USDT on Ganache and earn URI rewards from your local bank contract.
            </div>
          </div>
        </Popover.Panel>
      </Transition>
    </Popover>
  )
}

const mapStateToProps = state => ({
  account: state.wallet.account,
})

export default connect(mapStateToProps, {
  setLoadWeb3,
  loadBlockchainData,
})(NavBar)
