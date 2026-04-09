import Layout from "../../hocs/Layout"

const Governance = () => {
    return(
        <Layout>
            <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900">Governance</h1>
                <p className="mt-4 max-w-2xl text-gray-600">
                    Aqui puedes explicar propuestas, voting power y cambios de parametros del protocolo.
                    Por ahora es una vista educativa para completar la navegacion del dApp.
                </p>
            </section>
        </Layout>
    )
}

export default Governance
