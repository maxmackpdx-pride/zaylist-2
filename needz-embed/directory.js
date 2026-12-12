// The embedded directory uses its own React runtime and shadow root.
// Keep its category filters, ZIP lookup and provider data in that runtime.
export function directory(React, {deckMark, load, starts, matches, inArea, urgent, accent,
  Icon, Search, Talk, Safety, Results, Category, Food, Details, focus}) {
  const {createElement:h,useState,useRef,useLayoutEffect,useEffect}=React;
  const button=(label,onClick,className,props={})=>h('button',{type:'button',onClick,className,...props},label);
  const heart=h('svg',{key:'heart',viewBox:'0 0 24 24',stroke:'currentColor',strokeWidth:1.8,fill:'none','aria-hidden':true},
    h('path',{d:'M12 21 3.8 13C-3 5 7-1 12 6c5-7 15-1 8.2 7Z'}));
  return function Directory(){
    const [records,setRecords]=useState(null),[error,setError]=useState(false),[attempt,retry]=useState(0);
    const [area,setArea]=useState('OR'),[query,search]=useState(''),[page,setPage]=useState(null);
    const [provider,select]=useState(null),[saved,setSaved]=useState([]);
    const root=useRef(null),previous=useRef([]),transition=useRef(null);
    const rows=(records||[]).filter(row=>inArea(row,area));
    useLayoutEffect(()=>{
      const rowsForDeck=(records||[]).filter(row=>saved.includes(row.id)).map(({id,name,sub,scope})=>({id,name,sub:sub||scope,mark:deckMark(id)}));
      window.deckServices=()=>rowsForDeck;
      return ()=>{delete window.deckServices};
    },[records,saved]);
    const term=query.trim();
    const active=page && page.id!=='all' && page.id!=='saved';
    useEffect(()=>{
      let alive=true;
      setError(false);
      load().then(data=>{if(alive)setRecords(data.resources)}).catch(()=>{if(alive)setError(true)});
      return ()=>{alive=false};
    },[attempt]);
    function open(item,source,isProvider=false){
      const trigger=source || root.current.getRootNode().activeElement;
      const scroller=root.current.getRootNode().host;
      previous.current.push({trigger,top:scroller.closest('.sheet-scroll').scrollTop});
      transition.current={from:trigger?.closest('.nz-provider, .nz-starts>button')?.getBoundingClientRect()};
      if(isProvider) select(item);
      else setPage(item);
    }
    function back(){
      transition.current={restore:previous.current.pop()};
      if(provider) select(null);
      else setPage(null);
    }
    useLayoutEffect(()=>{
      const move=transition.current;
      if(!move)return;
      transition.current=null;
      const scroll=root.current.getRootNode().host.closest('.sheet-scroll');
      if(move.restore){
        scroll.scrollTop=move.restore.top;
        move.restore.trigger?.focus({preventScroll:true});
        return;
      }
      const section=root.current.querySelector(provider?'.nz-profile':'.nz-selection');
      if(!section)return;
      scroll.scrollTop+=section.getBoundingClientRect().top-scroll.getBoundingClientRect().top;
      section.querySelector('.nz-return')?.focus({preventScroll:true});
      window.GlitzListing?.expand(section.querySelector('.nz-details')||section,move.from);
    },[page,provider]);
    useEffect(()=>{
      if(!records)return;
      const receive=event=>{
        const request=event?.detail || focus();
        if(!request)return;
        const item=records.find(row=>row.id===request.id);
        if(item && provider && provider.id!==item.id){
          transition.current={};select(item);return;
        }
        if(item && !provider)open(item,null,true);
        if(!item && request.query){setArea('ALL');search(request.query)}
      };
      receive();
      window.addEventListener('needz-focus',receive);
      return ()=>window.removeEventListener('needz-focus',receive);
    },[records,provider]);
    const show=(row,trigger)=>open(row,trigger,true);
    const nav=label=>h('header',{className:'nz-bar'},button('‹ Back',back,'nz-return'),h('span',null,label));
    const all=page?.id==='saved'?records?.filter(row=>saved.includes(row.id)):rows;
    const selected=page?.id==='food'?h(React.Fragment,null,h(Food),h('h3',null,'Food organizations'),h(Results,{rows:rows.filter(row=>row.categories.includes('food')),show})):active?h(React.Fragment,null,
      h('h3',null,page.title),h(Category,{start:page,records:rows,show,key:page.id+area})):
      h(React.Fragment,null,h('h3',null,page?.title),
      page?.id==='saved'&&h('p',null,'Only saved in this tab until you reload.'),
      page?.id==='saved'&&!all?.length?h('p',null,'Use the heart on a service to keep it here.'):h(Results,{rows:all||[],show}));
    const isSaved=provider&&saved.includes(provider.id);
    const isHome=!page&&!provider;
    return h('section',{ref:root,className:'nz-directory','aria-label':'Needz resource directory',
      onKeyDown:e=>{if(e.key==='Escape'&&!isHome&&!e.defaultPrevented){
        if(e.target.tagName==='INPUT'&&e.target.value)return;
        e.stopPropagation();back();
      }}},
      h('div',{className:'nz-home',hidden:!isHome},
        h('header',{className:'nz-heading'},
          h('div',{className:'nz-region'},h(Icon,{type:'area'}),
            h('select',{'aria-label':'Service area',value:area,onChange:e=>setArea(e.target.value)},
              h('option',{value:'OR'},'Oregon + Vancouver'),h('option',{value:'WA'},'Washington'),h('option',{value:'ALL'},'All areas')),h(Icon,{type:'down'})),
          button([heart,' Saved',saved.length?' · '+saved.length:''],e=>open({id:'saved',title:'Saved services'},e.currentTarget),'nz-saved',{disabled:!records})),
        h('h2',{className:'display'},'What do you ',h('em',null,'need?')),
        h('p',{className:'nz-intro'},'Choose a starting point.'),
        h(Search,{value:query,set:search}),
        !term&&h('div',{className:'nz-starts'},starts.map(item=>
          h('button',{type:'button',key:item.id,style:{'--nz':item.accent},disabled:!records&&item.id!=='food',
            onClick:e=>open(item,e.currentTarget)},
            h('span',{className:'nz-route-icon'},h(Icon,{type:item.id})),
            h('span',null,h('strong',null,item.title),h('small',null,item.hint)),
            h('span',{className:'nz-start-chevron'},h(Icon,{type:'chevron'}))))),
        h(Talk,{urgent:urgent(term)}),
        !term&&button('Browse all resources',e=>open({id:'all',title:'All resources'},e.currentTarget),'nz-browse',{disabled:!records}),
        error?h('p',{role:'alert'},'Directory unavailable. ',button('Retry',()=>retry(attempt+1),'nz-return')):
        !records?h('p',{role:'status'},'Loading services…'):
        term?h(React.Fragment,null,h(Results,{rows:matches(rows,term),show,key:area+term}),h(Safety)):null,
        !term&&h('aside',{className:'nz-soon'},h('small',null,'Coming soon'),h('h3',null,'Plugins for your AI'),
          h('p',null,'Get help navigating a crisis and connecting with the resources you need.'))),
      page&&h('section',{className:'nz-selection',hidden:!!provider,style:{'--nz':page.accent||'var(--acid-green)'}},
        nav('Needz'),selected,h(Safety)),
      provider&&h('section',{className:'nz-profile',style:{'--nz':accent(provider)}},
        nav(page?.title||'Needz'),h(Details,{r:provider,category:active?page:null,
          save:button(heart,()=>setSaved(isSaved?saved.filter(id=>id!==provider.id):[...saved,provider.id]),'nz-heart',
            {'aria-pressed':isSaved,'aria-label':(isSaved?'Remove from saved services':'Save service in this tab')})}),
        h(Safety)));
  }
}
