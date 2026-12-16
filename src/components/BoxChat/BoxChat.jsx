import Message from "../Message/Message"

import './BoxChat.css'

const BoxChat = (props) => {

    return (
        <div className="box-chat box-chat--modern-scroll">
            <Message autor={'ia'} content={'hola'}/>
            <Message autor={'me'} content={'holaa IA'}/>
            <Message autor={'ia'} content={'hola'}/>
            <Message autor={'me'} content={'hola'}/>
            <Message autor={'ia'} content={'hola'}/>
            <Message autor={'me'} content={'hola'}/>
            <Message autor={'ia'} content={'hola'}/>
                        <Message autor={'me'} content={'hola'}/>
            <Message autor={'ia'} content={'hola'}/>

        </div>
    )
}

export default BoxChat