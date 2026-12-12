"use client";

import { useState } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  ChevronDown, CircleHelp, ClipboardList, Clock3, LayoutDashboard,
  Menu, MessageSquare, MoreHorizontal, Plus, Search, Settings,
  ShoppingBag, Users, X
} from "lucide-react";

type Section = "Overview" | "Customers" | "Bookings" | "Tasks" | "Marketplace";

const initialCustomers = [
  { name: "Olivia Rhye", email: "olivia@example.com", company: "Olivia Studio", status: "Active", initials: "OR", color: "lavender" },
  { name: "Phoenix Baker", email: "phoenix@example.com", company: "Baker & Co.", status: "Active", initials: "PB", color: "peach" },
  { name: "Lana Steiner", email: "lana@example.com", company: "Steiner Design", status: "New", initials: "LS", color: "mint" },
  { name: "Demi Wilkinson", email: "demi@example.com", company: "DW Consulting", status: "Active", initials: "DW", color: "blue" }
];

const bookings = [
  { name: "Website consultation", person: "Olivia Rhye", time: "09:30 AM", date: "Today", tag: "Confirmed" },
  { name: "Project kickoff", person: "Phoenix Baker", time: "11:00 AM", date: "Today", tag: "Confirmed" },
  { name: "Design review", person: "Lana Steiner", time: "02:15 PM", date: "Today", tag: "Pending" }
];

const tasks = [
  { title: "Send proposal to Olivia", due: "Today", done: false },
  { title: "Prepare project kickoff", due: "Today", done: true },
  { title: "Follow up with new enquiries", due: "Tomorrow", done: false },
  { title: "Review monthly performance", due: "Friday", done: false }
];

export default function Home() {
  const [section, setSection] = useState<Section>("Overview");
  const [customers, setCustomers] = useState(initialCustomers);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [search, setSearch] = useState("");
  const [doneTasks, setDoneTasks] = useState([false, true, false, false]);
  const [mobileNav, setMobileNav] = useState(false);

  const navItems: { label: Section; icon: typeof LayoutDashboard }[] = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Customers", icon: Users },
    { label: "Bookings", icon: CalendarDays },
    { label: "Tasks", icon: ClipboardList },
    { label: "Marketplace", icon: ShoppingBag }
  ];

  function addCustomer(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newEmail.trim()) return;
    setCustomers([{ name: newName, email: newEmail, company: "New customer", status: "New", initials: newName.split(" ").map(x => x[0]).join("").slice(0, 2).toUpperCase(), color: "blue" }, ...customers]);
    setNewName("");
    setNewEmail("");
    setShowAdd(false);
    setSection("Customers");
  }

  const filteredCustomers = customers.filter(c => `${c.name} ${c.email} ${c.company}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark"><Activity size={21} strokeWidth={2.7} /></div>
          <span>Business<span className="brand-blue">Hub</span></span>
          <button className="mobile-close" onClick={() => setMobileNav(false)} aria-label="Close menu"><X size={19}/></button>
        </div>

        <div className="workspace-label">WORKSPACE</div>
        <button className="workspace-switch">
          <div className="workspace-avatar">B</div>
          <span><strong>Brightside Studio</strong><small>Free workspace</small></span>
          <ChevronDown size={16} className="muted-icon"/>
        </button>

        <div className="nav-label">MENU</div>
        <nav className="nav-list">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} onClick={() => { setSection(label); setMobileNav(false); }} className={`nav-item ${section === label ? "active" : ""}`}>
              <Icon size={18}/><span>{label}</span>
              {label === "Bookings" && <span className="nav-count">3</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon"><CircleHelp size={18}/></div>
            <strong>Need a hand?</strong>
            <p>Explore the getting started guide to make the most of BusinessHub.</p>
            <button onClick={() => alert("The help centre will be connected in a future version.")}>Visit help centre <span>→</span></button>
          </div>
          <button className="nav-item settings-item" onClick={() => alert("Settings will be available in a future version.")}><Settings size={18}/>Settings</button>
          <div className="profile">
            <div className="profile-avatar">JD</div>
            <div className="profile-info"><strong>Jamie Davis</strong><small>Owner</small></div>
            <MoreHorizontal size={19} className="muted-icon"/>
          </div>
        </div>
      </aside>

      {mobileNav && <button className="mobile-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}

      <section className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu"><Menu size={21}/></button>
          <div className="breadcrumb">Workspace <span>/</span> <strong>{section}</strong></div>
          <div className="top-actions">
            <div className="search-wrap"><Search size={17}/><input aria-label="Search" placeholder="Search anything..." value={search} onChange={e => setSearch(e.target.value)}/><kbd>⌘ K</kbd></div>
            <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19}/><i/></button>
            <div className="top-avatar">JD</div>
          </div>
        </header>

        <div className="page-content">
          {section === "Overview" && (
            <>
              <div className="welcome-row">
                <div><div className="eyebrow">MONDAY, 12 DECEMBER 2026</div><h1>Good morning, Jamie <span>✦</span></h1><p className="subheading">Here&apos;s what&apos;s happening with your business today.</p></div>
                <button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={17}/> Add customer</button>
              </div>

              <div className="stats-grid">
                <StatCard label="Total customers" value={customers.length.toString()} change="+12.8%" note="vs. last month" icon={<Users size={18}/>} trend="up"/>
                <StatCard label="Upcoming bookings" value="12" change="+4.3%" note="vs. last month" icon={<CalendarDays size={18}/>} trend="up"/>
                <StatCard label="Open tasks" value="8" change="2 overdue" note="Needs your attention" icon={<ClipboardList size={18}/>} trend="down"/>
                <StatCard label="New enquiries" value="24" change="+18.2%" note="vs. last month" icon={<MessageSquare size={18}/>} trend="up"/>
              </div>

              <div className="content-grid">
                <section className="panel bookings-panel">
                  <div className="panel-heading"><div><h2>Today&apos;s bookings</h2><p>Your schedule at a glance</p></div><button className="text-button" onClick={() => setSection("Bookings")}>View calendar <span>→</span></button></div>
                  <div className="booking-list">
                    {bookings.map((b, i) => <div className="booking-row" key={b.name}><div className={`booking-time time-${i}`}><Clock3 size={15}/><span>{b.time}</span></div><div className="booking-detail"><strong>{b.name}</strong><small>{b.person}</small></div><span className={`status ${b.tag === "Pending" ? "pending" : ""}`}>{b.tag}</span></div>)}
                  </div>
                  <button className="panel-footer-button" onClick={() => setSection("Bookings")}>See all bookings <span>→</span></button>
                </section>

                <section className="panel tasks-panel">
                  <div className="panel-heading"><div><h2>My tasks</h2><p>Stay on top of your work</p></div><button className="more-button" aria-label="More task options"><MoreHorizontal size={20}/></button></div>
                  <div className="task-list">
                    {tasks.map((task, i) => <label className="task-row" key={task.title}><input type="checkbox" checked={doneTasks[i]} onChange={() => setDoneTasks(doneTasks.map((v, idx) => idx === i ? !v : v))}/><span className="custom-check"><Check size={12}/></span><span className={`task-title ${doneTasks[i] ? "task-done" : ""}`}>{task.title}<small>{task.due}</small></span></label>)}
                  </div>
                  <button className="panel-footer-button" onClick={() => setSection("Tasks")}>View all tasks <span>→</span></button>
                </section>
              </div>

              <section className="panel customers-panel">
                <div className="panel-heading"><div><h2>Recent customers</h2><p>Keep relationships moving forward</p></div><button className="text-button" onClick={() => setSection("Customers")}>View all customers <span>→</span></button></div>
                <CustomerTable customers={customers.slice(0, 4)}/>
              </section>
              <div className="demo-note"><span className="demo-dot"/> You&apos;re viewing a demo workspace. Your business data is not connected yet.</div>
            </>
          )}

          {section === "Customers" && (
            <>
              <div className="welcome-row"><div><div className="eyebrow">RELATIONSHIPS</div><h1>Customers</h1><p className="subheading">Manage your contacts and build stronger relationships.</p></div><button className="primary-button" onClick={() => setShowAdd(true)}><Plus size={17}/> Add customer</button></div>
              <section className="panel customers-panel"><div className="panel-heading"><div><h2>All customers</h2><p>{customers.length} contacts in your workspace</p></div><div className="table-search"><Search size={16}/><input placeholder="Filter customers..." value={search} onChange={e => setSearch(e.target.value)}/></div></div><CustomerTable customers={filteredCustomers}/></section>
            </>
          )}

          {section === "Bookings" && (
            <>
              <div className="welcome-row"><div><div className="eyebrow">SCHEDULE</div><h1>Bookings</h1><p className="subheading">Keep track of meetings and upcoming appointments.</p></div><button className="primary-button" onClick={() => alert("Booking creation will be connected in a future version.")}><Plus size={17}/> New booking</button></div>
              <section className="panel"><div className="panel-heading"><div><h2>Upcoming appointments</h2><p>Monday, 12 December</p></div><span className="soft-pill">3 appointments</span></div><div className="booking-list">{bookings.map((b, i) => <div className="booking-row" key={b.name}><div className={`booking-time time-${i}`}><Clock3 size={15}/><span>{b.time}</span></div><div className="booking-detail"><strong>{b.name}</strong><small>{b.person}</small></div><span className={`status ${b.tag === "Pending" ? "pending" : ""}`}>{b.tag}</span></div>)}</div></section>
            </>
          )}

          {section === "Tasks" && (
            <>
              <div className="welcome-row"><div><div className="eyebrow">GET THINGS DONE</div><h1>Tasks</h1><p className="subheading">A clear view of what needs to happen next.</p></div><button className="primary-button" onClick={() => alert("Task creation will be connected in a future version.")}><Plus size={17}/> Add task</button></div>
              <section className="panel"><div className="panel-heading"><div><h2>Your task list</h2><p>Check off tasks as you complete them.</p></div><span className="soft-pill">{doneTasks.filter(Boolean).length} of {tasks.length} complete</span></div><div className="task-list large-task-list">{tasks.map((task, i) => <label className="task-row" key={task.title}><input type="checkbox" checked={doneTasks[i]} onChange={() => setDoneTasks(doneTasks.map((v, idx) => idx === i ? !v : v))}/><span className="custom-check"><Check size={12}/></span><span className={`task-title ${doneTasks[i] ? "task-done" : ""}`}>{task.title}<small>{task.due}</small></span></label>)}</div></section>
            </>
          )}

          {section === "Marketplace" && (
            <>
              <div className="welcome-row"><div><div className="eyebrow">GROW TOGETHER</div><h1>Marketplace</h1><p className="subheading">A place for businesses to showcase what they offer.</p></div></div>
              <section className="empty-state panel"><div className="empty-icon"><ShoppingBag size={25}/></div><h2>Your marketplace starts here</h2><p>Business listings, products and services will live here as BusinessHub grows.</p><span className="soft-pill">Coming in a future release</span></section>
            </>
          )}
        </div>
      </section>

      {showAdd && <div className="modal-backdrop" onMouseDown={e => { if (e.target === e.currentTarget) setShowAdd(false); }}><form className="modal" onSubmit={addCustomer}><div className="modal-head"><div><h2>Add a customer</h2><p>Save a new contact to your workspace.</p></div><button type="button" className="icon-button" onClick={() => setShowAdd(false)} aria-label="Close"><X size={19}/></button></div><label className="field-label">Full name<input required value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. Alex Morgan"/></label><label className="field-label">Email address<input required type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="alex@company.com"/></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowAdd(false)}>Cancel</button><button type="submit" className="primary-button"><Plus size={16}/> Save customer</button></div></form></div>}
    </main>
  );
}

function StatCard({ label, value, change, note, icon, trend }: { label: string; value: string; change: string; note: string; icon: React.ReactNode; trend: "up" | "down" }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><div className="stat-icon">{icon}</div></div><div className="stat-value">{value}</div><div className="stat-bottom"><span className={`stat-change ${trend}`} >{trend === "up" ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>} {change}</span><span>{note}</span></div></div>;
}

function CustomerTable({ customers }: { customers: { name: string; email: string; company: string; status: string; initials: string; color: string }[] }) {
  return <div className="table-scroll"><table className="customer-table"><thead><tr><th>NAME</th><th>COMPANY</th><th>STATUS</th><th></th></tr></thead><tbody>{customers.map(c => <tr key={c.email}><td><div className="customer-person"><div className={`customer-avatar ${c.color}`}>{c.initials}</div><div><strong>{c.name}</strong><small>{c.email}</small></div></div></td><td className="company-cell">{c.company}</td><td><span className={`status ${c.status === "New" ? "pending" : ""}`}>{c.status}</span></td><td><button className="more-button" aria-label={`More options for ${c.name}`}><MoreHorizontal size={18}/></button></td></tr>)}</tbody></table>{customers.length === 0 && <div className="no-results">No customers match your search.</div>}</div>;
}
