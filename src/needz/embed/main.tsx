import React from 'react';
import {createRoot, type Root} from 'react-dom/client';
import Directory from '../Directory';
import {DropInProvider} from '../../components/dropins/DropIns';
import tokens from '../../tokens.css?inline';
import styles from '../needz.css?inline';
class NeedzDemo extends HTMLElement {
 private root:Root|null=null;
 connectedCallback(){if(this.root)return;const shadow=this.shadowRoot||this.attachShadow({mode:'open'});const style=document.createElement('style');style.textContent=tokens.replaceAll(':root',':host')+'\n'+styles+'\n:host{display:block;color:var(--ink);background:var(--z-black);font-family:var(--font-body)} button:disabled{opacity:.45;cursor:wait}';const mount=document.createElement('div');shadow.replaceChildren(style,mount);this.root=createRoot(mount);this.root.render(<DropInProvider><Directory embedded/></DropInProvider>);}
 disconnectedCallback(){queueMicrotask(()=>{if(!this.isConnected){this.root?.unmount();this.root=null;}});}
}
if(!customElements.get('needz-demo'))customElements.define('needz-demo',NeedzDemo);
