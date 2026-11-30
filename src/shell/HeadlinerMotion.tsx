import { useEffect, useRef } from "react";
import shaders from "./headlinerShaders.json";

// Section-specific fragment programs supplied with the Second Take logo kits.
export function HeadlinerMotion({name, src}: {name: keyof typeof shaders; src:string}) {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const canvas=ref.current;
    if(!canvas || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const gl=canvas.getContext("webgl",{alpha:false,depth:false,antialias:false});
    if(!gl) return;
    const program=gl.createProgram();
    if(!program) return;
    const vertex="attribute vec2 pos;varying vec2 uv;void main(){uv=vec2(pos.x,-pos.y)*.5+.5;gl_Position=vec4(pos,0.,1.);}";
    for(const [type,code] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,shaders[name]]] as const){
      const shader=gl.createShader(type);
      if(!shader) continue;
      gl.shaderSource(shader,code);gl.compileShader(shader);gl.attachShader(program,shader);gl.deleteShader(shader);
    }
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);return;}
    gl.useProgram(program);
    const buf=gl.createBuffer(), tex=gl.createTexture();
    gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const pos=gl.getAttribLocation(program,"pos");
    gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
    const phase=gl.getUniformLocation(program,"phase"),fit=gl.getUniformLocation(program,"fit");
    const img=new Image();let frame=0,ready=false,visible=false;
    function draw(time:number){
      if(!gl || !canvas || !visible || document.hidden || !ready) return;
      const ratio=Math.min(devicePixelRatio,2);
      const w=Math.max(1,Math.round(canvas.clientWidth*ratio)),h=Math.max(1,Math.round(canvas.clientHeight*ratio));
      if(canvas.width!==w || canvas.height!==h){canvas.width=w;canvas.height=h;}
      const rel=(w/h)/(img.naturalWidth/img.naturalHeight);
      gl.viewport(0,0,w,h);gl.uniform2f(fit,Math.min(1,1/rel),Math.min(1,rel));gl.uniform1f(phase,(time%4000)/4000);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);canvas.style.visibility="visible";frame=requestAnimationFrame(draw);
    }
    function resume(){cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);}
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;resume();});
    observer.observe(canvas);document.addEventListener("visibilitychange",resume);
    img.onload=()=>{
      gl.bindTexture(gl.TEXTURE_2D,tex);
      for(const wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);ready=true;resume();
    };
    img.src=src;
    return ()=>{img.onload=null;observer.disconnect();document.removeEventListener("visibilitychange",resume);cancelAnimationFrame(frame);
      canvas.style.visibility="hidden";gl.deleteTexture(tex);gl.deleteBuffer(buf);gl.deleteProgram(program);};
  },[name,src]);
  return <canvas className="headliner-motion" ref={ref} aria-hidden="true"/>;
}
