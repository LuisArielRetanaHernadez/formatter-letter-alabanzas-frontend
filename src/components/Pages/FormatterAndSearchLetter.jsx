import BoxChat from "../BoxChat/BoxChat"
import Prompt from "../Prompt/Prompt"

import './FormatterAndSearchLetter.css'


const FormatterAndSearchLetter = () => {

    return (
        <section className="Formatter-search-letter Formatter-search-letter--chat">

            {/* Caja de mensajes entre el Agente IA */}
            <BoxChat />
            {/* prompt y parametros para enviar al Agente IA */}

            <Prompt />
        </section>
    )
}

export default FormatterAndSearchLetter
