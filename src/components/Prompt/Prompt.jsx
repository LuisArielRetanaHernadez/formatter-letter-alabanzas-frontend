import { TextField } from '@mui/material'
import './Prompt.css'


const Prompt = () => {

    return (
        <form className="form_ia">

            <div className="form_ia__parametres">
                <div className="form_ia__parametre-field">
                    <label htmlFor="parametro">
                        Tamaño Pantalla: <input type="text" name="parametro" id="parametro" /> pulgadas
                    </label>
                </div>

                <div className="form_ia__parametre-field">
                    <label htmlFor="">Posicionamiento de Letas</label>
                    <select>
                        <optgroup label="Posicionamiento de Letras">
                            <option value="completo">Toda la pantalla</option>
                            <option value="centro">Centro</option>
                            <option value="izquierda">Izquierda</option>
                            <option value="derecha">Derecha</option>
                        </optgroup>
                    </select>
                </div>

                <div className="form_ia__parametre-field">
                    <label htmlFor="parametro">
                        Tamaño Letra: <input type="text" name="parametro" id="parametro" />
                    </label>


                </div>                
            </div>

            <div className="form_ia__formatter-letter">
                <div className="form_ia__field-formatter">
                    <TextField 
                        sx={{width: '100%', p: 0}}
                        multiline
                        maxRows={4}
                    />
                </div>
                <div className="form_ia__formatter-letter">
                    <button className="form_ia__button-submit" type="submit">Enviar</button>
                </div>
            </div>
        </form>
    )
}

export default Prompt
