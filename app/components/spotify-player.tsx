"use client";
import {useMemo} from "react";
export type Playlist={id:string;name:string;spotifyUrl:string};
function getEmbedUrl(url:string){try{const p=new URL(url);const m=p.pathname.match(/\/playlist\/([^/?]+)/);return m?`https://open.spotify.com/embed/playlist/${m[1]}?utm_source=generator&theme=0`:""}catch{return ""}}
export default function SpotifyPlayer({playlist}:{playlist:Playlist}){const embed=useMemo(()=>getEmbedUrl(playlist.spotifyUrl),[playlist.spotifyUrl]);if(!embed)return <div className="rounded-[18px] border border-white/10 bg-black/35 p-5 text-center text-xs text-white/70">Add a valid Spotify playlist URL.</div>;return <div className="spotify-frame"><iframe title={`${playlist.name} Spotify playlist`} src={embed} width="100%" height="152" frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" className="block w-full"/></div>}
