function Message() {
    const name = "Mosh";
    if (name)
        return <h1> {name}</h1>;
    return <h1> Hello </h1>
}

export default Message;