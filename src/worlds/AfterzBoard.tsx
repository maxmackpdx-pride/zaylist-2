import {useEffect,useState} from "react";
import {api} from "../api";
import BoardPushPin from "../mizzed/BoardPushPin";
import DrawerCollection from "../components/DrawerCollection";
import {useDropIns} from "../components/dropins/DropIns";
import {SignIn,WorldFeedback,preview} from "./worldService";

export default function AfterzBoard({signedIn}:{signedIn:boolean}) {
  const {open}=useDropIns();
  function openPost(p:{id:number;body:string;author?:string}){
    open({id:"afterz:post:"+p.id,title:"Afterz board post",accent:"var(--afterz-yellow)",content:<article className="wz"><p className="eyebrow">{p.author || "Afterz"}</p><p>{p.body}</p></article>});
  }
  const [rows,setRows]=useState<any[]>([]),[body,setBody]=useState(""),[boardError,setBoardError]=useState(""),[sending,setSending]=useState(false);
  useEffect(()=>{

    let alive=true;
    const load=()=>api.board("afterz").then(x=>{if(alive){setRows(x);setBoardError("");}}).catch(()=>{if(alive)setBoardError("Couldn’t load this board. Try again.");});
    void load(); const t=setInterval(load,8000); return ()=>{alive=false;clearInterval(t);};
  },[]);
  async function post() {
    if(sending || !body.trim()) return;
    setSending(true);
    try{const item=await api.postBoard("afterz","person",body.trim());setRows(old=>[item,...old.filter(row=>row.id!==item.id)]);setBody("");setBoardError("");}
    catch{setBoardError("Your post wasn’t saved. Try again.");}finally{setSending(false);}
  }
  return <section className="wz-board boardz-punk-scope fx" aria-label="Afterz board">
      {preview && <p className="wz-row-sub">Preview posts stay in this browser.</p>}
      {signedIn ? <form className="wz-board-composer" onSubmit={e=>{e.preventDefault();void post();}}>
        <input aria-label="Afterz board post" value={body} maxLength={240} onChange={e=>setBody(e.target.value)}/><button className="btn-word" disabled={sending||!body.trim()}>Post</button>
      </form>:<SignIn text="Sign in to post"/>}
      <WorldFeedback error={boardError}/>{!boardError && !rows.length && <p className="wz-empty">No Afterz board posts yet.</p>}
      <DrawerCollection title="Afterz posts" rows={rows} render={p=><button className="wz-post-wrap" onClick={()=>openPost(p)} key={p.id}><BoardPushPin postKey={"afterz-"+p.id}/><div className="wz-paper-post"><span className="wz-paper-body">{p.body}</span></div></button>}/>
    </section>;
}
