// Identify a situation, then resolve it against this area's actual directory.
// No personal input enters the share URL or a third-party search API.
const routes = [
  ['rent','I’m behind on rent',/\b(rent|landlord|evict\w*|deposit|housing benefits|hrsn|housing help)\b/, 'home',
   'I need help staying in my home. What is open for applications in my ZIP code, and what deadlines or documents should I know about?',
   ['eviction-housing-crisis-support','Emergency rent assistance','Eviction Defense Project','Older adults & disability: Safety Net'],['oregon-health-plan-ohp','Housing benefits'],['share-vancouver','Housing & shelter access'],['211info','Housing & shelter']],
  ['bill','My utility bill is overdue',/\b(pge|bills?|power|electric\w*|heating|lights?|water|shut ?off|utilities|utility|disconnect\w*|gas bill|pacific power|nw natural)\b/, 'work',
   'My bill is past due. Can we talk about payment options, bill discounts and any disconnection date?',
   ['energy-utility-assistance','Portland General Electric (PGE)','Pacific Power','NW Natural','Multnomah County energy assistance','Older adults & disability: utility support','Weatherization & longer-term savings'],['211info','Water discounts & assistance','Electric assistance','Natural gas assistance']],
  ['grocery','I need groceries',/\b(hungry|hunger|food|pantr\w*|grocer\w*|eat|meals?|snap|ebt|produce|nutrition benefits)\b/, 'food',
   'I need food near my ZIP code. When is the next pickup, do I need an appointment, and can someone else pick up for me?',
   ['food-banks-pantries'],['sunshine-division'],['oregon-health-plan-ohp','Nutrition benefits'],['beaverton-resource-center','Care to Share food pantry connections'],['211info','Food']],
  ['bed','I need a place tonight',/\b(sleep|unsheltered|homeless\w*|shelter\w*|place tonight|place to stay|nowhere to go|couch surfing|live in my car)\b/, 'home',
   'I need somewhere to stay tonight. Which places are taking people now? How do I get in, and what should I do if they are full?',
   ['eviction-housing-crisis-support','Shelter tonight & housing access','Coordinated Access'],['share-vancouver','Housing & shelter access'],['211info','Housing & shelter']],
  ['weather','I need help heating or cooling my home',/\b(hot|heat|cold|cooling|fan|heater|air conditioner|weatherization|warm)\b/, 'home',
   'I need help with the temperature in my home. Is there a place I can go today? Can someone help with equipment or home improvements?',
   ['211info','Heating & cooling resources'],['energy-utility-assistance','Weatherization & longer-term savings']],
  ['phone','I need cheaper phone or internet service',/\b(internet|wi-?fi|phone|broadband|data plan)\b/, 'work',
   'Which phone or internet discounts can I apply for in my ZIP code? What will I pay each month?',
   ['211info','Internet & phone service']],
  ['furniture','I’m moving in with no furniture',/\b(mattress|furniture|couch|moving in|household goods|appliances?)\b/, 'home',
   'I need furniture for my home. Can I apply directly or do I need a referral? Are there delivery options?',
   ['211info','Furniture & household goods','Basic needs']],
  ['benefits','I need help with coverage',/\b(ohp|uninsured|insurance|coverage|health plan|medicaid|enrollment|cco)\b/, 'health',
   'Can someone help me apply or check which plan I have? How do I find out which benefits I can request?',
   ['oregon-health-plan-ohp','Free enrollment help','Already enrolled? Member support'],['211info','Health care']],
  ['travel','I can’t get to an appointment',/\b(bus|ride|transport\w*|transit|travel|get to an appointment)\b/, 'health',
   'I need a ride to an appointment. What options serve my area? How early should I book, and is there a fee?',
   ['211info','Transportation']],
  ['family','I need child care',/\b(child ?care|day ?care|babysit\w*|parenting)\b/, 'people',
   'I’m looking for child care. Who has openings for my child’s age and my schedule? How can I check costs?',
   ['211info','Child care & parenting']],
  ['tax','I need help filing taxes',/\b(tax\w*|itin|w-?2|filing)\b/, 'work',
   'I need help filing my taxes. How do I check eligibility, make an appointment and find out what to bring?',
   ['cash-oregon'],['211info','Financial wellness']],
  ['study','I need help paying for school',/\b(scholar\w*|tuition|college|education|school)\b/, 'people',
   'Are applications open? What are the eligibility rules and when do I need to apply?',
   ['pride-foundation'],['211info','Education']],
  ['jobs','I need work',/\b(jobs?|employment|unemployed|work|laid off|hiring)\b/, 'work',
   'I’m looking for work. Are there openings, job search programs or training options near me?',
   ['211info','Employment'],['homeplate-youth-services','Housing, education & employment connections']],
  ['friends','I want to meet people',/\b(lonely|alone|friends|meet people|community|new in town|social group)\b/, 'people',
   'I’m new here. What’s a good first event or group to try? Do I need to sign up or pay before I go?',
   ['queer-social-club'],['q-center'],['pflag-vancouver'],['211info','Community-specific resources']],
  ['art','I need space or funding for my art',/\b(creative|art|artist\w*|studio|art grants?|arts|grants?|sewing|printmaking)\b/, 'people',
   'Which opportunities fit my project? Are there fees, deadlines or a way to see the space first?',
   ['portland-queer-arts-foundation'],['foundation-for-contemporary-arts'],['independent-publishing-resource-center'],['sincere-studio']]
].map(([id,title,test,category,ask,...links])=>({id,title,test,category,ask,links}));
function resolve(route,rows){
  return route.links.flatMap(([id,...names])=>{
    const provider=rows.find(row=>row.id===id);
    if(!provider)return [];
    if(!names.length)return [{provider}];
    return names.flatMap(name=>{
      const program=provider.programs?.find(item=>item.name===name);
      return program?[{provider,program}]:[];
    });
  });
}

// The embedded directory uses its own React runtime and shadow root.
// Keep its category filters, ZIP lookup and provider data in that runtime.
export function directory(React, {deckMark, load, starts, matches, inArea, urgent, accent,
  Icon, Search, Talk, Safety, Results, Category, Food, Details, focus}) {
  const {createElement:h,useState,useRef,useLayoutEffect,useEffect}=React;
  const button=(label,onClick,className,props={})=>h('button',{type:'button',onClick,className,...props},label);
  const heart=h('svg',{key:'heart',viewBox:'0 0 24 24',stroke:'currentColor',strokeWidth:1.8,fill:'none','aria-hidden':true},
    h('path',{d:'M12 21 3.8 13C-3 5 7-1 12 6c5-7 15-1 8.2 7Z'}));
  const shareIcon=h('svg',{viewBox:'0 0 24 24',width:19,height:19,stroke:'currentColor',strokeWidth:1.8,fill:'none',strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
    h('path',{d:'M12 15V3m-4 4 4-4 4 4M7 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2'}));
  function Ask({text}){
    const [message,notify]=useState('');
    const ref=useRef(null);
    async function copy(){
      try{await navigator.clipboard.writeText(text);notify('Copied')}
      catch{
        const range=document.createRange();range.selectNodeContents(ref.current);
        const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
        notify('Select the text to copy');
      }
    }
    return h('section',{className:'nz-ask'},h('div',null,h('strong',null,'What to ask'),button('Copy',copy,'nz-copy')),
      h('blockquote',{ref},text),h('span',{role:'status'},message));
  }

  function Finder({rows,show,term='',category='',fallback=false}){
    const [chosen,choose]=useState(null),[expanded,expand]=useState(false);
    const target=useRef(null),origin=useRef(null),moving=useRef(false);
    const available=routes.filter(r=>!category||category==='unsure'||r.category===category)
      .filter(r=>resolve(r,rows).length);
    const suggestions=term?available.filter(row=>row.test.test(term.toLowerCase())):available;
    const options=suggestions.length?suggestions:fallback?available:[];
    const current=options.find(r=>r.id===chosen);
    useLayoutEffect(()=>{
      if(!moving.current)return;
      moving.current=false;
      const el=current?target.current:target.current?.querySelector('[data-issue="'+origin.current+'"]');
      if(!el)return;
      el.focus({preventScroll:true});el.scrollIntoView({block:current?'start':'nearest'});
    },[chosen]);
    if(!options.length)return null;
    const changes=id=>{moving.current=true;choose(id)};
    const entry=option=>h('button',{type:'button',key:option.id,'data-issue':option.id,onClick:()=>{origin.current=option.id;changes(option.id)}},
      h(Icon,{type:option.category}),h('span',null,option.title),h(Icon,{type:'chevron'}));
    if(!current){
      const first=expanded?options:options.slice(0,3);
      return h('section',{className:'nz-guide'},
        h('h3',null,term&&suggestions.length?'Try a guide':category&&category!=='unsure'?'Step-by-step help':'What’s happening?'),
        h('div',{className:'nz-issues',ref:target},first.map(entry)),
        (options.length>first.length||expanded)&&button(expanded?'Show fewer':'More situations',()=>expand(!expanded),'nz-more-issues',{'aria-expanded':expanded}));
    }
    const tools=resolve(current,rows);
    const words=term.toLowerCase().split(/[^a-z0-9]+/).filter(word=>word.length>2);
    const score=({provider,program})=>{
      const title=[provider.name,program?.name].join(' ').toLowerCase();
      return words.filter(word=>title.includes(word)).length;
    };
    const related=tools.sort((a,b)=>score(b)-score(a));
    return h('section',{className:'nz-guide nz-guide-open'},
      h('button',{type:'button',ref:target,className:'nz-switch',onClick:()=>changes(null)},'‹ Back to guides'),
      h('h3',null,current.title),h('p',null,'Choose a service to see how to start. Check availability directly.'),
      ...related.map(({provider:p,program:m},i)=>h('details',{key:p.id+(m?.name||''),open:i===0},
        h('summary',null,h('small',null,m?p.name:p.scope),h('strong',null,m?.name||p.name)),
        h('p',null,m?.desc||p.howToStart||p.desc),
        h('small',null,m?.scope||p.scope),
        h('div',{className:'nz-tool-links'},
          m?.phone&&h('a',{href:m.phone},h(Icon,{type:'phone'}),'Call'),
          m?.url&&h('a',{href:m.url,target:'_blank',rel:'noopener noreferrer'},m.cta||'Program website',' ↗'),
          button(m?'Provider details':'See how to start',e=>show(p,e.currentTarget),'nz-provider-link')))),
      h(Ask,{text:current.ask,key:current.id}),
      h('p',null,'If they can’t help, ask who else to contact and when to try again.'));
  }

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
    const hits=term?matches(rows,term):[];
    const ready=useRef(false);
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
        const request=event?.detail?.id||event?.detail?.query?event.detail:
          window.pendingNeedzProvider?{id:window.pendingNeedzProvider}:focus();
        if(request?.id && String(request.id)===String(window.pendingNeedzProvider))delete window.pendingNeedzProvider;
        if(!request)return;
        const item=records.find(row=>String(row.id)===String(request.id));
        if(item && provider && provider.id!==item.id){
          transition.current={};select(item);return;
        }
        if(item && !provider)open(item,null,true);
        if(!item && request.query){setArea('ALL');search(request.query)}
      };
      receive();
      window.addEventListener('needz-focus',receive);
      if(!ready.current){
        ready.current=true;
        window.dispatchEvent(new Event('needz-ready'));
      }
      return ()=>window.removeEventListener('needz-focus',receive);
    },[records,provider]);
    const show=(row,trigger)=>open(row,trigger,true);
    const nav=label=>h('header',{className:'nz-bar'},button('‹ Back',back,'nz-return'),h('span',null,label),
      provider&&window.ZayShare?.open&&button(shareIcon,()=>window.ZayShare.open({
        world:'needz',id:String(provider.id),title:provider.name,detail:provider.sub||provider.scope
      }),'nz-share',{'aria-label':'Share this service',title:'Share this service'}));
    const all=page?.id==='saved'?records?.filter(row=>saved.includes(row.id)):rows;
    const selected=page?.id==='food'?h(React.Fragment,null,h(Food),h(Finder,{rows,show,category:'food',key:area+'food'}),h('h3',null,'Food organizations'),h(Results,{rows:rows.filter(row=>row.id==='food-banks-pantries'||row.categories.includes('food')),show})):active?h(React.Fragment,null,
      h('h3',null,page.title),h(Finder,{rows,show,category:page.id,key:area+page.id}),h(Category,{start:page,records:rows,show,key:page.id+area})):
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
        h(Search,{value:query,set:search}),
        h(Talk,{urgent:urgent(term)}),
        records&&!term&&h(Finder,{rows,show,key:area}),
        !term&&h('div',{className:'nz-starts'},starts.map(item=>
          h('button',{type:'button',key:item.id,style:{'--nz':item.accent},disabled:!records&&item.id!=='food',
            onClick:e=>open(item,e.currentTarget)},
            h('span',{className:'nz-route-icon'},h(Icon,{type:item.id})),
            h('span',null,h('strong',null,item.title),h('small',null,item.hint)),
            h('span',{className:'nz-start-chevron'},h(Icon,{type:'chevron'}))))),
        !term&&button('Browse all resources',e=>open({id:'all',title:'All resources'},e.currentTarget),'nz-browse',{disabled:!records}),
        error?h('p',{role:'alert'},'Directory unavailable. ',button('Retry',()=>retry(attempt+1),'nz-return')):
        !records?h('p',{role:'status'},'Loading services…'):
        term?h(React.Fragment,null,
          !urgent(term)&&h(Finder,{rows,show,term,key:area+term,fallback:!hits.length}),
          hits.length||urgent(term)?h(Results,{rows:hits,show,key:area+term}):
          h('div',{className:'nz-no-match'},
            h('p',null,'No direct matches. Try a shorter search or change the service area.'),
            rows.some(row=>row.id==='211info')&&button('Ask 211info where to start',e=>show(rows.find(row=>row.id==='211info'),e.currentTarget),'nz-return')),
          h(Safety)):null,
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
