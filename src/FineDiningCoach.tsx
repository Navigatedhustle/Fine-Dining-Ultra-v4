import React, {useMemo, useState} from 'react';

type CuisineKey = 'Steakhouse' | 'Italian' | 'Sushi/Japanese' | 'Mexican' | 'Chinese' | 'Indian' | 'American' | 'Mediterranean' | 'French' ;

const UI = {
  Button: (props: React.ButtonHTMLAttributes<HTMLButtonElement>) => <button {...props} className={`btn ${props.className??''}`} />,
  Input: (props: React.InputHTMLAttributes<HTMLInputElement>) => <input {...props} className={`input ${props.className??''}`} />,
  Textarea: (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...props} className={`input ${props.className??''}`} />,
  Badge: (props: React.HTMLAttributes<HTMLSpanElement>) => <span {...props} className={`badge ${props.className??''}`} />,
  Card: (props: React.HTMLAttributes<HTMLDivElement>) => <div {...props} className={`card ${props.className??''}`} />,
  CardHeader: (props: React.HTMLAttributes<HTMLDivElement>) => <div {...props} className={`p-4 ${props.className??''}`} />,
  CardTitle: (props: React.HTMLAttributes<HTMLHeadingElement>) => <h3 {...props} className={`text-lg font-semibold ${props.className??''}`} />,
  CardDescription: (props: React.HTMLAttributes<HTMLParagraphElement>) => <p {...props} className={`text-sm text-slate-300 ${props.className??''}`} />,
  CardContent: (props: React.HTMLAttributes<HTMLDivElement>) => <div {...props} className={`p-4 pt-0 ${props.className??''}`} />,
};

const utils:any = {
  estimateMacros(d:any){
    const base = d.name.toLowerCase().includes('filet') ? {kcal:[520,650],protein:[55,65],carbs:[0,10],fat:[28,40],fiber:[0,2]} :
                 d.name.toLowerCase().includes('salmon')? {kcal:[320,480],protein:[30,40],carbs:[0,10],fat:[18,28],fiber:[0,2]} :
                 {kcal:[480,700],protein:[35,55],carbs:[0,60],fat:[10,35],fiber:[0,8]};
    return base;
  },
  proteinPer100Kcal(r:any){ const midP=(r.protein[0]+r.protein[1])/2; const midK=(r.kcal[0]+r.kcal[1])/2; return Math.round((midP/midK)*1000)/10; },
};

const defaultMenu = ['Filet mignon (8 oz), grilled','Grilled salmon (6–8 oz)','Grilled chicken breast (6–8 oz)'];

const FineDiningCoach: React.FC = () => {
  const [cuisine,setCuisine]=useState<CuisineKey>('French' as CuisineKey);
  const [remainingKcal,setRemainingKcal]=useState<number>(400);
  const [menuText,setMenuText]=useState<string>('');
  const [hasGenerated,setHasGenerated]=useState<boolean>(false);

  const dishes = useMemo(()=>{
    if (!hasGenerated) return [];
    const items = menuText.trim().length>0 ? menuText.split('\n').map(s=>({name:s.trim()})) : defaultMenu.map(n=>({name:n}));
    return items;
  },[menuText, hasGenerated]);

  const ranked = useMemo(()=>{
    const arr = dishes.map((d:any)=>{
      const macros=utils.estimateMacros(d);
      const score = utils.proteinPer100Kcal(macros);
      return {dish:d, macros, script:'no butter; grilled; sauce on side; half-starch; double veg', score};
    });
    arr.sort((a:any,b:any)=>b.score-a.score);
    return arr.slice(0,3).map((r:any,i:number)=>({rank:i+1, dish:r.dish, why:'Protein density with calorie control.', script:r.script, macros:r.macros, proteinPer100kcal:r.score, badges:['High-Protein']}));
  },[dishes]);

  const generate = ()=> setHasGenerated(true);

  const header = (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-40 bg-[radial-gradient(600px_200px_at_20%_0%,rgba(79,70,229,0.5),transparent),radial-gradient(600px_200px_at_80%_0%,rgba(14,165,233,0.5),transparent)]" />
      <div className="max-w-4xl mx-auto px-4 pt-10 pb-6 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-brand/20 border border-white/10 grid place-items-center">🍽️</div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Fine Dining Coach</h1>
              <p className="text-sm text-slate-300">Make elite choices in under 60 seconds. All local.</p>
            </div>
          </div>
          <UI.Badge className="bg-emerald-500/15 text-emerald-200">v2</UI.Badge>
        </div>
      </div>
      <div className="hr max-w-4xl mx-auto" />
    </div>
  );

  return (
    <div className="min-h-screen">
      {header}

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        <UI.Card>
          <UI.CardHeader>
            <UI.CardTitle>Inputs</UI.CardTitle>
            <UI.CardDescription>Use cuisine + calories, paste menu text if you have it.</UI.CardDescription>
          </UI.CardHeader>
          <UI.CardContent className="grid grid-cols-1 gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-400">Cuisine</label>
                <select className="input" value={cuisine} onChange={(e: React.ChangeEvent<HTMLSelectElement>)=>setCuisine(e.target.value as CuisineKey)}>
                  <option>Steakhouse</option><option>Italian</option><option>Sushi/Japanese</option><option>Mexican</option><option>Chinese</option><option>Indian</option><option>American</option><option>Mediterranean</option><option>French</option>
                </select>
              </div>
              <div>
                <label className="text-xs text-slate-400">Remaining Calories (kcal)</label>
                <UI.Input type="number" value={remainingKcal} onChange={(e)=>setRemainingKcal(Number(e.target.value||0))} />
              </div>
            </div>
            <div>
              <label className="text-xs text-slate-400">Menu text (one per line)</label>
              <UI.Textarea rows={4} placeholder="Filet mignon 8 oz; Grilled salmon; Mashed potatoes" value={menuText} onChange={(e)=>setMenuText(e.target.value)} />
            </div>
            <div className="flex items-center gap-2">
              <UI.Button className="btn-primary" onClick={generate}>⚡ Generate Picks</UI.Button>
              <UI.Button className="btn-ghost" onClick={()=>{ setMenuText(''); setHasGenerated(false); }}>Reset</UI.Button>
              <span className="text-xs text-slate-400">Press once to generate. Edit inputs then press again to refresh.</span>
            </div>
          </UI.CardContent>
        </UI.Card>

        <UI.Card>
          <UI.CardHeader>
            <UI.CardTitle>Top Picks (Ranked)</UI.CardTitle>
            <UI.CardDescription>Primary: protein density · Secondary: lower calories</UI.CardDescription>
          </UI.CardHeader>
          <UI.CardContent className="space-y-4">
            {!hasGenerated && <p className="text-sm text-slate-300">Enter inputs and hit <span className="font-medium">Generate Picks</span>.</p>}
            {hasGenerated && ranked.map((p:any)=>(
              <div key={p.rank} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-400">#{p.rank}</div>
                    <div className="font-semibold text-white">{p.dish.name}</div>
                    <div className="text-xs text-slate-300">{p.why}</div>
                  </div>
                  <div className="flex gap-1 flex-wrap">{p.badges?.map((b:string)=><UI.Badge key={b}>{b}</UI.Badge>)}</div>
                </div>
                <div className="mt-2 text-sm"><span className="font-medium">Say this:</span> “{p.script}”.</div>
                <div className="mt-2 grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                  <div><span className="font-medium text-slate-300">kcal:</span> {p.macros.kcal[0]}–{p.macros.kcal[1]}</div>
                  <div><span className="font-medium text-slate-300">Protein:</span> {p.macros.protein[0]}–{p.macros.protein[1]} g</div>
                  <div><span className="font-medium text-slate-300">Carbs:</span> {p.macros.carbs[0]}–{p.macros.carbs[1]} g</div>
                  <div><span className="font-medium text-slate-300">Fat:</span> {p.macros.fat[0]}–{p.macros.fat[1]} g</div>
                  <div><span className="font-medium text-slate-300">Fiber:</span> {p.macros.fiber[0]}–{p.macros.fiber[1]} g</div>
                </div>
              </div>
            ))}
          </UI.CardContent>
        </UI.Card>

        <div className="text-[11px] text-slate-400 text-center">Private, client-side. Estimates only.</div>
      </main>
    </div>
  );
};

export default FineDiningCoach;
