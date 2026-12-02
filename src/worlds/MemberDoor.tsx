import type {ReactNode} from "react";
import {useAccount,openAccount} from "../you/account";
export function MemberDoor({children,label="Sign in to continue"}:{children:ReactNode;label?:string}){
  const account=useAccount();
  if(account===undefined)return <p role="status">Checking membership…</p>;
  return account?<>{children}</>:<button className="btn-word" onClick={openAccount}>{label}</button>;
}
