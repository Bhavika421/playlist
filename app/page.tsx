import Clock from "./components/clock";
import NostalgiaPlayer from "./components/nostalgia-player";
import SocialLinks from "./components/social-links";
import type {Playlist} from "./components/spotify-player";

export const playlists: Playlist[]=[{id:"nostalgia",name:"Nostalgia",spotifyUrl:"https://open.spotify.com/playlist/62vzcFHPFIav62qx9uBSf7?si=XUzmHZKLTseXSmntq9gLlA"}];

export default function Home(){return <main className="relative min-h-dvh overflow-hidden bg-[#11110f]"><div aria-hidden="true" className="hero-bg fixed inset-0 z-0"/><div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[1] bg-[linear-gradient(to_bottom,rgba(0,0,0,.32)_0%,rgba(0,0,0,0)_30%,rgba(0,0,0,.10)_60%,rgba(0,0,0,.58)_100%)]"/><div aria-hidden="true" className="grain pointer-events-none fixed inset-[-8%] z-[2] opacity-[.22] mix-blend-overlay"/>
<header className="pointer-events-none fixed inset-x-0 top-0 z-30 px-[max(1rem,env(safe-area-inset-left))] pt-[max(.85rem,env(safe-area-inset-top))] pr-[max(1rem,env(safe-area-inset-right))]"><div className="mx-auto flex max-w-[1800px] items-start justify-between"><div><p className="text-[10px] font-medium uppercase tracking-[.32em] text-white/80 drop-shadow-[0_1px_8px_rgba(0,0,0,.6)]">Nostalgia Radio</p><p className="mt-1 text-[8px] uppercase tracking-[.25em] text-white/45">after hours</p></div><div className="pointer-events-auto flex items-center gap-5"><Clock/><SocialLinks/></div></div></header>
<div className="pointer-events-none fixed bottom-[max(10rem,18vh)] left-[max(1rem,env(safe-area-inset-left))] z-20 max-w-[240px]"><p className="text-[8px] uppercase tracking-[.28em] text-white/55 drop-shadow-[0_2px_10px_rgba(0,0,0,.7)]">songs for places</p><p className="mt-1 font-[var(--font-display)] text-lg italic leading-tight text-white/85 drop-shadow-[0_3px_16px_rgba(0,0,0,.65)] sm:text-xl">you never really left.</p></div>
<NostalgiaPlayer playlist={playlists[0]}/></main>}
