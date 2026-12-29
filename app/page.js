
import Link from 'next/link';

const art = `

      /\`-._
    /_,.._\`:-
,.-'  ,   \`\`-:_,-')
: o ):';       _  {
\`-._ \`'__,.-''\\\`-.)
    \`\\\\  \\,.-'\`\`

`


export default function Home() {
  return (  
    <div className="about-main">
      <section className="container-header">
          <div className="header head-left">
            <b>LOCAL TIME - </b> 
            <p id="local-time">4:27am</p>
          </div>
                    
          <h1>isa's archive</h1>
          
          <div className="header head-right">
            <b>- STATUS</b> 
            <p>dreaming</p>
          </div>
      </section>
      
      <section className="container-main">
        {/* left column */}
        <div className="container-left"> 
          <nav className="nav-main">
            <Link href="/" className="active">home</Link>
            <Link href="/log">log</Link>
            <Link href="/notes-app">notes app</Link>
            <Link href="/other">other</Link>
          </nav>

          <main className="card main-box">
            <div className= "card-header">
                <h2>about me ! {'(๑>◡<๑)'} </h2>
            </div>

            <div className= "card-body">
              <div className="main-left">
                  <p className="section-title">basic info -- </p>
                  <p className="info small-text">
                      archive of the fragments that make up who i am
                    <br /> website inspired by indie web + carrd, ecofuturism, solarpunk :)
                    <br /> enjoy exploring!
                  </p>
                  <p className="info small-text" style={{fontSize: '20px'}}> °‧ 𓆝 𓆟 𓆞 ·｡°‧ 𓆝 𓆟 𓆞 ·｡</p>
                  <p className="info small-text">
                    isabel / east asian / lvl 17
                    <br /> inxp-a, taurus
                    <br /> hopefully future engineering major!
                  </p>
                  <br />
                  <p className="section-title">likes -- </p>
                  <p className= "info small-text">
                    plants, rainy days, clouds, my devlog, hanging out w/ friends, 
                    moon lamps, astrophysics, webcomics, 
                    chilled aloe vera, ravens, cats,
                    cities @ dawn / dusk / night, crystals, memories
                  </p>

                  <p className="section-title">hobbies</p>
                  <p className= "info small-text">
                    gardening, platform / strategy games, internet surfing, 
                    journaling, cello, taekwondo, creative tech
                  </p>
                  </div>

                  <div className="main-right">
                    <p className="smaller-text">
                      listening: met my match
                    <br /> reading: the stranger
                    </p>
                    <br />
                    <p className="section-title">update log</p>
                    <p className="smaller-text">
                        10/9/26 finished abt me v1!
                    </p>
                    <p className="section-title">affirmations ♡</p>
                    <p className="smallest-text">
                      everything works out in my favor
                      <br /> i always get what i want 
                      <br /> i am capable of more than i think
                      <br /> i am becoming what ive always dreamed of
                    </p>
                    <p className="section-title">credits!</p>
                    <p className="smallest-text">
                      layout inspired by keltime.nekoweb.org {'<<'}
                    <br /> art - Toriki, Nightcrowing 
                    </p>
                  </div>
                </div>
                
                <div className = "vertical-tag"> OVER THE WIRE ❯ ❯ ❯ ❯ ❯ ❯ ❯ BANDIT 21 </div>
                <img className="profile" src="/assets/scientist0.png" alt="pfp" />
                <img className="graphic fishies" src="/assets/fishies1.png" alt="3fish" />
                <img className="graphic fishies2" src="/assets/fishies2-transparent.png" alt="2fish" />
              
              </main>
            </div>

            {/* right column */}
            <div className="container-right">
              {/* right top */}
              <section className="right-top"> 
                <div className="card dashboard-box">
                  <div className="dashboard-left">
                    <h2>dashboard</h2>
                      <p className="section-title">recent logs</p>
                        <p className="smaller-text">10/9/26 - placeholder</p>
                        <p className="smaller-text">9/15/26 - longer pla...</p>
                      
                      <p className="section-title">todo list</p>
                        <p className="smaller-text"> - more cute images <br /> - better music player <br /> - better navbar </p>
                      <p className="section-title">current interests</p>
                        <p className="smaller-text">gsgw, otw, pcbs, subliminals, classic lit, sidequesting, golden spiral, cherry shrimp</p>
                  </div>

                  <div className="dashboard-right">
                    <div className="date-widget">
                    <span className="day-number" id="day-number">#</span>
                    <p className="day-name" id="day-name">loading..</p>
                    <p className="day-name" id="month-year">loading...</p>
                    <div className="weather-icons" style={{fontSize: '30px'}}> ☼ ☂ </div>
                    <pre style={{ fontFamily: 'monospace', fontSize: '10px', lineHeight: '12px'}}>{art}</pre>
                                
                  </div>
                </div>              
              </div>
            </section>

            {/* right bottom */}
            <section className="right-bottom">
              <div className="spiral-end">
                <div className="mini-card arrow">
                  <a className="arrow-a" href="https://open.spotify.com/playlist/3L5ntruFio4dKZOepFvTXk" target="_blank">
                    <img src="/assets/arrow-transparent.png" alt="arrow" className="arrow-img" />
                  </a>
                </div>
              
                <div className="mini-card quote-box">
                  <p>everything is a win when the goal is to experience</p>
                </div>
              </div>
              
              <div className="card music-box">
                <h2>now playing ..</h2>
                  <div className="computer-graphic">
                    <image src="/assets/cd.jpg" alt="computer" className="computer" /> {/* TODO wrong name + confusing */}
                  </div>
                  
                  <div className ="song-info">
                    <p id="track-title">song title</p>
                  </div>

                  <div className="music-controls">
                    <button id="prev-button">⏮</button> {/* todo replace these with better icons */}
                    <button id="play-button">⏸</button>
                    <button id="next-button">⏭</button>
                  </div>
                  
                  <audio id="music"></audio>
              </div>

              <div className="chinese-text">
                柳暗花明
              </div>

            </section>
          </div>
        </section>
      </div>
    );
}
