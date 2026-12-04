import {routes} from "@/lib/data/network-cities";
import {Case} from "./cases-with-infinite-scroll";
import {WorldMap} from "./map";
import s from "./global-network.module.css";

export function GlobalNetwork() {
  return <section id="global-network" className={s.section} aria-label="Companies and global network">
    <Case/>
    <div className={s.network}>
      <header className={s.networkHead}><p>Global network</p><h2>Learners from every part of the country.</h2></header>
      <div className={s.atlas}><WorldMap dots={routes}/></div>
    </div>
  </section>;
}
