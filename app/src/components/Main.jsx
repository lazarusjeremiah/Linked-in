import React from "react";

const Main = () => {
    return (
        <>
        <div className="intro">
            <h2 className="question">Do you know Faith?</h2>
            <div className="r-c">
                <p className="request">Request to connect with members you know and trust</p>
            </div>
              <img className="profile-picture" src="/images/faith-timothy.jpg" alt="Faith Timothy" />
               <h2 className="f-n">Faith Timothy</h2>
            <div className="r-c">
                <p className="role">Web3 crypto marketing strategist and advisor community....</p>
            </div>
            <div className="friend">
                <img className="connect-icon" src="/images/connect.jpg" alt="connect"/>
                <p className="mutual">19 mutual connection</p>
            </div>
            <button className="connect1">Connect</button>
      </div>

      <div className="find-friends">
        <p className="find">More people you may know</p>
      </div>
      </>
    );
};

export default Main;