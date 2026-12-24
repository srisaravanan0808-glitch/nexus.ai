import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  nexus: <><path d="M12 2.7c1.7 5.5 3.8 7.6 9.3 9.3-5.5 1.7-7.6 3.8-9.3 9.3C10.3 15.8 8.2 13.7 2.7 12 8.2 10.3 10.3 8.2 12 2.7Z"/><path d="M12 8v8m-4-4h8" opacity=".6"/></>,
  plus: <path d="M12 5v14M5 12h14"/>, search: <><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></>,
  chat: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z"/>,
  grid: <><rect x="4" y="4" width="6" height="6" rx="1.4"/><rect x="14" y="4" width="6" height="6" rx="1.4"/><rect x="4" y="14" width="6" height="6" rx="1.4"/><rect x="14" y="14" width="6" height="6" rx="1.4"/></>,
  settings: <><path d="m9 4-.6 2.2-2 .9-2-.6-1.5 2.6 1.5 1.6v2.6l-1.5 1.6 1.5 2.6 2-.6 2 .9L9 20h3l.7-2.2 2-.9 2 .6 1.5-2.6-1.5-1.6v-2.6l1.5-1.6-1.5-2.6-2 .6-2-.9L12 4Z" transform="translate(1.5)"/><circle cx="12" cy="12" r="2.7"/></>,
  down: <path d="m6 9 6 6 6-6"/>, right: <path d="m9 6 6 6-6 6"/>, left: <path d="m15 6-6 6 6 6"/>, diagonal: <path d="M6 18 18 6M8 6h10v10"/>,
  write: <><path d="m5 16-1 4 4-1L20 7l-3-3L5 16Zm10-10 3 3M4 8h6M4 4h8"/></>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18"/>,
  file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>,
  book: <path d="M12 6c-3-2-6-2-9-1v13c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v13"/>,
  clip: <path d="m20 11-8 8a5 5 0 0 1-7-7l9-9a3 3 0 0 1 4 4l-9 9a1 1 0 0 1-2-1l8-8"/>,
  mic: <><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0m-7 7v3m-3 0h6"/></>,
  send: <path d="M12 20V4m-6 6 6-6 6 6"/>, menu: <path d="M4 6h16M4 12h16M4 18h16"/>, close: <path d="m6 6 12 12M18 6 6 18"/>,
  copy: <><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
  refresh: <path d="M20 5v5h-5M4 19v-5h5m-4.5-4A8 8 0 0 1 18 6l2 4m-16 4 2 4a8 8 0 0 0 13.5-4"/>,
  like: <path d="M8 10v10H4V10Zm0 1 4-7c2 0 3 2 2 6h4a2 2 0 0 1 2 2l-1.5 6a2 2 0 0 1-2 2H8"/>,
  dislike: <path d="M8 14V4H4v10Zm0-1 4 7c2 0 3-2 2-6h4a2 2 0 0 0 2-2l-1.5-6a2 2 0 0 0-2-2H8"/>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m4 17 5-4 3 2 4-5 4 5"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></>,
  logout: <path d="M11 4H5v16h6m-1-8h11m-4-4 4 4-4 4"/>,
  shield: <path d="M12 21c5-2 8-5 8-10V6l-8-3-8 3v5c0 5 3 8 8 10Zm-3-9 2 2 4-4"/>,
  check: <path d="m5 12 4 4L19 6"/>, eye: <><path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
}

function Icon({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>{paths[name]}</svg>
}

const interactive = 'transition-colors focus-visible:outline-violet-300 disabled:cursor-not-allowed'
const primary = `${interactive} inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#7950dc] px-4 text-sm font-semibold text-white hover:bg-[#8358e8]`
const secondary = `${interactive} inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-edge bg-panel px-4 text-sm font-medium hover:border-violet-500/60 hover:bg-hover`
const field = 'min-h-12 w-full rounded-xl border border-edge bg-base px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-violet-500'
const tones = {
  purple: 'bg-[#271c40] text-[#c4a6ff]',
  cyan: 'bg-[#132c36] text-[#65d9ec]',
  blue: 'bg-[#1c2540] text-[#a4bbff]',
  green: 'bg-[#142e2b] text-[#7de2c3]',
  pink: 'bg-[#361e35] text-[#f0a9e5]',
  amber: 'bg-[#322818] text-[#f5ce86]',
}
type Tool = { title: string; desc: string; icon: string; tone: keyof typeof tones; prompt: string }
const tools: Tool[] = [
  { title: 'AI Content Writer', desc: 'Draft, rewrite, and refine content for any audience.', icon: 'write', tone: 'purple', prompt: 'Draft a short newsletter announcing a new design studio.' },
  { title: 'AI Code Generator', desc: 'Write and explain code with practical examples.', icon: 'code', tone: 'cyan', prompt: 'Write a TypeScript function to group items by category.' },
  { title: 'AI Image Generator', desc: 'Turn a prompt into a sample abstract illustration.', icon: 'image', tone: 'pink', prompt: 'Create an abstract nebula in indigo and cyan.' },
  { title: 'AI Summarizer', desc: 'Pull key takeaways from text and documents.', icon: 'file', tone: 'blue', prompt: 'Summarize this text in three bullets: Our team launched a new studio this spring. We worked with six independent brands. Next quarter, we plan to publish a case study.' },
  { title: 'AI Translator', desc: 'Explore common phrases in other languages.', icon: 'globe', tone: 'amber', prompt: 'Translate “Good morning, how are you?” into Spanish.' },
  { title: 'AI Study Assistant', desc: 'Break down ideas and build a better study routine.', icon: 'book', tone: 'green', prompt: 'Explain active recall and give me a simple exercise.' },
]
const quick = [
  { title: 'Write content', desc: 'Draft an email, article, or post', tool: tools[0] },
  { title: 'Generate code', desc: 'Build, debug, or explain code', tool: tools[1] },
  { title: 'Analyze documents', desc: 'Summarize and find key insights', tool: tools[3] },
  { title: 'Learn something new', desc: 'Explore a topic or get unstuck', tool: tools[5] },
]
type Message = { id: string; role: 'user' | 'assistant'; text: string; attachment?: string; image?: string; vote?: 'like' | 'dislike' }
type Thread = { id: string; title: string; messages: Message[]; tool?: Tool }
type Page = 'chat' | 'tools' | 'tool' | 'settings' | 'profile'
const seeds: Thread[] = [
  { id: 'launch', title: 'Product launch ideas', messages: [{ id: 'u1', role: 'user', text: 'What are some low-cost ways to launch a small design studio?' }, { id: 'a1', role: 'assistant', text: 'Start with one clear offer and a small audience you already know.\n\n- **Publish a short case study.** Show the problem, your approach, and the result.\n- **Invite five people to a walkthrough.** Ask what they would tell a friend about the offer.\n- **Share a behind-the-scenes post.** Give people a concrete reason to follow your work.' }] },
  { id: 'debug', title: 'Debug React component', messages: [{ id: 'u2', role: 'user', text: 'How do I update a React counter based on its previous value?' }, { id: 'a2', role: 'assistant', text: 'Use the **functional updater** when the next state depends on the previous state.\n\n```tsx\nconst [count, setCount] = useState(0)\nconst increment = () => setCount(previous => previous + 1)\n```\n\nReact queues the updater and passes it the latest pending value.' }] },
  { id: 'research', title: 'Summarize research notes', messages: [{ id: 'u3', role: 'user', text: 'Summarize these notes: users prefer a shorter onboarding flow, skip optional fields, and want visible progress.' }, { id: 'a3', role: 'assistant', text: '**Key finding:** Users want onboarding to feel shorter and more predictable.\n\n- Keep optional fields out of the main flow.\n- Show progress after each step.\n- Test whether completion rates improve with fewer required fields.' }] },
  { id: 'portfolio', title: 'Portfolio introduction', messages: [{ id: 'u4', role: 'user', text: 'Help me write a short introduction for my design portfolio.' }, { id: 'a4', role: 'assistant', text: 'Here’s a starting point you can make your own:\n\n**I’m Alex, a product designer who makes complex tools easier to use.** I work with small teams to turn early ideas into clear, usable products.' }] },
]

function Brand() {
  return <div className="flex items-center gap-3"><span className="grid size-9 place-items-center rounded-[11px] border border-[#a782ff] bg-gradient-to-br from-[#a274ff] to-[#7040dc] text-white shadow-[0_3px_18px_#8559f34a]"><Icon name="nexus" size={22}/></span><span className="font-display text-[19px] font-bold tracking-[.075em]">NEXUS <span className="text-accent">AI</span></span></div>
}

function Orb({ id }: { id: string }) {
  const loop = 'M110 18 C136 18 151 45 145 65 C140 84 131 95 148 102 C171 112 193 111 198 136 C203 161 181 181 157 176 C134 171 120 152 110 158 C100 152 86 171 63 176 C39 181 17 161 22 136 C27 111 49 112 72 102 C89 95 80 84 75 65 C69 45 84 18 110 18Z'
  return <svg aria-hidden="true" viewBox="0 0 220 208" className="h-full w-full overflow-visible">
    <defs>
      <linearGradient id={`${id}-g`} x1="5%" y1="5%" x2="95%" y2="85%"><stop stopColor="#f5d4ff"/><stop offset=".31" stopColor="#ba91ff"/><stop offset=".62" stopColor="#8756fc"/><stop offset="1" stopColor="#62deff"/></linearGradient>
      <radialGradient id={`${id}-r`}><stop stopColor="#7537f5" stopOpacity=".52"/><stop offset="1" stopColor="#7537f5" stopOpacity="0"/></radialGradient>
      <filter id={`${id}-b`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
    </defs>
    <circle cx="110" cy="101" r="99" fill={`url(#${id}-r)`}/>
    <g fill="none" transform="rotate(-14 110 101)">
      <path d={loop} stroke="#8556ff" strokeWidth="14" opacity=".67" filter={`url(#${id}-b)`}/>
      {Array.from({ length: 23 }, (_, i) => {
        const scale = .65 + i * .017
        return <path key={i} d={loop} transform={`translate(110 100) rotate(${(i - 11) * 1.8}) scale(${scale} ${1.14 - i * .016}) translate(-110 -100)`} stroke={`url(#${id}-g)`} strokeWidth={i % 6 === 0 ? 1.25 : .65} opacity={i % 6 === 0 ? .91 : .57}/>
      })}
    </g>
    <g fill="#d2c2ff"><circle cx="34" cy="67" r="1.5"/><circle cx="184" cy="51" r="1.1"/><circle cx="190" cy="106" r="1.7"/><circle cx="45" cy="181" r="1.1"/><circle cx="170" cy="185" r="1.4"/></g>
  </svg>
}

function Starfield() {
  return <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1000 410" preserveAspectRatio="xMidYMid slice">
    <defs><pattern id="dots" width="23" height="23" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".8" fill="#a892f4" opacity=".24"/></pattern><radialGradient id="fade"><stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity="0"/></radialGradient><mask id="field-mask"><rect width="1000" height="410" fill="url(#fade)"/></mask></defs>
    <rect width="1000" height="410" fill="url(#dots)" mask="url(#field-mask)"/>
    <g fill="none" stroke="#9a72f9" opacity=".18"><ellipse cx="500" cy="145" rx="285" ry="80" transform="rotate(-12 500 145)"/><ellipse cx="500" cy="145" rx="348" ry="102" transform="rotate(12 500 145)"/></g>
    {[[159,112],[250,73],[320,164],[705,65],[765,131],[851,182],[214,210],[666,193],[837,81]].map(([x,y],i) => <circle key={x} cx={x} cy={y} r={i % 3 === 0 ? 2 : 1.2} fill={i % 3 === 0 ? '#ae8cff' : '#6daecb'} opacity={i % 3 === 0 ? '.78' : '.6'}/>)}
    <path d="M296 108v12m-6-6h12m419 20v14m-7-7h14" stroke="#b094ff" opacity=".6"/>
  </svg>
}

function IconButton({ icon, label, onClick, active, className = '' }: { icon: string; label: string; onClick: () => void; active?: boolean; className?: string }) {
  return <button type="button" title={label} aria-label={label} aria-pressed={active} onClick={onClick} className={`${interactive} grid size-11 shrink-0 place-items-center rounded-lg ${active ? 'bg-violet-500/20 text-violet-300' : 'text-muted hover:bg-hover hover:text-ink'} ${className}`}><Icon name={icon} size={18}/></button>
}

function ToolIcon({ tool }: { tool: Tool }) {
  return <span className={`grid size-10 shrink-0 place-items-center rounded-[11px] ${tones[tool.tone]}`}><Icon name={tool.icon} size={19}/></span>
}

function Avatar({ name }: { name: string }) {
  return <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#7256a2] bg-gradient-to-br from-[#6b479e] to-[#352555] text-[13px] font-semibold text-white">{name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'A'}</span>
}

function DemoDialog({ title, children, onClose }: { title: string; children: ReactNode; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} aria-label={title} onClose={onClose} onClick={e => { if (e.target === e.currentTarget) ref.current?.close() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-auto rounded-2xl border border-edge bg-panel p-0 text-ink shadow-2xl backdrop:bg-black/65">
    <div className="p-5 sm:p-6"><div className="mb-4 flex items-center justify-between gap-2"><h2 className="font-display text-xl font-semibold">{title}</h2><IconButton icon="close" label="Close dialog" onClick={() => ref.current?.close()}/></div>{children}</div>
  </dialog>
}

function Auth({ onEnter }: { onEnter: (email: string, name?: string) => void }) {
  const [mode, setMode] = useState<'login' | 'signup' | 'reset'>('login')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [show, setShow] = useState(false)
  const [note, setNote] = useState('')
  const change = (next: typeof mode) => { setMode(next); setNote(''); setShow(false) }
  return <div className="grid min-h-dvh bg-base text-ink lg:grid-cols-2">
    <div className="flex flex-col px-6 py-7 sm:px-12 lg:px-16">
      <Brand/>
      <main className="mx-auto flex w-full max-w-[410px] flex-1 flex-col justify-center py-12">
        <span className="mb-4 self-start rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold tracking-widest text-violet-300">NEXUS WORKSPACE</span>
        <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{mode === 'login' ? 'Welcome back' : mode === 'signup' ? 'Create your account' : 'Reset password'}</h1>
        <p className="mt-3 mb-7 text-sm leading-6 text-muted">{mode === 'reset' ? 'Enter your email to preview the recovery flow.' : 'Your intelligent workspace is just one step away.'}</p>
        <form key={mode} className="grid gap-4" onSubmit={e => { e.preventDefault(); if (mode === 'reset') setNote('This is a demo. No reset email was sent.'); else onEnter(email, mode === 'signup' ? name : undefined) }}>
          {mode === 'signup' && <label className="grid gap-2 text-sm">Full name<input className={field} required value={name} onChange={e => setName(e.target.value)} placeholder="Alex Morgan" autoComplete="name"/></label>}
          <label className="grid gap-2 text-sm">Email address<input className={field} required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email"/></label>
          {mode !== 'reset' && <div><label htmlFor="auth-password" className="mb-2 block text-sm">Password</label><div className="relative"><input id="auth-password" className={`${field} pr-14`} required minLength={4} type={show ? 'text' : 'password'} placeholder="Enter a demo password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}/><div className="absolute top-0.5 right-1"><IconButton icon="eye" label={show ? 'Hide password' : 'Show password'} active={show} onClick={() => setShow(!show)}/></div></div></div>}
          {mode === 'login' && <div className="flex flex-wrap justify-between gap-x-3 text-sm"><label className="flex min-h-11 items-center gap-2 text-muted"><input type="checkbox" className="accent-violet-500"/> Remember me</label><button type="button" onClick={() => change('reset')} className="min-h-11 text-violet-300 hover:underline">Forgot password?</button></div>}
          <button className={primary}>{mode === 'login' ? 'Log in' : mode === 'signup' ? 'Create account' : 'Preview reset'}</button>
        </form>
        {mode !== 'reset' && <><div className="my-5 flex items-center gap-3 text-sm text-muted"><span className="h-px flex-1 bg-edge"/>or<span className="h-px flex-1 bg-edge"/></div><button className={secondary} onClick={() => setNote('Google sign-in is not connected in this demo. Use the form to preview the workspace.')}><span aria-hidden="true" className="font-bold text-[#8ab4f8]">G</span> Continue with Google</button></>}
        {note && <p role="status" className="mt-3 text-sm text-violet-300">{note}</p>}
        <p className="mt-4 text-center text-sm text-muted">{mode === 'login' ? 'New to Nexus? ' : ''}<button onClick={() => change(mode === 'login' ? 'signup' : 'login')} className="min-h-11 px-1 font-semibold text-violet-300 hover:underline">{mode === 'login' ? 'Create an account' : 'Back to login'}</button></p>
        <p className="mt-2 text-center text-sm text-muted">UI demo only · Use sample credentials.</p>
      </main>
    </div>
    <aside className="relative m-4 hidden min-h-[650px] flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#33274d] bg-[#151023] text-center lg:flex">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,#362064,transparent_67%)]"/><Starfield/>
      <div className="relative h-[310px] w-[min(75%,360px)]"><Orb id="auth-orb"/></div>
      <h2 className="relative mx-8 max-w-md font-display text-5xl font-semibold tracking-tight">A brighter way to think.</h2>
      <p className="relative mx-6 mt-5 max-w-xs text-base leading-7 text-[#c5b9da]">One workspace for ideas, answers, and whatever you’re making next.</p>
    </aside>
  </div>
}

function demoResponse(prompt: string, tool: Tool | undefined, fileText: string, variant: boolean, compact: boolean) {
  const p = prompt.toLowerCase()
  if (tool?.icon === 'image') return '**Your abstract preview**\n\nThis illustration is generated locally from the prompt. It’s a preview of the image tool, not a live AI result.'
  if (tool?.icon === 'file' || /summari[sz]|takeaway/.test(p)) {
    const source = fileText || prompt.split(/:\s+/).slice(1).join(': ')
    const sentences = source.match(/[^.!?\n]+[.!?]?/g)?.map(item => item.trim()).filter(Boolean).slice(0, variant ? 2 : 3) || []
    return sentences.length ? `**Key points from your text**\n\n${sentences.map(item => `- ${item}`).join('\n')}` : 'Paste the text after a colon or attach a plain-text document. This demo can pull out the first few sentences as a quick summary.'
  }
  if (tool?.icon === 'code' || /typescript|javascript|function|react|code\b/.test(p)) return variant
    ? '**Another approach**\n\nUse a `Map` if your keys aren’t strings or if insertion order matters.\n\n```ts\nconst groups = new Map<string, string[]>()\ngroups.set("design", ["wireframes", "prototype"])\nconsole.log(groups.get("design"))\n```'
    : '**TypeScript example**\n\nHere’s a reusable helper that groups items using a key you provide.\n\n```ts\nfunction groupBy<T>(items: T[], key: (item: T) => string) {\n  return items.reduce((groups, item) => {\n    (groups[key(item)] ??= []).push(item)\n    return groups\n  }, Object.create(null) as Record<string, T[]>)\n}\n```'
  if (tool?.icon === 'globe' || /translat/.test(p)) return /good morning/.test(p) ? (/french/.test(p) ? '**French:** Bonjour, comment allez-vous ?' : '**Spanish:** Buenos días, ¿cómo estás?') : 'Try a supported sample: **Translate “Good morning, how are you?” into Spanish or French.** This workspace preview does not connect to a translation model.'
  if (tool?.icon === 'write' || /draft|newsletter|write an email/.test(p)) return variant ? '**A more conversational draft**\n\nBig news: our design studio is open. We’re working with small teams who want to make useful things clearer and easier to use. If that sounds like you, we’d love to hear what you’re building.' : '**Subject: A new design studio, built for small teams**\n\nWe’re excited to introduce a studio focused on making digital products easier to use. From early sketches to polished interfaces, we help teams move from a good idea to a clear next step.\n\nHave something in mind? Reply and tell us what you’re working on.'
  if (tool?.icon === 'book' || /active recall/.test(p)) return '**Active recall** means retrieving an idea from memory instead of rereading it.\n\n- Read a short section, then close the material.\n- Write what you remember without checking.\n- Compare your answer and turn any gaps into practice questions.'
  return compact || variant ? 'This is a sample response. Try asking Nexus to **write content**, **generate code**, or **summarize text** for a guided example.' : 'I can show you how this workspace handles a few common tasks.\n\n- **Write content:** Try “Draft a newsletter announcing a design studio.”\n- **Generate code:** Try “Write a TypeScript function to group items by category.”\n- **Summarize text:** Paste your notes after “Summarize:”.\n\nThis preview uses local examples rather than a live AI model.'
}

function Inline({ text }: { text: string }) {
  return <>{text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => part.startsWith('**') && part.endsWith('**') ? <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong> : part.startsWith('`') && part.endsWith('`') ? <code key={i} className="rounded bg-hover px-1 text-violet-300">{part.slice(1, -1)}</code> : part)}</>
}

function Markdown({ text }: { text: string }) {
  return <div className="grid gap-3 break-words text-sm leading-7 text-ink">{text.split(/```/).map((part, i) => {
    if (i % 2) {
      const split = part.indexOf('\n')
      const lang = split >= 0 ? part.slice(0, split) : ''
      const code = (split >= 0 ? part.slice(split + 1) : part).trimEnd()
      return <div key={i} className="min-w-0 overflow-hidden rounded-xl border border-edge bg-base"><div className="border-b border-edge bg-panel px-4 py-1.5 font-mono text-xs text-muted">{lang || 'text'}</div><pre className="overflow-x-auto p-4 font-mono leading-6"><code>{code.split(/("(?:[^"\\]|\\.)*"|\b(?:const|let|function|return|new|as|type|null|console)\b)/g).map((token, j) => <span key={j} className={j % 2 ? token.startsWith('"') ? 'text-[#91e4c6]' : 'text-[#c5a5ff]' : ''}>{token}</span>)}</code></pre></div>
    }
    return part.trim().split(/\n\s*\n/).filter(Boolean).map((block, j) => {
      const lines = block.split('\n')
      if (lines.every(line => line.startsWith('- '))) return <ul key={`${i}-${j}`} className="list-disc pl-5">{lines.map((line, k) => <li key={k}><Inline text={line.slice(2)}/></li>)}</ul>
      if (/^#{1,3} /.test(block)) return <h3 key={`${i}-${j}`} className="font-display text-lg font-semibold"><Inline text={block.replace(/^#+ /, '')}/></h3>
      return <p key={`${i}-${j}`} className="whitespace-pre-line"><Inline text={block}/></p>
    })
  })}</div>
}

function PreviewImage({ prompt }: { prompt: string }) {
  let hash = 0
  for (const char of prompt) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return <svg role="img" aria-label="Abstract artwork preview based on your prompt" viewBox="0 0 560 235" className="mt-3 w-full max-w-md rounded-xl border border-edge bg-[#131321]" style={{ filter: `hue-rotate(${hash % 360}deg)` }}><g transform="translate(170 12)"><Orb id={`preview-${hash}`}/></g><path d="M40 185 Q260 -20 520 120 M30 150 Q290 250 530 55" fill="none" stroke="#aa8aff" opacity=".4"/></svg>
}

type Preferences = { theme: 'dark' | 'light' | 'system'; language: string; notifications: boolean; history: boolean }
type SpeechResult = { results: ArrayLike<ArrayLike<{ transcript: string }>> }
type SpeechInput = { lang: string; onresult: ((event: SpeechResult) => void) | null; onend: (() => void) | null; onerror: (() => void) | null; start: () => void; stop: () => void }

export default function App() {
  const [threads, setThreads] = useState<Thread[]>(() => {
  try {
    const saved = localStorage.getItem('nexus-chat-history')
    return saved ? JSON.parse(saved) : seeds
  } catch {
    return seeds
  }
})
useEffect(() => {
  localStorage.setItem('nexus-chat-history', JSON.stringify(threads))
}, [threads])
  const [page, setPage] = useState<Page>('chat')
  const [active, setActive] = useState<string | null>(null)
  const [selectedTool, setSelectedTool] = useState<Tool | undefined>()
  const [sidebar, setSidebar] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [modelMenu, setModelMenu] = useState(false)
  const [model, setModel] = useState('Nexus 1.0')
  const [auth, setAuth] = useState(false)
  const [profile, setProfile] = useState({ name: 'Alex Morgan', email: 'alex@example.com' })
  const [profileOpen, setProfileOpen] = useState(false)
  const [clearOpen, setClearOpen] = useState(false)
  const [prefs, setPrefs] = useState<Preferences>({ theme: 'dark', language: 'en-US', notifications: true, history: true })
  const [draft, setDraft] = useState('')
  const [attachment, setAttachment] = useState<{ name: string; text: string } | null>(null)
  const [pending, setPending] = useState<{ thread: string; message: Message } | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const [listening, setListening] = useState(false)
  const textarea = useRef<HTMLTextAreaElement>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const bottom = useRef<HTMLDivElement>(null)
  const pronunciation = useRef<SpeechInput | null>(null)
  const attachmentToken = useRef(0)
  const fileTexts = useRef<Record<string, string>>({})
  const thread = threads.find(t => t.id === active)
  const visibleThreads = threads.filter(t => t.title.toLowerCase().includes(search.trim().toLowerCase()))

  useEffect(() => {
    if (!pending) return
    const timer = window.setTimeout(() => {
      setThreads(items => items.map(t => t.id === pending.thread ? { ...t, messages: [...t.messages, pending.message] } : t))
      setPending(null)
    }, 850)
    return () => window.clearTimeout(timer)
  }, [pending])
  useEffect(() => { if (page === 'chat' && thread) bottom.current?.scrollIntoView({ block: 'end' }) }, [page, active, thread?.messages.length, pending])

  const resetDraft = () => { attachmentToken.current++; setDraft(''); setAttachment(null); setAnnouncement(''); pronunciation.current?.stop() }
  const navigate = (next: Page) => { setPage(next); setSidebar(false); setSearchOpen(false); setModelMenu(false) }
  const newChat = () => { setActive(null); setSelectedTool(undefined); resetDraft(); navigate('chat') }
  const openThread = (item: Thread) => { setActive(item.id); setSelectedTool(item.tool); resetDraft(); navigate('chat') }
  const openTool = (tool: Tool) => { setSelectedTool(tool); setActive(null); resetDraft(); navigate('tool') }
  const tell = (text: string) => setAnnouncement(text)
  const chooseQuick = (tool: Tool) => { setSelectedTool(tool); setDraft(tool.prompt); textarea.current?.focus() }
  const reply = async (
  id: string,
  text: string,
  tool: Tool | undefined,
  fileText = '',
  variant = false
) => {
  try {
   const response = await fetch('https://nexus-ai-backend-dutt.onrender.com/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: text
      }),
    })

    if (!response.ok) {
      throw new Error('AI response failed')
    }

    const data = await response.json()

    setPending({
      thread: id,
      message: {
        id: crypto.randomUUID(),
        role: 'assistant',
        text: data.reply
      }
    })

  } catch (error) {
    console.error('Gemini Error:', error)

    setPending({
      thread: id,
      message: {
        id: crypto.randomUUID(),
        role: 'assistant',
        text: 'Sorry, something went wrong. Please try again.'
      }
    })
  }
}
  const send = (e: FormEvent) => {
    e.preventDefault()
    if ((!draft.trim() && !attachment) || pending) return
    const text = draft.trim() || 'Summarize the attached document.'
    const id = active || crypto.randomUUID()
    const item: Message = { id: crypto.randomUUID(), role: 'user', text, attachment: attachment?.name }
    if (attachment) fileTexts.current[item.id] = attachment.text
    if (active) setThreads(items => items.map(t => t.id === id ? { ...t, messages: [...t.messages, item] } : t))
    else {
      setThreads(items => [{ id, title: text.length > 31 ? `${text.slice(0, 30)}…` : text, messages: [item], tool: selectedTool }, ...items])
      setActive(id)
    }
    reply(id, text, selectedTool, attachment?.text)
    resetDraft()
    navigate('chat')
  }
  const upload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 2_000_000 || !/\.(txt|md|csv|json)$/i.test(file.name)) { tell('Select a TXT, MD, CSV, or JSON file under 2 MB.'); return }
    const token = ++attachmentToken.current
    try {
      const text = await file.text()
      if (token === attachmentToken.current) { setAttachment({ name: file.name, text }); tell('Document attached.') }
    } catch { if (token === attachmentToken.current) tell('This file could not be read.') }
  }
  const voice = () => {
    if (listening) { pronunciation.current?.stop(); return }
    const speech = window as Window & { SpeechRecognition?: new () => SpeechInput; webkitSpeechRecognition?: new () => SpeechInput }
    const Recognition = speech.SpeechRecognition || speech.webkitSpeechRecognition
    if (!Recognition) { tell('Voice input is not available in this browser.'); return }
    const recognition = new Recognition()
    pronunciation.current = recognition
    recognition.lang = prefs.language
    recognition.onresult = event => { setDraft(previous => `${previous}${previous ? ' ' : ''}${event.results[0][0].transcript}`); textarea.current?.focus() }
    recognition.onerror = () => { tell('Voice input could not start or microphone access was denied.'); setListening(false) }
    recognition.onend = () => setListening(false)
    try { recognition.start(); setListening(true); tell('Listening for your prompt…') } catch { tell('Voice input could not start.') }
  }
  const regenerate = (message: Message) => {
    if (!thread || pending || thread.messages.at(-1)?.id !== message.id) return
    const previous = thread.messages.at(-2)
    if (!previous) return
    setThreads(items => items.map(t => t.id === thread.id ? { ...t, messages: t.messages.slice(0, -1) } : t))
    reply(thread.id, previous.text, thread.tool, fileTexts.current[previous.id], true)
  }
  const vote = (message: Message, value: 'like' | 'dislike') => setThreads(items => items.map(t => t.id === active ? { ...t, messages: t.messages.map(m => m.id === message.id ? { ...m, vote: m.vote === value ? undefined : value } : m) } : t))
  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); tell('Response copied to your clipboard.') } catch { tell('Copy is unavailable. You can select the response text manually.') }
  }
  const logout = () => { resetDraft(); setAuth(true); setActive(null); setSelectedTool(undefined); setThreads(seeds); setPending(null); fileTexts.current = {}; setPrefs({ theme: 'dark', language: 'en-US', notifications: true, history: true }); navigate('chat') }
  const setPref = <K extends keyof Preferences>(key: K, value: Preferences[K]) => setPrefs(old => ({ ...old, [key]: value }))

  if (auth) return <Auth onEnter={(email, name) => { setProfile({ email, name: name || (email === profile.email ? profile.name : email.split('@')[0]) }); setAuth(false) }}/>

  const composer = <div className="mx-auto w-full max-w-[1080px]">
    <div role="status" className={announcement ? 'mb-2 text-sm text-accent' : 'sr-only'}>{announcement}</div>
    <form onSubmit={send} className="rounded-[19px] border border-[#4a3c67] bg-panel p-3 shadow-[0_0_34px_#7843ed14] focus-within:border-violet-500 sm:px-4">
      {attachment && <div className="mb-1 inline-flex max-w-full items-center gap-2 rounded-xl bg-hover pl-3 text-sm"><Icon name="file" size={16}/><span className="truncate">{attachment.name}</span><IconButton icon="close" label="Remove attachment" onClick={() => { attachmentToken.current++; setAttachment(null); tell('Document removed.') }}/></div>}
      <textarea ref={textarea} aria-label="Message Nexus" rows={1} value={draft} onChange={e => { setDraft(e.target.value); if (announcement) tell('') }} onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); e.currentTarget.form?.requestSubmit() } }} placeholder={page === 'tool' ? `Ask ${selectedTool?.title ?? 'Nexus'}…` : 'Ask Nexus anything...'} className="block min-h-11 max-h-32 w-full resize-none rounded-lg bg-transparent px-1.5 pt-2.5 pb-2 text-[15px] leading-6 text-ink placeholder:text-muted focus-visible:outline-none [field-sizing:content]"/>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1"><input ref={fileInput} type="file" accept=".txt,.md,.csv,.json" onChange={upload} className="hidden"/><IconButton icon="clip" label="Attach a text document" onClick={() => fileInput.current?.click()}/><IconButton icon="mic" label={listening ? 'Stop voice input' : 'Use voice input'} active={listening} onClick={voice}/>{selectedTool && <span className="truncate rounded-md border border-edge px-2 py-1 text-xs text-muted">{selectedTool.title}</span>}</div>
        <button type="submit" aria-label="Send message" title="Send message" disabled={!!pending || (!draft.trim() && !attachment)} className={`${primary} size-11 shrink-0 rounded-[11px] px-0 shadow-[0_3px_14px_#8053ec45] disabled:bg-[#6941c6]`}><Icon name="send" size={20}/></button>
      </div>
    </form>
    <p className="mt-3 text-center text-sm leading-5 text-muted">Nexus AI is in demo mode. Always verify important information.</p>
  </div>

  return <div data-theme={prefs.theme} className="flex h-dvh min-w-0 overflow-hidden bg-base text-ink">
    {sidebar && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-black/65 lg:hidden" onClick={() => setSidebar(false)}/>}
    <aside aria-label="Workspace navigation" className={`${sidebar ? 'flex' : 'hidden'} fixed inset-y-0 left-0 z-40 w-[min(284px,calc(100vw-42px))] flex-col border-r border-edge bg-sidebar px-[17px] lg:static lg:flex lg:w-[253px] lg:shrink-0 xl:w-[263px]`}>
      <div className="flex min-h-[76px] items-center justify-between pl-2"><Brand/><div className="lg:hidden"><IconButton icon="close" label="Close menu" onClick={() => setSidebar(false)}/></div></div>
      <div className="grid gap-2 pt-2">
        <button onClick={newChat} className={`${primary} justify-start border border-[#a782ff]/60 bg-gradient-to-r from-[#8050ee] to-[#7144d5] px-3.5 shadow-[0_5px_20px_#7643df2d] hover:brightness-110`}><Icon name="plus" size={19}/>New chat</button>
        <button onClick={() => { setSearch(''); setSearchOpen(true) }} className={`${secondary} justify-start bg-transparent px-3.5 text-muted`}><Icon name="search" size={18}/>Search conversations</button>
      </div>
      <section className="mt-7 min-h-0 flex-1 overflow-auto" aria-label="Recent chats">
        <h2 className="mb-2 px-3 text-xs font-semibold tracking-[.15em] text-muted uppercase">Recent chats</h2>
        {prefs.history && threads.length > 0 ? threads.map(item => <button key={item.id} aria-current={page === 'chat' && active === item.id ? 'page' : undefined} onClick={() => openThread(item)} className={`${interactive} flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm hover:bg-hover ${page === 'chat' && active === item.id ? 'bg-hover text-ink' : 'text-muted'}`}><Icon name="chat" size={17}/><span className="truncate">{item.title}</span></button>) : <p className="px-3 py-2 text-sm text-muted">{prefs.history ? 'No recent chats yet.' : 'Chat history is hidden.'}</p>}
      </section>
      <div className="border-t border-edge pt-4">
        <h2 className="mb-2 px-3 text-xs font-semibold tracking-[.15em] text-muted uppercase">Workspace</h2>
        {[{ title: 'Explore AI tools', icon: 'grid', next: 'tools' as const }, { title: 'Settings', icon: 'settings', next: 'settings' as const }].map(item => <button key={item.next} aria-current={page === item.next || (page === 'tool' && item.next === 'tools') ? 'page' : undefined} onClick={() => navigate(item.next)} className={`${interactive} flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm text-muted hover:bg-hover hover:text-ink aria-[current=page]:bg-hover aria-[current=page]:text-ink`}><Icon name={item.icon} size={19}/>{item.title}</button>)}
      </div>
      <button aria-label="Open user profile" onClick={() => navigate('profile')} className={`${interactive} mt-3 mb-4 flex min-h-[66px] w-full items-center gap-3 rounded-xl border border-edge bg-panel px-2.5 text-left hover:bg-hover`}><Avatar name={profile.name}/><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{profile.name}</span><span className="block truncate text-xs text-muted">Personal workspace</span></span><Icon name="right" size={15} className="text-muted"/></button>
    </aside>

    <div className="flex min-w-0 flex-1 flex-col">
      <header className="z-10 flex min-h-[69px] shrink-0 items-center justify-between gap-2 border-b border-edge bg-base px-4 sm:px-7 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 text-sm sm:gap-3">
          <div className="-ml-2 lg:hidden"><IconButton icon="menu" label="Open navigation" active={sidebar} onClick={() => setSidebar(true)}/></div>
          <Icon name="grid" size={17} className="hidden text-muted sm:block"/><span className="hidden text-muted sm:inline">Workspace</span><Icon name="right" size={13} className="hidden text-muted sm:block"/>
          <span className="truncate font-semibold">{page === 'chat' ? thread?.title || 'Chat' : page === 'tool' ? selectedTool?.title : page === 'tools' ? 'AI Tools' : page === 'profile' ? 'Profile' : 'Settings'}</span>
        </div>
        <div className="relative shrink-0">
          <button aria-expanded={modelMenu} aria-controls="model-options" onClick={() => setModelMenu(!modelMenu)} className={`${secondary} min-h-11 gap-2 px-3`}><Icon name="nexus" size={16} className="text-[#a782ff]"/>{model}<Icon name="down" size={14} className="text-muted"/></button>
          {modelMenu && <div id="model-options" onKeyDown={e => { if (e.key === 'Escape') { setModelMenu(false); (e.currentTarget.previousElementSibling as HTMLButtonElement)?.focus() } }} className="absolute top-full right-0 z-20 mt-2 w-48 rounded-xl border border-edge bg-panel p-1 shadow-xl">
            {['Nexus 1.0', 'Nexus Lite'].map(value => <button key={value} aria-pressed={value === model} onClick={e => { const trigger = e.currentTarget.parentElement?.previousElementSibling as HTMLButtonElement; setModel(value); setModelMenu(false); trigger?.focus() }} className="flex min-h-11 w-full items-center justify-between rounded-lg px-3 text-sm hover:bg-hover">{value}{value === model && <Icon name="check" size={16} className="text-violet-400"/>}</button>)}
          </div>}
        </div>
      </header>
      {page === 'chat' && !thread && <main className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-7 sm:py-7 lg:px-8 xl:[@media(max-height:820px)]:py-4">
        <div className="mx-auto flex min-h-full max-w-[1080px] flex-col">
          <section className="relative isolate flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-[24px] border border-[#382a50] bg-[#13101e] px-4 py-6 text-center text-white sm:min-h-[377px] xl:[@media(max-height:820px)]:min-h-[306px] xl:[@media(max-height:820px)]:py-4">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_24%,#302056_0%,#1c142e_40%,#12101c_77%)]"/><div className="absolute inset-0 -z-10"><Starfield/></div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#573c83] bg-[#2b1b43] px-3 py-1.5 text-xs font-semibold tracking-[.14em] text-[#e0ccff] uppercase"><span className="size-1.5 rounded-full bg-[#c595ff] shadow-[0_0_9px_#c595ff]"/> Your AI workspace</div>
            <div className="relative mt-1 h-[124px] w-[146px] sm:h-[144px] sm:w-[172px] xl:[@media(max-height:820px)]:h-[115px]"><Orb id="hero-orb"/></div>
            <h1 className="font-display text-[clamp(2rem,4.25vw,3.35rem)] leading-[1.07] font-semibold tracking-[-.057em]">Hello! What can I help you<br className="hidden sm:block"/> <span className="bg-gradient-to-r from-[#cfaaff] via-[#a992ff] to-[#85dcf7] bg-clip-text text-transparent">with today?</span></h1>
            <p className="mt-4 text-sm text-[#c9bedb] sm:text-base">Your intelligent AI assistant is ready.</p>
          </section>
          <section aria-labelledby="quick-heading" className="mt-5 sm:mt-6 xl:[@media(max-height:820px)]:mt-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3"><h2 id="quick-heading" className="font-display text-lg font-semibold tracking-tight">Quick starts</h2><button onClick={() => navigate('tools')} className={`${interactive} flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-medium text-accent hover:underline`}>Explore all tools <Icon name="diagonal" size={15}/></button></div>
            <div className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:gap-3 xl:grid-cols-4">
              {quick.map(({ title, desc, tool }) => <button key={title} onClick={() => chooseQuick(tool)} className={`${interactive} group relative min-w-0 rounded-[15px] border border-edge bg-panel p-3.5 text-left hover:border-violet-500/70 hover:bg-hover sm:p-4`}>
                <ToolIcon tool={tool}/><Icon name="diagonal" size={16} className="absolute top-4 right-4 text-muted transition-colors group-hover:text-accent"/>
                <span className="mt-3 block text-sm font-semibold">{title}</span><span className="mt-1 block text-sm leading-5 text-muted">{desc}</span>
              </button>)}
            </div>
          </section>
          <div className="mt-auto pt-6 sm:pt-7 xl:[@media(max-height:820px)]:pt-4">{composer}</div>
        </div>
      </main>}
      {page === 'chat' && thread && <main className="flex min-h-0 flex-1 flex-col">
        <div className="min-h-0 flex-1 overflow-y-auto px-4 sm:px-7">
          <div className="mx-auto grid w-full max-w-[880px] gap-7 py-7 sm:py-12" aria-label="Conversation" aria-live="polite">
            {thread.messages.map(message => message.role === 'user' ? <div key={message.id} className="flex justify-end"><div className="max-w-[90%] rounded-2xl rounded-br-md border border-violet-500/30 bg-hover px-4 py-3 text-sm leading-6 break-words whitespace-pre-wrap sm:max-w-[76%]">{message.text}{message.attachment && <span className="mt-2 flex items-center gap-2 text-accent"><Icon name="file" size={16}/>{message.attachment}</span>}</div></div> : <article key={message.id} className="flex min-w-0 items-start gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-[11px] border border-violet-500/50 bg-[#25183f] text-[#d4b5ff]"><Icon name="nexus" size={21}/></span>
              <div className="min-w-0 flex-1"><h2 className="mb-2 text-sm font-semibold">Nexus AI</h2><Markdown text={message.text}/>{message.image && <PreviewImage prompt={message.image}/>}<div className="-ml-2 mt-1 flex flex-wrap"><IconButton icon="copy" label="Copy response" onClick={() => void copy(message.text)}/>{thread.messages.at(-1)?.id === message.id && <IconButton icon="refresh" label="Regenerate response" onClick={() => regenerate(message)}/>}<IconButton icon="like" label="Like response" active={message.vote === 'like'} onClick={() => vote(message, 'like')}/><IconButton icon="dislike" label="Dislike response" active={message.vote === 'dislike'} onClick={() => vote(message, 'dislike')}/></div></div>
            </article>)}
            {pending?.thread === thread.id && <div role="status" className="flex items-center gap-3 text-sm text-muted"><span className="grid size-9 place-items-center rounded-[11px] bg-[#25183f] text-[#d4b5ff]"><Icon name="nexus" size={21}/></span><span className="flex gap-1" aria-hidden="true">{[0, 1, 2].map(i => <span key={i} style={{ animationDelay: `${i * 130}ms` }} className="size-1.5 animate-bounce rounded-full bg-violet-400"/>)}</span>Nexus is typing</div>}
            <div ref={bottom}/>
          </div>
        </div>
        <div className="shrink-0 border-t border-edge bg-base px-4 pt-3 pb-4 sm:px-7">{composer}</div>
      </main>}
      {page !== 'chat' && <main className="min-h-0 flex-1 overflow-y-auto px-4 py-7 sm:px-8 sm:py-11">
        <div className="mx-auto max-w-[1080px]">
          {page === 'tools' && <><PageIntro eyebrow="WORKSPACE / TOOLS" title="Explore AI tools" description="Purpose-built tools for writing, creating, and learning."/>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{tools.map(tool => <article key={tool.title} className="flex flex-col items-start rounded-2xl border border-edge bg-panel p-5 transition-colors hover:border-violet-500/60 sm:p-6"><ToolIcon tool={tool}/><h2 className="mt-4 font-display text-xl font-semibold">{tool.title}</h2><p className="mt-2 mb-5 flex-1 text-sm leading-6 text-muted">{tool.desc}</p><button onClick={() => openTool(tool)} className={secondary} aria-label={`Open ${tool.title}`}>Open tool <Icon name="diagonal" size={15}/></button></article>)}</div></>}
          {page === 'tool' && selectedTool && <><button onClick={() => navigate('tools')} className="mb-3 flex min-h-11 items-center gap-2 rounded-lg text-sm text-accent hover:underline"><Icon name="left" size={16}/> All tools</button><PageIntro eyebrow="NEXUS TOOLKIT" title={selectedTool.title} description={selectedTool.desc}/><div className="mb-5 rounded-2xl border border-edge bg-panel p-5"><ToolIcon tool={selectedTool}/><p className="mt-3 text-sm text-muted">Try an example, or enter your own prompt below.</p><button onClick={() => chooseQuick(selectedTool)} className={`${secondary} mt-3 h-auto max-w-full justify-start py-2.5 text-left`}>{selectedTool.prompt}</button></div>{composer}</>}
          {page === 'profile' && <><PageIntro eyebrow="WORKSPACE / ACCOUNT" title="Your profile" description="Manage your personal information and preferences."/>
            <div className="grid gap-4 lg:grid-cols-2">
              <Panel title="Personal information"><div className="flex min-w-0 flex-wrap items-center gap-4"><Avatar name={profile.name}/><div className="min-w-0 flex-1 break-words"><p className="font-semibold">{profile.name}</p><p className="mt-1 text-sm text-muted">{profile.email}</p></div><button className={secondary} onClick={() => setProfileOpen(true)}>Edit profile</button></div></Panel>
              <Panel title="Account settings"><p className="mb-4 text-sm leading-6 text-muted">You’re using a demo workspace. No account is stored.</p><button className={secondary} onClick={() => navigate('settings')}><Icon name="settings" size={17}/> Open settings</button></Panel>
              <Panel title="Theme settings"><ThemeSelect theme={prefs.theme} onChange={value => setPref('theme', value)}/></Panel>
              <Panel title="Notification preferences"><Toggle label="In-app notifications" description="Show a confirmation when preferences are updated." value={prefs.notifications} onChange={value => setPref('notifications', value)}/></Panel>
            </div><button className={`${secondary} mt-5 !text-[#f285a4]`} onClick={logout}><Icon name="logout" size={18}/> Log out</button></>}
          {page === 'settings' && <><PageIntro eyebrow="WORKSPACE / PREFERENCES" title="Settings" description="Make Nexus work the way you do. Changes apply to this session."/>
            <div className="grid gap-4 lg:grid-cols-2">
              <Panel title="General settings"><label className="grid gap-2 text-sm font-medium">Voice input language<select value={prefs.language} onChange={e => { setPref('language', e.target.value); tell('Language preference updated.') }} className={field}><option value="en-US">English (US)</option><option value="en-GB">English (UK)</option><option value="es-ES">Español</option><option value="fr-FR">Français</option></select></label></Panel>
              <Panel title="Appearance settings"><ThemeSelect theme={prefs.theme} onChange={value => { setPref('theme', value); tell('Appearance preference updated.') }}/></Panel>
              <Panel title="Privacy settings"><div className="flex items-start gap-3 text-sm leading-6 text-muted"><Icon name="shield" className="mt-0.5 text-accent"/><p>Chats and preferences stay in this session. Text attachments are read locally. Voice input may use your browser’s speech service.</p></div></Panel>
              <Panel title="Chat history management"><Toggle label="Show chat history" description="Show recent chats in navigation and conversation search." value={prefs.history} onChange={value => { setPref('history', value); tell(value ? 'Chat history is visible.' : 'Chat history is hidden.') }}/><button className={`${secondary} mt-4 !text-[#f285a4]`} onClick={() => setClearOpen(true)}>Clear all chats</button></Panel>
            </div>
            {prefs.notifications && announcement && <p role="status" className="mt-4 text-sm text-accent">{announcement}</p>}</>}
        </div>
      </main>}
    </div>
    {searchOpen && <DemoDialog title="Search conversations" onClose={() => setSearchOpen(false)}><label className="sr-only" htmlFor="search-chats">Search chat titles</label><input id="search-chats" autoFocus className={field} value={search} onChange={e => setSearch(e.target.value)} placeholder="Search chat titles…"/><div className="mt-3 grid gap-1">{prefs.history && visibleThreads.length ? visibleThreads.map(item => <button key={item.id} onClick={() => openThread(item)} className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-left text-sm hover:bg-hover"><Icon name="chat" size={17}/>{item.title}</button>) : <p className="px-2 py-3 text-sm text-muted">{prefs.history ? 'No conversations found.' : 'Conversation history is hidden in Settings.'}</p>}</div></DemoDialog>}
    {profileOpen && <DemoDialog title="Edit profile" onClose={() => setProfileOpen(false)}><form className="grid gap-4" onSubmit={e => { e.preventDefault(); const form = new FormData(e.currentTarget); const name = String(form.get('name')).trim(); if (!name) { const input = e.currentTarget.elements.namedItem('name') as HTMLInputElement; input.setCustomValidity('Enter a name.'); input.reportValidity(); return } setProfile({ name, email: String(form.get('email')).trim() }); setProfileOpen(false) }}><label className="grid gap-2 text-sm">Name<input className={field} name="name" defaultValue={profile.name} required maxLength={52} onInput={e => e.currentTarget.setCustomValidity('')}/></label><label className="grid gap-2 text-sm">Email address<input className={field} type="email" name="email" defaultValue={profile.email} required/></label><button className={primary}>Save changes</button></form></DemoDialog>}
    {clearOpen && <DemoDialog title="Clear all chats?" onClose={() => setClearOpen(false)}><p className="text-sm leading-6 text-muted">This removes every conversation in the current session.</p><div className="mt-5 flex flex-wrap justify-end gap-2"><button className={secondary} onClick={() => setClearOpen(false)}>Cancel</button><button className={primary} onClick={() => { setThreads([]); setActive(null); setPending(null); fileTexts.current = {}; setClearOpen(false); tell('All chats were cleared.') }}>Clear chats</button></div></DemoDialog>}
  </div>
}

function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="mb-6 overflow-hidden rounded-[24px] border border-edge bg-panel px-5 py-7 sm:mb-8 sm:px-8 sm:py-9 [background-image:radial-gradient(ellipse_at_100%_0%,#8b5cf62b,transparent_65%)]"><p className="mb-3 text-xs font-semibold tracking-[.16em] text-accent">{eyebrow}</p><h1 className="font-display text-3xl font-semibold tracking-[-.04em] sm:text-5xl">{title}</h1><p className="mt-3 text-sm leading-6 text-muted sm:text-base">{description}</p></div>
}

function Panel({ title, children }: { title: string; children: ReactNode }) {
  return <section className="min-w-0 rounded-2xl border border-edge bg-panel p-5 sm:p-6"><h2 className="mb-4 font-display text-lg font-semibold">{title}</h2>{children}</section>
}

function ThemeSelect({ theme, onChange }: { theme: Preferences['theme']; onChange: (value: Preferences['theme']) => void }) {
  return <label className="grid gap-2 text-sm font-medium">Color theme<select value={theme} onChange={e => onChange(e.target.value as Preferences['theme'])} className={field}><option value="dark">Dark</option><option value="light">Light</option><option value="system">Use system setting</option></select></label>
}

function Toggle({ label, description, value, onChange }: { label: string; description: string; value: boolean; onChange: (value: boolean) => void }) {
  return <button type="button" role="switch" aria-checked={value} aria-label={label} onClick={() => onChange(!value)} className="flex min-h-11 w-full items-center justify-between gap-4 rounded-lg text-left"><span><span className="block text-sm font-semibold">{label}</span><span className="mt-1 block text-sm leading-5 text-muted">{description}</span></span><span className={`flex h-6 w-11 shrink-0 items-center rounded-full border px-0.5 ${value ? 'justify-end border-[#956beb] bg-[#7950dc]' : 'justify-start border-edge bg-hover'}`}><span className="size-[18px] rounded-full bg-white"/></span></button>
}
