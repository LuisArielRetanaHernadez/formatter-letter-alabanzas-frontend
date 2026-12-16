import Menu from "../../components/Menu/Menu"

import './BaseLayout.css'


const BaseLayout = (props) => {

    return (
        <section className="BaseLayout">

            <div className="BaseLayout__header">
                <Menu/>
            </div>

            <main className="BaseLayout__main">
                {props.children}
            </main>

            <div className="BaseLayout__footer">
                Footer
            </div>
            
        </section>
    )
}

export default BaseLayout
