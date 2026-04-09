import { Link } from "react-router-dom"
import Layout from "../../hocs/Layout"

const Home = () => {
    return(
        <Layout>
            <section className="bg-white">
                <div className="mx-auto max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid lg:grid-cols-2 lg:px-8 lg:py-24">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">Uridium Finance</p>
                        <h1 className="mt-6 max-w-3xl text-5xl font-black tracking-tight text-gray-900">
                            Aprende DeFi de verdad con staking, recompensas y contratos en Ganache.
                        </h1>
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                            Esta app conecta React, MetaMask, Web3, Truffle y Solidity en un flujo completo:
                            depositas mUSDT, haces staking en el banco y recibes URI como recompensa.
                        </p>
                        <div className="mt-8 flex flex-wrap gap-4">
                            <Link
                                to="/staking"
                                className="inline-flex items-center justify-center rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-700"
                            >
                                Ir al Staking
                            </Link>
                            <Link
                                to="/documents"
                                className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:border-gray-900 hover:text-gray-900"
                            >
                                Ver Documentacion
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-3xl bg-gray-900 p-8 text-white shadow-2xl">
                        <p className="text-sm uppercase tracking-widest text-gray-400">Flujo del Protocolo</p>
                        <div className="mt-8 space-y-6">
                            <div>
                                <p className="text-xs uppercase tracking-widest text-blue-300">01</p>
                                <h2 className="mt-2 text-xl font-semibold">Approve</h2>
                                <p className="mt-2 text-sm text-gray-300">
                                    MetaMask firma el permiso para que el contrato pueda mover tu mUSDT.
                                </p>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-blue-300">02</p>
                                <h2 className="mt-2 text-xl font-semibold">Deposit</h2>
                                <p className="mt-2 text-sm text-gray-300">
                                    El banco recibe tus tokens y registra tu balance de staking on-chain.
                                </p>
                            </div>
                            <div>
                                <p className="text-xs uppercase tracking-widest text-blue-300">03</p>
                                <h2 className="mt-2 text-xl font-semibold">Reward</h2>
                                <p className="mt-2 text-sm text-gray-300">
                                    El owner emite URI y el frontend refleja el nuevo balance cuando recarga datos.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </Layout>
    )
}

export default Home
