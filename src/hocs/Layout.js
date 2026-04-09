import NavBar from "../components/navigation/NavBar"
import Footer from "../components/navigation/Footer"

import { ToastContainer } from "react-toastify"

const Layout = (props) => {
    return (
        <div className="min-h-screen bg-gray-50 text-gray-900">
            <NavBar/>
            <main className="min-h-screen">
                <ToastContainer autoClose={5000}/>
                {props.children}
            </main>
            <Footer/>
        </div>
    )
}

export default Layout
