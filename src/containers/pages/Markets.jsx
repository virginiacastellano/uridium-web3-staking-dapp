import Layout from "../../hocs/Layout"

const Markets = () => {
    return(
        <Layout>
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900">Markets</h1>
                <p className="mt-4 max-w-2xl text-gray-600">
                    Esta seccion queda lista para mostrar pares, rendimientos y metricas del protocolo.
                    En este curso la usamos como espacio de expansion para futuros features DeFi.
                </p>
            </section>
        </Layout>
    )
}

export default Markets
