


const Message = (props) => {

    return (
        <div className="message">
            <span className="message__onwer">{props.autor}</span>

            <span className="message__content">{props.content}</span>
        </div>
    )
}

export default Message
