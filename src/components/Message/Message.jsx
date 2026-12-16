
import './Message.css'

const Message = (props) => {

    return (
        <div className={`message ${props.autor === 'me' ? 'message--me' : ''}`}>
            <span className="message__onwer">{props.autor}</span>

            <p className="message__content">{props.content}</p>
        </div>
    )
}

export default Message
