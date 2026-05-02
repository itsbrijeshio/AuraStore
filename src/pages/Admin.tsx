import { useState, useMemo } from 'react';
import { useVertical } from '../contexts/VerticalContext';
import { PRODUCTS, BUNDLES } from '../data/mockData';
import { formatCurrency, cn } from '../lib/utils';
import { 
  LayoutDashboard, ShoppingBag, Package, Users, BarChart3, 
  Plus, Settings, LogOut, Search, Filter, ArrowUpRight, 
  TrendingUp, Clock, AlertCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, LineChart, Line, Cell, PieChart, Pie
} from 'recharts';

const SALES_DATA = [
  { name: 'Mon', total: 45000 },
  { name: 'Tue', total: 52000 },
  { name: 'Wed', total: 48000 },
  { name: 'Thu', total: 61000 },
  { name: 'Fri', total: 55000 },
  { name: 'Sat', total: 67000 },
  { name: 'Sun', total: 72000 },
];

export default function Admin() {
  const { accentColor } = useVertical();
  const [activeTab, setActiveTab] = useState('dashboard');

  const stats = [
    { label: 'Revenue Today', value: '₹1,42,850', trend: '+12%', icon: TrendingUp },
    { label: 'Total Orders', value: '1,245', trend: '+8%', icon: ShoppingBag },
    { label: 'Active Products', value: '240', trend: '0%', icon: Package },
    { label: 'Customer Growth', value: '24%', trend: '+4%', icon: Users },
  ];

  const pieData = [
    { name: 'Mobile', value: 65, color: '#3B82F6' },
    { name: 'Fashion', value: 35, color: '#C9A84C' },
  ];

  return (
    <div className="min-h-screen bg-midnight flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-midnight border-r border-glass-border flex flex-col pt-10 sticky top-0 h-fit md:h-screen z-40">
        <div className="px-8 mb-12">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-display font-extrabold tracking-tighter">AURA<span style={{ color: accentColor }}>ADMIN</span></span>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          {[
            { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
            { id: 'products', icon: Package, label: 'Products' },
            { id: 'orders', icon: ShoppingBag, label: 'Orders' },
            { id: 'analytics', icon: BarChart3, label: 'Analytics' },
            { id: 'settings', icon: Settings, label: 'Settings' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center space-x-3 px-6 py-4 rounded-2xl transition-all font-bold text-sm",
                activeTab === item.id ? "bg-glass-border text-white accent-text" : "text-gray-500 hover:text-white hover:bg-white/5"
              )}
              style={activeTab === item.id ? { color: accentColor } : {}}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-glass-border">
          <button className="flex items-center space-x-3 text-red-500 font-bold text-sm w-full py-4 px-6 hover:bg-red-500/5 rounded-2xl transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-x-hidden">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-display font-extrabold tracking-tighter capitalize">{activeTab}</h1>
            <p className="text-gray-500 text-sm mt-1">Management Overview for AuraStore</p>
          </div>
          <div className="flex items-center space-x-4">
             <div className="hidden md:flex items-center bg-glass px-4 py-2 rounded-xl border border-glass-border">
                <Search className="w-4 h-4 text-gray-500 mr-2" />
                <input type="text" placeholder="Search orders..." className="bg-transparent border-none outline-none text-sm w-48" />
             </div>
             <button className="btn-accent px-6" style={{ backgroundColor: accentColor }}>
               <Plus className="w-4 h-4 mr-2 inline" />
               New Product
             </button>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <div className="space-y-10">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="glass-card p-8 rounded-[2rem] relative overflow-hidden">
                   <div className="absolute -top-4 -right-4 w-20 h-20 bg-glass rounded-full" />
                   <div className="flex justify-between items-start mb-4">
                      <div className="p-3 bg-glass border border-glass-border rounded-xl">
                        <stat.icon className="w-5 h-5" style={{ color: accentColor }} />
                      </div>
                      <span className="text-xs font-bold text-green-500 bg-green-500/10 px-2 py-1 rounded">{stat.trend}</span>
                   </div>
                   <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">{stat.label}</p>
                   <h3 className="text-3xl font-display font-extrabold tracking-tighter">{stat.value}</h3>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 glass-card p-8 rounded-[2.5rem]">
                  <div className="flex justify-between items-center mb-10">
                     <h3 className="text-xl font-display font-bold">Revenue Growth</h3>
                     <select className="bg-transparent text-xs font-bold border-none">
                        <option>Last 7 Days</option>
                        <option>Last 30 Days</option>
                     </select>
                  </div>
                  <div className="h-[300px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={SALES_DATA}>
                           <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                           <XAxis dataKey="name" stroke="#ffffff30" fontSize={12} tickLine={false} axisLine={false} />
                           <YAxis stroke="#ffffff30" fontSize={12} tickLine={false} axisLine={false} />
                           <Tooltip 
                              contentStyle={{ backgroundColor: '#0A0A0F', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                              labelStyle={{ fontWeight: 'bold' }}
                           />
                           <Line type="monotone" dataKey="total" stroke={accentColor} strokeWidth={4} dot={false} animationDuration={2000} />
                        </LineChart>
                     </ResponsiveContainer>
                  </div>
               </div>

               <div className="glass-card p-8 rounded-[2.5rem] flex flex-col">
                  <h3 className="text-xl font-display font-bold mb-10">Vertical split</h3>
                  <div className="flex-1 h-[200px]">
                     <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                           <Pie
                              data={pieData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={10}
                              dataKey="value"
                           >
                              {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                              ))}
                           </Pie>
                        </PieChart>
                     </ResponsiveContainer>
                  </div>
                  <div className="space-y-4">
                     {pieData.map(d => (
                       <div key={d.name} className="flex justify-between items-center text-sm">
                          <div className="flex items-center space-x-2">
                             <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                             <span className="opacity-60">{d.name} Accessories</span>
                          </div>
                          <span className="font-bold">{d.value}%</span>
                       </div>
                     ))}
                  </div>
               </div>
            </div>

            {/* Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="glass-card p-8 rounded-[2.5rem]">
                  <div className="flex justify-between items-center mb-8">
                     <h3 className="text-xl font-display font-bold">Recent Orders</h3>
                     <button className="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors">View All</button>
                  </div>
                  <div className="space-y-6">
                     {[
                       { id: '#8429', user: 'Abhinav K.', items: 3, vertical: 'mobile', total: '₹4,299', status: 'Processing' },
                       { id: '#8428', user: 'Rohan M.', items: 1, vertical: 'fashion', total: '₹7,995', status: 'Delivered' },
                       { id: '#8427', user: 'Priya S.', items: 2, vertical: 'mobile', total: '₹1,899', status: 'Shipped' },
                     ].map((order, i) => (
                       <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-white/5 transition-colors group">
                          <div className="flex items-center space-x-4">
                             <div className={cn("w-2 h-2 rounded-full", order.vertical === 'mobile' ? "bg-blue-500" : "bg-yellow-500")} />
                             <div>
                                <p className="font-bold text-sm tracking-tight">{order.id} — {order.user}</p>
                                <p className="text-[10px] opacity-40 uppercase font-black">{order.items} Items • {order.vertical}</p>
                             </div>
                          </div>
                          <div className="text-right">
                             <p className="font-bold text-sm">{order.total}</p>
                             <span className="text-[10px] font-black uppercase tracking-tighter opacity-40">{order.status}</span>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>

               <div className="glass-card p-8 rounded-[2.5rem]">
                  <div className="flex justify-between items-center mb-8">
                     <h3 className="text-xl font-display font-bold">Inventory Alerts</h3>
                     <button className="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Manage Stock</button>
                  </div>
                  <div className="space-y-6">
                     {PRODUCTS.filter(p => p.stock < 20).slice(0, 3).map((p, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-red-500/5 border border-red-500/10">
                           <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 rounded-xl bg-glass p-2">
                                 <img src={p.images[0]} alt="" className="w-full h-full object-cover rounded-lg" />
                              </div>
                              <div>
                                 <p className="font-bold text-sm">{p.name}</p>
                                 <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Only {p.stock} units left</p>
                              </div>
                           </div>
                           <button className="p-2 bg-red-500/20 text-red-400 rounded-xl hover:bg-red-500 text-white transition-all">
                              <Plus className="w-4 h-4" />
                           </button>
                        </div>
                     ))}
                     <div className="p-4 bg-orange-500/5 border border-orange-500/10 rounded-2xl flex items-center space-x-4">
                        <AlertCircle className="w-5 h-5 text-orange-500" />
                        <p className="text-xs font-medium text-orange-400">Bundle "Corporate Essentials" has incomplete inventory. Requires Case restocking.</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
           <div className="glass-card rounded-[2.5rem] overflow-hidden">
              <div className="p-8 border-b border-glass-border flex justify-between items-center">
                 <div className="flex space-x-4">
                    <button className="px-4 py-2 bg-glass rounded-xl text-xs font-bold uppercase active:scale-95 transition-all">All</button>
                    <button className="px-4 py-2 hover:bg-glass rounded-xl text-xs font-bold uppercase transition-all opacity-40">Mobile</button>
                    <button className="px-4 py-2 hover:bg-glass rounded-xl text-xs font-bold uppercase transition-all opacity-40">Fashion</button>
                 </div>
                 <Filter className="w-5 h-5 opacity-40" />
              </div>
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-glass-border/30 text-[10px] font-bold uppercase tracking-[0.3em] opacity-40">
                       <th className="p-6">Product</th>
                       <th className="p-6">Category</th>
                       <th className="p-6">Stock</th>
                       <th className="p-6">Price</th>
                       <th className="p-6">Performance</th>
                       <th className="p-6">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-glass-border/20">
                    {PRODUCTS.slice(0, 10).map((p, i) => (
                       <tr key={i} className="hover:bg-white/5 transition-colors group">
                          <td className="p-6">
                             <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-lg bg-glass overflow-hidden"><img src={p.images[0]} className="w-full h-full object-cover" /></div>
                                <div>
                                   <p className="font-bold text-sm">{p.name}</p>
                                   <p className="text-[10px] opacity-40 font-bold">{p.brand}</p>
                                </div>
                             </div>
                          </td>
                          <td className="p-6">
                             <span className={cn("px-2 py-1 rounded text-[10px] font-bold uppercase tracking-tight", p.vertical === 'mobile' ? "bg-blue-500/10 text-blue-400" : "bg-yellow-500/10 text-yellow-400")}>{p.category}</span>
                          </td>
                          <td className="p-6">
                             <div className="flex items-center space-x-2">
                                <div className={cn("w-1.5 h-1.5 rounded-full", p.stock < 10 ? "bg-red-500" : "bg-green-500")} />
                                <span className={cn("text-sm font-bold", p.stock < 10 ? "text-red-400" : "")}>{p.stock} units</span>
                             </div>
                          </td>
                          <td className="p-6 font-display font-bold">{formatCurrency(p.price)}</td>
                          <td className="p-6">
                             <div className="w-24 h-2 bg-glass rounded-full overflow-hidden">
                                <div className="h-full bg-(--accent)" style={{ width: `${Math.random() * 60 + 40}%`, backgroundColor: accentColor } as any} />
                             </div>
                          </td>
                          <td className="p-6">
                             <button className="p-2 hover:bg-glass rounded-lg"><ArrowUpRight className="w-4 h-4" /></button>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        )}
      </main>
    </div>
  );
}
