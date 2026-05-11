import React, { useState, useMemo } from 'react';
import { create } from 'zustand';
import { Search, Plus, MoreHorizontal, X, ExternalLink, Trash2, Edit3, Eye } from 'lucide-react';

import cart from '../src/img/cart.png';

const useTransactionStore = create((set) => ({
  transactions: [
    { id: 1, name: 'Figma', url: 'https://www.figma.com', card: '4444555566662468', assignedTo: 'Itai Bracha', email: 'itai31@gmail.com', lastDate: 'Jan 2, 2022', status: 'Done', endDate: 'Jan 12, 2022', total: '$783.22', image: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg' },
    { id: 2, name: 'Adobe XD', url: 'https://www.adobe.com', card: '1111222233332468', assignedTo: 'Itai Bracha', email: 'itai31@gmail.com', lastDate: 'Jan 2, 2022', status: 'Done', endDate: 'Jan 12, 2022', total: '$783.22', image: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Adobe_XD_CC_icon.svg' },
    { id: 3, name: 'Mailchimp', url: 'https://mailchimp.com', card: '9999888877772468', assignedTo: 'Itai Bracha', email: 'itai31@gmail.com', lastDate: 'Jan 2, 2022', status: 'Done', endDate: 'Jan 12, 2022', total: '$783.22', image: 'https://cdn.worldvectorlogo.com/logos/mailchimp-freddie-icon.svg' },
    { id: 4, name: 'WIX', url: 'https://www.wix.com', card: '5555444433332468', assignedTo: 'Itai Bracha', email: 'itai31@gmail.com', lastDate: 'Jan 2, 2022', status: 'Pending', endDate: 'Jan 12, 2022', total: '$783.22', image: 'https://www.vectorlogo.zone/logos/wix/wix-icon.svg' },
    { id: 5, name: 'Youtube', url: 'https://www.youtube.com', card: '5555444433332468', assignedTo: 'Itai Bracha', email: 'itai31@gmail.com', lastDate: 'Jan 2, 2022', status: 'Pending', endDate: 'Jan 12, 2022', total: '$783.22', image: 'https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg' },
  ],
  addTransaction: (item) => set((state) => ({ transactions: [item, ...state.transactions] })),
  deleteTransaction: (id) => set((state) => ({ transactions: state.transactions.filter(t => t.id !== id) })),
  updateTransaction: (updated) => set((state) => ({
    transactions: state.transactions.map(t => t.id === updated.id ? updated : t)
  })),
}));

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center p-5 border-b">
          <h3 className="font-bold text-lg text-gray-800">{title}</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

export default function TransactionManager() {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } = useTransactionStore();
  
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeModal, setActiveModal] = useState(null); 
  const [selectedItem, setSelectedItem] = useState(null);
  const [showDropdown, setShowDropdown] = useState(null);

  const filteredData = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.name.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'All' || t.status === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [transactions, search, statusFilter]);

  const maskCard = (card) => `**** ${card.toString().slice(-4)}`;

  const openModal = (type, item = null) => {
    setSelectedItem(item);
    setActiveModal(type);
    setShowDropdown(null);
  };

  return (
    <div className="min-h-screen p-4 md:p-10 font-sans text-[#1A1C21]">
      <h1 className="text-2xl font-bold mb-8">Cards</h1>
      <div className="flex items-center max-w-7xl mx-auto mb-6">
        <img src={cart} alt="Cards" />
        <button 
            onClick={() => openModal('add')}
            className="flex items-center py-20 px-[90px] gap-2 border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg transition-colors shadow-sm active:scale-95"
          >
            <Plus className="w-4 h-4" /> Add new Card
          </button>
      </div>
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold mb-8">Transactions</h1>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input 
                type="text" 
                placeholder="Search for...." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select 
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none cursor-pointer"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="All">Status</option>
              <option value="Done">Done</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-50 text-gray-400 text-sm font-medium">
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Card</th>
                <th className="px-6 py-4 font-semibold">Assigned to</th>
                <th className="px-6 py-4 font-semibold">Last Transaction</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">End date</th>
                <th className="px-6 py-4 font-semibold">Total Used</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredData.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden border border-gray-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="font-bold text-gray-900">{item.name}</div>
                        <div className="text-xs text-gray-400">{item.url}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600 font-medium">
                    Visa <span className="ml-1 text-gray-400">{maskCard(item.card)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-gray-900">{item.assignedTo}</div>
                    <div className="text-xs text-gray-400">{item.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {item.lastDate}
                  </td>
                  <td className="px-6 py-4">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                      item.status === 'Done' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full ${item.status === 'Done' ? 'bg-green-600' : 'bg-orange-600'}`} />
                      {item.status}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{item.endDate}</td>
                  <td className="px-6 py-4 font-bold text-gray-900">{item.total}</td>
                  <td className="px-6 py-4 text-right relative">
                    <button 
                      onClick={() => setShowDropdown(showDropdown === item.id ? null : item.id)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <MoreHorizontal className="w-5 h-5 text-gray-400" />
                    </button>
                    
                    {showDropdown === item.id && (
                      <div className="absolute right-10 top-12 w-40 bg-white border border-gray-100 shadow-xl rounded-xl z-10 py-2 animate-in slide-in-from-top-2">
                        <button onClick={() => openModal('view', item)} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><Eye className="w-4 h-4" /> View Info</button>
                        <button onClick={() => openModal('edit', item)} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"><Edit3 className="w-4 h-4" /> Edit</button>
                        <hr className="my-1 border-gray-50" />
                        <button onClick={() => deleteTransaction(item.id)} className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"><Trash2 className="w-4 h-4" /> Delete</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal 
        isOpen={activeModal === 'view'} 
        onClose={() => setActiveModal(null)} 
        title="Transaction Details"
      >
        {selectedItem && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
              <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden">
                <img src={selectedItem.image} alt="" className="w-10 h-10 object-contain" />
              </div>
              <div>
                <h4 className="text-xl font-bold">{selectedItem.name}</h4>
                <p className="text-sm text-blue-500 flex items-center gap-1 cursor-pointer">
                  {selectedItem.url} <ExternalLink className="w-3 h-3" />
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div><p className="text-gray-400 mb-1">User</p><p className="font-bold">{selectedItem.assignedTo}</p></div>
              <div><p className="text-gray-400 mb-1">Email</p><p className="font-bold">{selectedItem.email}</p></div>
              <div><p className="text-gray-400 mb-1">Payment Method</p><p className="font-bold">Visa {maskCard(selectedItem.card)}</p></div>
              <div><p className="text-gray-400 mb-1">Current Status</p><p className="font-bold">{selectedItem.status}</p></div>
            </div>
            <div className="flex gap-3 pt-4">
              <button onClick={() => setActiveModal('edit')} className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold transition-colors">Edit</button>
              <button onClick={() => { deleteTransaction(selectedItem.id); setActiveModal(null); }} className="flex-1 py-2.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg font-bold transition-colors">Delete</button>
            </div>
          </div>
        )}
      </Modal>

      <Modal 
        isOpen={activeModal === 'add' || activeModal === 'edit'} 
        onClose={() => setActiveModal(null)} 
        title={activeModal === 'add' ? 'New Transaction' : 'Update Transaction'}
      >
        <TransactionForm 
          mode={activeModal} 
          data={selectedItem} 
          onClose={() => setActiveModal(null)} 
          addFn={addTransaction}
          updateFn={updateTransaction}
        />
      </Modal>
    </div>
  );
}

function TransactionForm({ mode, data, onClose, addFn, updateFn }) {
  const [form, setForm] = useState(data || {
    name: '', url: '', card: '', assignedTo: '', email: '', status: 'Pending', total: '$0.00', lastDate: 'May 11, 2026', endDate: 'May 20, 2026', image: 'https://cdn-icons-png.flaticon.com/512/2645/2645897.png'
  });

  const handleCardChange = (val) => {
    const digits = val.replace(/\D/g, '').slice(0, 16);
    setForm({...form, card: digits});
  };

  const submit = (e) => {
    e.preventDefault();
    if (mode === 'add') addFn({ ...form, id: Date.now() });
    else updateFn(form);
    onClose();
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-1">
        <label className="text-xs font-bold text-gray-500 uppercase">Service Name</label>
        <input  className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5" 
          value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Figma" />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-gray-500 uppercase">Image URL</label>
        <input  className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none" 
          value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://logo-url.com" />
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-gray-500 uppercase">Card Number</label>
        <input  className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none font-mono" 
          value={form.card} onChange={e => handleCardChange(e.target.value)} placeholder="16 digits number" />
        <p className="text-[10px] text-gray-400 italic">Will be displayed as: **** {form.card.slice(-4)}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 uppercase">Assignee</label>
          <input  className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none" 
            value={form.assignedTo} onChange={e => setForm({...form, assignedTo: e.target.value})} />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-gray-500 uppercase">Status</label>
          <select className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none"
            value={form.status} onChange={e => setForm({...form, status: e.target.value})}>
            <option value="Done">Done</option>
            <option value="Pending">Pending</option>
          </select>
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
        <input  type="email" className="w-full p-2.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none" 
          value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
      </div>
      <button type="submit" className="w-full py-3 bg-black text-white rounded-lg font-bold mt-4 hover:opacity-90 active:scale-[0.98] transition-all">
        {mode === 'add' ? 'Create Transaction' : 'Save Changes'}
      </button>
    </form>
  );
}