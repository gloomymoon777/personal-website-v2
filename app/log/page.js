'use client';

import Nav from '../components/Nav';
import Clock from '../components/Clock'
import {logs} from '../data/logs'

import {useState} from 'react';
import styles from './log.module.css';

const art = 
`
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣾⠄⠀⠀⠀⣠⡶⡆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⣠⢤⠀⢤⠹⡌⠃⠀⠂⠀⠀⠀⠀⠀⠀⣠⠃⠘⣇⠀⠀⠁⠈⠚⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠳⠼⠃⠢⠦⠙⠙⠀⠀⠀⠀⠀⢀⣤⠖⡧⠐⠚⠙⠳⠤⢀⢀⢀⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⢠⣄⣄⡀⠀⠀⠀⠀⠀⠈⠁⠀⠀⠀⠀⢠⣾⠫⠇⠀⠀⠰⠒⠂⠀⠀⠈⠒⣭⣿⡧⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⣼⡅⠐⠐⠻⠶⠶⠖⠋⣉⡿⠃⠀⠀⠀⠀⠹⢿⣇⣆⣀⣠⡀⠔⢾⣿⠋⠈⠙⢝⣾⠿⢹⣟⢶⡂⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠙⢧⡀⠀⠄⢠⣆⣌⢸⡏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⢆⠀⢱⠀⠀⠀⠀⠈⠀⠀⠉⢺⠿⣆⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠙⣇⢀⠀⠉⠳⠷⣿⣦⣤⣴⣶⡄⠀⣀⠀⠀⡀⣠⣄⣀⣀⡙⠛⠃⠀⠀⠀⠀⠀⠀⠀⠀⠉⠘⠓⣀⠤⣤⡀⠀⠀⢀⠀⣀
⠀⠀⠀⡏⠘⣻⣷⠶⠶⣲⣬⣬⣥⣤⠄⣀⣤⠼⠟⠋⠉⠁⠀⠉⠉⠟⠛⠻⢶⣤⡀⠀⠀⠀⡀⢤⣄⠀⠀⠉⠚⠛⠓⠒⠟⠋⠀
⠀⠀⠀⣿⣷⠋⠀⠀⠀⠀⠀⠙⠛⠋⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⠛⠢⡀⠀⠙⠙⠊⠠⠲⣢⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠈⣁⡀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠑⠀⠀⠀⠀⠤⠳⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠑⠛⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
`

const PER_PAGE = 5;

function to12Hour(time) {
    const [hour,minute] = time.split(':')
    const suffix = hour >= 12 ? 'pm' : 'am';
    return `${hour % 12 || 12}:${minute}${suffix}`;
}


export default function Log() {
    const [selected, setSelected] = useState(0);
    const [page, setPage] = useState(0);
    const pageCount = Math.ceil(logs.length / PER_PAGE);
    const log = logs[selected];
    const total = logs.reduce((sum, e) => sum + Number(e.time.replace(':', '.')), 0).toFixed(2);

    return (
        <div className="main-main">
            <section className="container-header">
                <div className="header head-left">
                    <b>LOCAL TIME - </b> 
                    <Clock />
                </div>
                            
                <h1>isa's archive</h1>
                  
                <div className="header head-right">
                    <b>- STATUS</b> 
                    <p>dreaming</p>
                </div>
            </section>
              
              <section className="container-main">

                <div className={styles.reciept}>
                    <h2 className={styles.center}>log reciept</h2>
                    <p className={styles.center}>Store #333 <br /> 4279 seraphim way, aedes elysiae, <br /> principality 000</p>
                    <p className={styles.center}>SELF-CHECKOUT</p>

                    <ul> {logs.map((entry, i) => (
                        <li key={i}>
                            <button className={`${styles.logbutton} ${i === selected ? styles.picked : styles.unpicked}`} onClick={() => setSelected(i)}>
                            <span>{entry.date} - {entry.title || entry.text}</span>
                            <span>${entry.time.replace(':', '.')}</span>
                            </button>
                        </li>
                    ))}
                
                    </ul>

                    <div className={styles.totals}>
                        <div className={styles.row}><span>SUBTOTAL</span><span>${total}</span></div>
                        <div className={styles.row}><span>TAX</span><span>$0.00</span></div>
                        <div className={`${styles.row} ${styles.grand}`}><span>TOTAL</span><span>${total}</span></div>
                        <div className={styles.row}>
                            <p>Status APPROVED</p>
                            <p>{logs[0].date}</p>
                        </div>
                    </div>

                    <div className={styles.barcode} />
                    <p className={styles.center} >123456789 <br /> items sold: [{logs.length}]</p>

                    
                    <p className={styles.center}>Thank you! <br /> Please Come Again</p>
                    
                    
                </div>

                <div className={styles.rightcol}>
                    <Nav />
                    <article className={styles.previewlog}>
                        <div className={styles.previewbar}>
                            <div className={styles.date}>
                                <h1>{log.date.slice(0,5).replace('/','.')}</h1>
                                <p className="small-text">{to12Hour(log.time)}</p>
                            </div>
                            <div><h2>{log.title || 'item preview'}</h2></div>
                            <div className={styles.previewleftright}>
                                <button onClick={() => setSelected(selected-1)} 
                                    disabled = {selected === 0} aria-label="newer" className={styles.button}>&lt;</button>
                                <button onClick={() => setSelected(selected+1)} 
                                    disabled = {selected=== logs.length-1} aria-label='older' className={styles.button}>&gt;</button>
                            </div>
                        </div>

                        <div className={styles.logtext}>
                            <p>{log.text}</p>
                        </div>
                        
                        
                    </article>
                    <pre style={{ fontFamily: 'monospace', fontSize: '12px', lineHeight: '12px'}}>{art}</pre>
                </div>
                  
            </section>
      </div>
    );
}