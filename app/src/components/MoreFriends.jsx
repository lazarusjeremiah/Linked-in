const MoreFriends = (props) => {
    return (
        <>
            <section className="section">
                <div className="pp-container">
                <img className="profile-picture" src={props.img} />
                </div>
                <h2 className="name">{props.name}</h2>
                <p className="occupation">{props.service}</p>

                <div className="friends">
                <img className="connect-icon" src="/images/connect.jpg" />
                <p className="mutual">{props.friends} mutual connection</p>
                </div>

                <button className="connect2">Connect</button>
            </section>
        </>
    )
}

export default MoreFriends;