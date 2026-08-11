import React from "react";

function Universe() {
  return (
    <>
      <div className="container">
        <div className="row text-center">
          <div className="col ">
            <h4 className="mb-5 pb-5 mt-5">
              Want to know more about our technology stack? Check out the{" "}
              <a style={{ color: "#387ED1" }}>Zerodha.tech</a> blog.
            </h4>
            <h3>The Zerodha Universe</h3>
            <p className="mt-3 mb-5">
              {" "}
              Extend your trading and investment experience even further with
              our partner platforms
            </p>

            <div className="row text-center m-5">
              <div className="col">
                <img
                  style={{ margin: "auto" }}
                  src="images/smallcaseLogo.png"
                />
                <p className="p-3 text-center text-small text-muted">
                  Our asset management venture that is creating simple and
                  transparent index funds to help you save for your goals.
                </p>
              </div>
              <div className="col">
                <img
                  style={{ margin: "auto", width:"40%" }}
                  src="images/streakLogo.png"
                />
                <p className="p-3 text-center text-small text-muted">
                  Options trading platform that lets you create strategies,
                  analyze positions, and examine data points like open interest,
                  FII/DII, and more.
                </p>
              </div>
              <div className="col">
                <img
                  style={{ margin: "auto",width:"50%"  }}
                  src="images/sensibullLogo.svg"
                />
                <p className="p-3 text-center text-small text-muted">
                  Investment research platform that offers detailed insights on
                  stocks, sectors, supply chains, and more.
                </p>
              </div>
            </div>
            <div className="row text-center m-5">
              <div className="col">
                <img
                  style={{ margin: "auto",width:"40%"  }}
                  src="images/zerodhafundhouse.png"
                />
                <p className="p-3 text-center text-small text-muted">
                  Systematic trading platform that allows you to create and
                  backtest strategies without coding
                </p>
              </div>
              <div className="col">
                <img
                  style={{ margin: "auto",width:"40%"  }}
                  src="images/goldenpiLogo.png"
                />
                <p className="p-3 text-center text-small text-muted">
                  Thematic investing platform that helps you invest in
                  diversified baskets of stocks on ETFs.
                </p>
              </div>
              <div className="col">
                <img
                  style={{ margin: "auto" , width:"40%" }}
                  src="images/dittoLogo.png"
                />
                <p className="p-3 text-center text-small text-muted">
                  Personalized advice on life and health insurance. No spam and
                  no mis-selling.
                </p>
              </div>
            </div>
            <div className="mb-5 p-5">
                <button className='p-3 fs-5'style={{backgroundColor:"blue",width:"20%", margin:"0 auto", color:"white",borderRadius:"5px"}} >Sign up for free</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Universe;
