"use client";

import { useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, Bell, CalendarDays, Check, ChevronDown, CircleHelp,
  ClipboardCheck, Command, Compass, Gauge, Globe2, Inbox, LayoutDashboard,
  ListTodo, Menu, MessageSquare, MoreHorizontal, Plus, Search, Settings,
  ShoppingBag, Sparkles, Users, Workflow, X, Zap, SlidersHorizontal,
  Store, ChartNoAxesCombined, Package, ShieldCheck, Rocket, Filter
} from "lucide-react";

type Tab = "Overview" | "Customers" | "Bookings" | "Tasks" | "Marketplace" | "Messages" | "Automations" | "Analytics" | "Settings";
type Customer = { id: string; name: string; email: string; company: string; phone: string };
type Task = { id: string; title: string; due: string; priority: string; done: boolean };
type Booking = { id: string; title: string; customer: string; date: string; time: string; status: string };
type Listing = { id: string; title: string; category: string; price: string; description: string };
type Automation = { id: string; name: string; trigger: string; action: string; enabled: boolean };

const nav: { name: Tab; icon: any; group: string }[] = [
  { name: "Overview", icon: LayoutDashboard, group: "WORKSPACE" },
  { name: "Customers", icon: Users, group: "WORKSPACE" },
  { name: "Bookings", icon: CalendarDays, group: "WORKSPACE" },
  { name: "Tasks", icon: ListTodo, group: "WORKSPACE" },
  { name: "Messages", icon: Inbox, group: "WORKSPACE" },
  { name: "Marketplace", icon: Store, group: "GROWTH" },
  { name: "Automations", icon: Workflow, group: "GROWTH" },
  { name: "Analytics", icon: ChartNoAxesCombined, group: "GROWTH" },
  { name: "Settings", icon: Settings, group: "PREFERENCES" }
];

const blankCustomer = { name: "", email: "", company: "", phone: "" };
const blankTask = { title: "", due: "", priority: "Normal" };
const blankBooking = { title: "", customer: "", date: "", time: "", status: "Confirmed" };
const blankListing = { title: "", category: "", price: "", description: "" };
const blankAutomation = { name: "", trigger: "When a new customer is added", action: "Create a follow-up task" };

export default function Home() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [listings, setListings] = useState<Listing[]>([]);
  const [automations, setAutomations] = useState<Automation[]>([]);
  const [modal, setModal] = useState<"customer" | "task" | "booking" | "listing" | "automation" | null>(null);
  const [customerForm, setCustomerForm] = useState(blankCustomer);
  const [taskForm, setTaskForm] = useState(blankTask);
  const [bookingForm, setBookingForm] = useState(blankBooking);
  const [listingForm, setListingForm] = useState(blankListing);
  const [automationForm, setAutomationForm] = useState(blankAutomation);
  const [notice, setNotice] = useState("");

  const totalItems = customers.length + tasks.length + bookings.length + listings.length;
  const filteredCustomers = useMemo(() => customers.filter(c => `${c.name} ${c.email} ${c.company}`.toLowerCase().includes(search.toLowerCase())), [customers, search]);
  const filteredTasks = useMemo(() => tasks.filter(t => t.title.toLowerCase().includes(search.toLowerCase())), [tasks, search]);

  function announce(message: string) { setNotice(message); window.setTimeout(() => setNotice(""), 2800); }
  function createCustomer(e: React.FormEvent) {
    e.preventDefault();
    if (!customerForm.name.trim() || !customerForm.email.trim()) return;
    setCustomers(old => [{ ...customerForm, id: crypto.randomUUID() }, ...old]);
    setCustomerForm(blankCustomer); setModal(null); announce("Customer added to this session.");
  }
  function createTask(e: React.FormEvent) {
    e.preventDefault();
    if (!taskForm.title.trim()) return;
    setTasks(old => [{ ...taskForm, id: crypto.randomUUID(), done: false }, ...old]);
    setTaskForm(blankTask); setModal(null); announce("Task created.");
  }
  function createBooking(e: React.FormEvent) {
    e.preventDefault();
    if (!bookingForm.title.trim() || !bookingForm.date) return;
    setBookings(old => [{ ...bookingForm, id: crypto.randomUUID() }, ...old]);
    setBookingForm(blankBooking); setModal(null); announce("Booking added.");
  }
  function createListing(e: React.FormEvent) {
    e.preventDefault();
    if (!listingForm.title.trim()) return;
    setListings(old => [{ ...listingForm, id: crypto.randomUUID() }, ...old]);
    setListingForm(blankListing); setModal(null); announce("Listing created as a draft in this session.");
  }
  function createAutomation(e: React.FormEvent) {
    e.preventDefault();
    if (!automationForm.name.trim()) return;
    setAutomations(old => [{ ...automationForm, id: crypto.randomUUID(), enabled: false }, ...old]);
    setAutomationForm(blankAutomation); setModal(null); announce("Automation saved in the off state.");
  }
  function openCreate(kind: "customer" | "task" | "booking" | "listing" | "automation") { setModal(kind); }

  const pageActions: Partial<Record<Tab, { label: string; kind: "customer" | "task" | "booking" | "listing" | "automation" }>> = {
    Customers: { label: "Add customer", kind: "customer" },
    Tasks: { label: "Create task", kind: "task" },
    Bookings: { label: "New booking", kind: "booking" },
    Marketplace: { label: "Create listing", kind: "listing" },
    Automations: { label: "New automation", kind: "automation" }
  };
  const action = pageActions[tab];

  return (
    <main className="shell">
      <aside className={`sidebar ${mobileOpen ? "open" : ""}`}>
        <div className="brand"><div className="brand-symbol"><Activity size={21}/></div><span>Business<span className="blue">Hub</span></span><button className="mobile-x" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
        <div className="workspace-caption">YOUR WORKSPACE</div>
        <button className="workspace-select" onClick={() => setTab("Settings")}><div className="workspace-logo">B</div><div className="workspace-text"><b>My workspace</b><small>Starter workspace</small></div><ChevronDown size={15}/></button>
        {["WORKSPACE", "GROWTH", "PREFERENCES"].map(group => <div className="nav-group" key={group}><div className="nav-caption">{group}</div>{nav.filter(n => n.group === group).map(item => { const Icon = item.icon; return <button key={item.name} className={`nav-link ${tab === item.name ? "selected" : ""}`} onClick={() => { setTab(item.name); setMobileOpen(false); }}><Icon size={17}/><span>{item.name}</span>{item.name === "Marketplace" && <span className="new-label">NEW</span>}</button>; })}</div>)}
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><b>Build your business</b><p>Your workspace is ready. Add only the tools and data you need.</p><button onClick={() => setTab("Settings")}>Explore workspace <ArrowUpRight size={13}/></button></div>
          <div className="user-row"><div className="user-avatar">U</div><div><b>Your account</b><small>Workspace owner</small></div><MoreHorizontal size={17}/></div>
        </div>
      </aside>
      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu"/>}
      <section className="main">
        <header className="topbar">
          <div className="top-left"><button className="mobile-menu" onClick={() => setMobileOpen(true)}><Menu size={20}/></button><span className="crumb">Workspace <i>/</i> <b>{tab}</b></span></div>
          <div className="top-right"><label className="global-search"><Search size={16}/><input placeholder="Search this workspace..." value={search} onChange={e => setSearch(e.target.value)}/><kbd><Command size={10}/> K</kbd></label><button className="top-icon" onClick={() => announce("You’re all caught up. No notifications yet.")} aria-label="Notifications"><Bell size={18}/><span className="notification-dot"/></button><div className="user-avatar top-user">U</div></div>
        </header>
        <div className="content">
          <div className="page-head">
            <div><div className="overline"><span className="live-dot"/> BUSINESSHUB WORKSPACE</div><h1>{heading(tab)}</h1><p>{subheading(tab)}</p></div>
            {action && <button className="primary" onClick={() => openCreate(action.kind)}><Plus size={16}/>{action.label}</button>}
          </div>

          {tab === "Overview" && <Overview customers={customers} tasks={tasks} bookings={bookings} listings={listings} onNavigate={setTab} onCreate={openCreate}/>}
          {tab === "Customers" && <section className="panel"><PanelTitle title="Customer directory" desc={`${customers.length} customers in this workspace`} /><SearchBar value={search} onChange={setSearch}/>{customers.length ? <div className="data-list">{filteredCustomers.map(c => <div className="data-row" key={c.id}><div className="row-icon"><Users size={17}/></div><div className="row-main"><b>{c.name}</b><small>{c.email}{c.company ? ` · ${c.company}` : ""}</small></div><span className="subtle">{c.phone || "No phone added"}</span><button className="more" onClick={() => setCustomers(old => old.filter(x => x.id !== c.id))} title="Delete customer"><X size={16}/></button></div>)}</div> : <Empty icon={<Users size={23}/>} title="No customers yet" desc="Your customer directory is empty. Add a customer when you’re ready; nothing has been preloaded." cta="Add your first customer" onClick={() => openCreate("customer")}/>}</section>}
          {tab === "Bookings" && <section className="panel"><PanelTitle title="Booking calendar" desc={`${bookings.length} bookings created`} /><div className="toolbar"><span className="filter-chip"><CalendarDays size={14}/> All bookings</span><span className="muted-small">No external calendar connected</span></div>{bookings.length ? <div className="data-list">{bookings.map(b => <div className="data-row" key={b.id}><div className="row-icon"><CalendarDays size={17}/></div><div className="row-main"><b>{b.title}</b><small>{b.date} {b.time && `· ${b.time}`} {b.customer && `· ${b.customer}`}</small></div><span className="pill">{b.status}</span><button className="more" onClick={() => setBookings(old => old.filter(x => x.id !== b.id))}><X size={16}/></button></div>)}</div> : <Empty icon={<CalendarDays size={23}/>} title="No bookings scheduled" desc="Your calendar is clear. Create a booking to start organising appointments." cta="Create a booking" onClick={() => openCreate("booking")}/>}</section>}
          {tab === "Tasks" && <section className="panel"><PanelTitle title="Task manager" desc={`${tasks.filter(t => !t.done).length} open · ${tasks.filter(t => t.done).length} completed`} /><div className="toolbar"><span className="filter-chip"><SlidersHorizontal size={14}/> All tasks</span><span className="muted-small">Your task list starts empty</span></div>{tasks.length ? <div className="data-list">{filteredTasks.map(t => <div className="data-row" key={t.id}><button className={`task-toggle ${t.done ? "checked" : ""}`} onClick={() => setTasks(old => old.map(x => x.id === t.id ? { ...x, done: !x.done } : x))}>{t.done && <Check size={13}/>}</button><div className="row-main"><b className={t.done ? "completed" : ""}>{t.title}</b><small>{t.due || "No due date"} · {t.priority} priority</small></div><button className="more" onClick={() => setTasks(old => old.filter(x => x.id !== t.id))}><X size={16}/></button></div>)}</div> : <Empty icon={<ClipboardCheck size={23}/>} title="Nothing on your task list" desc="No tasks have been added. Create a task whenever you have something to track." cta="Create your first task" onClick={() => openCreate("task")}/>}</section>}
          {tab === "Marketplace" && <Marketplace listings={listings} onCreate={() => openCreate("listing")} onDelete={id => setListings(old => old.filter(x => x.id !== id))}/>}
          {tab === "Messages" && <section className="panel"><PanelTitle title="Unified inbox" desc="A future home for customer conversations."/><Empty icon={<MessageSquare size={23}/>} title="Your inbox is empty" desc="No conversations yet. Connect a supported messaging channel in a future setup step to bring conversations into BusinessHub." cta="View integrations" onClick={() => setTab("Settings")}/></section>}
          {tab === "Automations" && <section className="panel"><PanelTitle title="Workflow automation" desc="Create repeatable rules for your business."/><div className="automation-info"><div className="automation-icon"><Zap size={19}/></div><div><b>Automation builder</b><p>Create a rule with a trigger and an action. New rules are saved switched off until you enable them.</p></div></div>{automations.length ? <div className="data-list">{automations.map(a => <div className="data-row" key={a.id}><div className="row-icon"><Workflow size={17}/></div><div className="row-main"><b>{a.name}</b><small>{a.trigger} → {a.action}</small></div><button className={`toggle ${a.enabled ? "on" : ""}`} onClick={() => setAutomations(old => old.map(x => x.id === a.id ? {...x, enabled: !x.enabled} : x))}><span/></button><button className="more" onClick={() => setAutomations(old => old.filter(x => x.id !== a.id))}><X size={16}/></button></div>)}</div> : <Empty icon={<Workflow size={23}/>} title="No automations configured" desc="There are no active workflows. Build your first automation when you’re ready." cta="Create automation" onClick={() => openCreate("automation")}/>}</section>}
          {tab === "Analytics" && <section className="panel"><PanelTitle title="Business intelligence" desc="Your performance metrics, when you have data."/><div className="analytics-zero"><div className="analytics-icon"><Gauge size={25}/></div><h3>Analytics will grow with your business</h3><p>No activity or performance data has been recorded yet. Once you add real customers, bookings, tasks or listings, insights can appear here.</p><div className="zero-metrics"><div><b>0</b><small>Customers</small></div><div><b>0</b><small>Bookings</small></div><div><b>0</b><small>Listings</small></div><div><b>0</b><small>Tasks</small></div></div></div></section>}
          {tab === "Settings" && <SettingsPage onNotice={announce}/>}
          <div className="footer-note"><ShieldCheck size={13}/> New workspace · No sample data · {totalItems} records created in this session</div>
        </div>
      </section>

      {notice && <div className="toast"><Check size={15}/>{notice}</div>}
      {modal && <Modal title={modalTitle(modal)} onClose={() => setModal(null)} onSubmit={modal === "customer" ? createCustomer : modal === "task" ? createTask : modal === "booking" ? createBooking : modal === "listing" ? createListing : createAutomation}>
        {modal === "customer" && <><Field label="Full name" value={customerForm.name} onChange={v => setCustomerForm({...customerForm, name:v})} required/><Field label="Email address" type="email" value={customerForm.email} onChange={v => setCustomerForm({...customerForm, email:v})} required/><Field label="Company (optional)" value={customerForm.company} onChange={v => setCustomerForm({...customerForm, company:v})}/><Field label="Phone (optional)" value={customerForm.phone} onChange={v => setCustomerForm({...customerForm, phone:v})}/></>}
        {modal === "task" && <><Field label="Task title" value={taskForm.title} onChange={v => setTaskForm({...taskForm, title:v})} required/><Field label="Due date (optional)" type="date" value={taskForm.due} onChange={v => setTaskForm({...taskForm, due:v})}/><SelectField label="Priority" value={taskForm.priority} onChange={v => setTaskForm({...taskForm, priority:v})} options={["Low","Normal","High","Urgent"]}/></>}
        {modal === "booking" && <><Field label="Booking title" value={bookingForm.title} onChange={v => setBookingForm({...bookingForm, title:v})} required/><Field label="Customer (optional)" value={bookingForm.customer} onChange={v => setBookingForm({...bookingForm, customer:v})}/><Field label="Date" type="date" value={bookingForm.date} onChange={v => setBookingForm({...bookingForm, date:v})} required/><Field label="Time (optional)" type="time" value={bookingForm.time} onChange={v => setBookingForm({...bookingForm, time:v})}/><SelectField label="Status" value={bookingForm.status} onChange={v => setBookingForm({...bookingForm, status:v})} options={["Confirmed","Pending","Cancelled"]}/></>}
        {modal === "listing" && <><Field label="Listing title" value={listingForm.title} onChange={v => setListingForm({...listingForm, title:v})} required/><Field label="Category" value={listingForm.category} onChange={v => setListingForm({...listingForm, category:v})} placeholder="e.g. Services, Products"/><Field label="Price (optional)" value={listingForm.price} onChange={v => setListingForm({...listingForm, price:v})} placeholder="e.g. From €25"/><TextField label="Description" value={listingForm.description} onChange={v => setListingForm({...listingForm, description:v})}/><p className="form-hint">This creates a local draft only. It will not publish publicly.</p></>}
        {modal === "automation" && <><Field label="Automation name" value={automationForm.name} onChange={v => setAutomationForm({...automationForm, name:v})} required/><SelectField label="When this happens" value={automationForm.trigger} onChange={v => setAutomationForm({...automationForm, trigger:v})} options={["When a new customer is added","When a booking is created","When a task is completed"]}/><SelectField label="Then do this" value={automationForm.action} onChange={v => setAutomationForm({...automationForm, action:v})} options={["Create a follow-up task","Mark a task as priority","Send a reminder (setup required)"]}/><p className="form-hint">Saved switched off. Automated actions need a backend connection before they can run.</p></>}
      </Modal>}
    </main>
  );
}

function heading(tab: Tab) { return ({Overview:"Your command centre",Customers:"Customers",Bookings:"Bookings",Tasks:"Tasks",Marketplace:"Business marketplace",Messages:"Messages",Automations:"Automations",Analytics:"Analytics",Settings:"Workspace settings"} as Record<Tab,string>)[tab]; }
function subheading(tab: Tab) { return ({Overview:"A clear view of your business. Start with a blank workspace.",Customers:"Manage relationships and keep customer details together.",Bookings:"Organise appointments, availability and upcoming work.",Tasks:"Plan work, set priorities and keep progress moving.",Marketplace:"Create a place to showcase products and services.",Messages:"Keep conversations together as you connect your channels.",Automations:"Connect repeatable work with simple workflow rules.",Analytics:"Understand activity and performance as your business grows.",Settings:"Configure your workspace and future integrations."} as Record<Tab,string>)[tab]; }
function Overview({customers,tasks,bookings,listings,onNavigate,onCreate}:{customers:Customer[];tasks:Task[];bookings:Booking[];listings:Listing[];onNavigate:(t:Tab)=>void;onCreate:(k:"customer"|"task"|"booking"|"listing"|"automation")=>void}) {
  const stats = [{label:"Customers",value:customers.length,icon:Users,tab:"Customers" as Tab},{label:"Bookings",value:bookings.length,icon:CalendarDays,tab:"Bookings" as Tab},{label:"Open tasks",value:tasks.filter(t=>!t.done).length,icon:ListTodo,tab:"Tasks" as Tab},{label:"Marketplace listings",value:listings.length,icon:Store,tab:"Marketplace" as Tab}];
  return <><div className="hero-panel"><div className="hero-orb orb-one"/><div className="hero-orb orb-two"/><div className="hero-copy"><span className="hero-tag"><Sparkles size={13}/> YOUR BUSINESS, CONNECTED</span><h2>A fresh start.<br/><em>Built around you.</em></h2><p>Your BusinessHub workspace is ready. Add your own information when you want — nothing has been filled in for you.</p><div className="hero-actions"><button className="hero-button" onClick={()=>onCreate("customer")}><Plus size={15}/> Add your first customer</button><button className="hero-link" onClick={()=>onNavigate("Marketplace")}>Explore marketplace <ArrowUpRight size={14}/></button></div></div><div className="hero-graphic"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="core"><Activity size={31}/></div><div className="float-node node-a"><Users size={17}/></div><div className="float-node node-b"><Zap size={17}/></div><div className="float-node node-c"><Store size={17}/></div></div></div>
    <div className="stat-grid">{stats.map(s=>{const Icon=s.icon;return <button className="stat" key={s.label} onClick={()=>onNavigate(s.tab)}><div className="stat-top"><span>{s.label}</span><Icon size={17}/></div><b>{s.value}</b><small>{s.value===0?"Nothing added yet":"Records in this workspace"}</small></button>})}</div>
    <div className="section-title"><div><h2>Get started</h2><p>Choose what you want to set up first.</p></div><span className="setup-label">YOUR WORKSPACE IS EMPTY</span></div>
    <div className="launch-grid">
      <Launch icon={<Users size={19}/>} title="Build your customer list" desc="Keep contact details and relationships in one place." action="Add customer" onClick={()=>onCreate("customer")}/>
      <Launch icon={<CalendarDays size={19}/>} title="Organise bookings" desc="Start scheduling appointments and service sessions." action="Create booking" onClick={()=>onCreate("booking")}/>
      <Launch icon={<ListTodo size={19}/>} title="Plan your work" desc="Capture tasks, deadlines and priorities." action="Create task" onClick={()=>onCreate("task")}/>
      <Launch icon={<Store size={19}/>} title="Open your marketplace" desc="Prepare product or service listings for your audience." action="Create listing" onClick={()=>onCreate("listing")}/>
    </div>
    <div className="bottom-insight"><div className="insight-icon"><ShieldCheck size={17}/></div><div><b>Nothing here is pre-filled</b><p>No sample customers, fake companies, demo bookings, tasks, listings or messages. Your workspace starts at zero.</p></div><button onClick={()=>onNavigate("Settings")}>Workspace setup <ArrowUpRight size={14}/></button></div>
  </>;
}
function Launch({icon,title,desc,action,onClick}:{icon:React.ReactNode;title:string;desc:string;action:string;onClick:()=>void}){return <div className="launch-card"><div className="launch-icon">{icon}</div><h3>{title}</h3><p>{desc}</p><button onClick={onClick}>{action}<ArrowUpRight size={13}/></button></div>}
function PanelTitle({title,desc}:{title:string;desc:string}){return <div className="panel-title"><div><h2>{title}</h2><p>{desc}</p></div></div>}
function SearchBar({value,onChange}:{value:string;onChange:(v:string)=>void}){return <label className="list-search"><Search size={15}/><input value={value} onChange={e=>onChange(e.target.value)} placeholder="Search records..."/></label>}
function Empty({icon,title,desc,cta,onClick}:{icon:React.ReactNode;title:string;desc:string;cta:string;onClick:()=>void}){return <div className="empty"><div className="empty-symbol">{icon}</div><h3>{title}</h3><p>{desc}</p><button className="primary small-primary" onClick={onClick}><Plus size={14}/>{cta}</button></div>}
function Marketplace({listings,onCreate,onDelete}:{listings:Listing[];onCreate:()=>void;onDelete:(id:string)=>void}){return <><div className="market-banner"><div><span className="hero-tag"><Globe2 size={13}/> DISCOVER & CONNECT</span><h2>Your marketplace.<br/><em>Your opportunities.</em></h2><p>Build a home for your products and services. Start by drafting your first listing.</p><button className="primary" onClick={onCreate}><Plus size={15}/> Create a listing</button></div><div className="market-art"><div className="market-ring"/><div className="market-cube"><Store size={38}/></div><div className="market-chip chip-left"><Package size={16}/></div><div className="market-chip chip-right"><Globe2 size={16}/></div></div></div><section className="panel market-panel"><PanelTitle title="Your listings" desc={`${listings.length} listings created in this session`}/>{listings.length ? <div className="listing-grid">{listings.map(l=><div className="listing-card" key={l.id}><div className="listing-placeholder"><Package size={24}/><span>DRAFT</span></div><div className="listing-body"><small>{l.category || "Uncategorised"}</small><h3>{l.title}</h3><p>{l.description || "No description added."}</p><div className="listing-foot"><b>{l.price || "Price not set"}</b><button className="more" onClick={()=>onDelete(l.id)} title="Delete listing"><X size={16}/></button></div></div></div>)}</div>:<Empty icon={<ShoppingBag size={23}/>} title="Your marketplace is empty" desc="There are no products, services or businesses listed. Create your own first listing when you're ready." cta="Create first listing" onClick={onCreate}/>}</section></>}
function SettingsPage({onNotice}:{onNotice:(s:string)=>void}){return <div className="settings-grid"><section className="panel settings-panel"><PanelTitle title="Workspace profile" desc="Basic details for your BusinessHub workspace."/><div className="setting-row"><div className="setting-icon"><Store size={17}/></div><div><b>Workspace name</b><small>My workspace</small></div><button onClick={()=>onNotice("Workspace profile editing will be added with account setup.")}>Edit</button></div><div className="setting-row"><div className="setting-icon"><Globe2 size={17}/></div><div><b>Region & language</b><small>Not configured</small></div><button onClick={()=>onNotice("Regional settings will be available in a future setup step.")}>Configure</button></div></section><section className="panel settings-panel"><PanelTitle title="Connections" desc="Connect the services your business relies on."/><div className="setting-row"><div className="setting-icon"><MessageSquare size={17}/></div><div><b>Messaging channels</b><small>No channels connected</small></div><span className="pill muted-pill">Not connected</span></div><div className="setting-row"><div className="setting-icon"><CalendarDays size={17}/></div><div><b>External calendar</b><small>No calendar connected</small></div><span className="pill muted-pill">Not connected</span></div><div className="setting-row"><div className="setting-icon"><ShieldCheck size={17}/></div><div><b>Authentication & security</b><small>Backend setup required</small></div><span className="pill muted-pill">Pending</span></div></section><section className="panel settings-panel"><PanelTitle title="About this starter" desc="What is currently working in this prototype."/><p className="settings-copy">This is a front-end starter. New records are held in temporary page state and disappear when you refresh. No real accounts, database, payments, email, calendar sync, public marketplace publishing or background automation is connected yet.</p><button className="outline-button" onClick={()=>onNotice("Next step: connect Supabase for secure accounts and persistent data.")}>Plan database connection <ArrowUpRight size={14}/></button></section></div>}
function Modal({title,children,onClose,onSubmit}:{title:string;children:React.ReactNode;onClose:()=>void;onSubmit:(e:React.FormEvent)=>void}){return <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><form className="modal" onSubmit={onSubmit}><div className="modal-head"><div><span className="overline">BUSINESSHUB</span><h2>{title}</h2></div><button type="button" className="close" onClick={onClose}><X size={18}/></button></div><div className="modal-fields">{children}</div><div className="modal-foot"><button type="button" className="cancel" onClick={onClose}>Cancel</button><button type="submit" className="primary"><Check size={15}/> Save</button></div></form></div>}
function Field({label,value,onChange,type="text",placeholder,required}:{label:string;value:string;onChange:(v:string)=>void;type?:string;placeholder?:string;required?:boolean}){return <label className="field">{label}{required&&<span> *</span>}<input type={type} required={required} value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder||""}/></label>}
function TextField({label,value,onChange}:{label:string;value:string;onChange:(v:string)=>void}){return <label className="field">{label}<textarea value={value} onChange={e=>onChange(e.target.value)} rows={3}/></label>}
function SelectField({label,value,onChange,options}:{label:string;value:string;onChange:(v:string)=>void;options:string[]}){return <label className="field">{label}<select value={value} onChange={e=>onChange(e.target.value)}>{options.map(o=><option key={o}>{o}</option>)}</select></label>}
function modalTitle(m:"customer"|"task"|"booking"|"listing"|"automation"){return ({customer:"Add customer",task:"Create task",booking:"Create booking",listing:"Create marketplace listing",automation:"Create automation"} as const)[m]}
