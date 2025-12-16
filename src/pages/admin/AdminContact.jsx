import React, { useState, useEffect } from "react";
import { Trash2, CheckCircle, Search, RefreshCw, Mail } from "lucide-react";
import { Button } from "@/components/ui/button"; 
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const AdminContact = () => {
  const { toast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/contact');
      if (!res.ok) throw new Error("Backend connection failed");
      const data = await res.json();
      setMessages(data);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to load messages", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id) => {
    if(!window.confirm("Delete this message?")) return;
    try {
        await fetch(`http://localhost:5000/api/contact/${id}`, { method: 'DELETE' });
        setMessages(messages.filter(m => m.id !== id));
        toast({ title: "Deleted", description: "Message removed" });
    } catch(e) {
        toast({ title: "Error", variant: "destructive" });
    }
  };

  const handleMarkRead = async (id) => {
    try {
        await fetch(`http://localhost:5000/api/contact/${id}/status`, { 
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({ status: 'read' })
        });
        setMessages(messages.map(m => m.id === id ? {...m, status: 'read'} : m));
        toast({ title: "Updated", description: "Marked as read" });
    } catch(e) {
        toast({ title: "Error", variant: "destructive" });
    }
  };

  const filtered = messages.filter(m => 
    m.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    m.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Contact Messages</h1>
        <Button onClick={fetchMessages} variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2"/> Refresh
        </Button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4"/>
        <Input 
            placeholder="Search by name or email..." 
            value={searchTerm} 
            onChange={e => setSearchTerm(e.target.value)}
            className="pl-10"
        />
      </div>

      <div className="bg-white dark:bg-slate-800 border dark:border-slate-700 rounded-lg overflow-hidden shadow-sm">
        {loading ? (
            <div className="p-8 text-center text-gray-500">Loading messages...</div>
        ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-gray-500">No messages found.</div>
        ) : (
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-100 dark:bg-slate-900 border-b dark:border-slate-700">
                        <tr>
                            <th className="p-4 font-semibold text-slate-700 dark:text-slate-300">Status</th>
                            <th className="p-4 font-semibold text-slate-700 dark:text-slate-300">Contact Info</th>
                            <th className="p-4 font-semibold text-slate-700 dark:text-slate-300">Service</th>
                            <th className="p-4 font-semibold text-slate-700 dark:text-slate-300">Message</th>
                            <th className="p-4 font-semibold text-slate-700 dark:text-slate-300 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                        {filtered.map(msg => (
                            <tr key={msg.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                                <td className="p-4">
                                    {msg.status === 'new' ? 
                                        <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-xs font-bold border border-orange-200">New</span> : 
                                        <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs border border-slate-200">Read</span>
                                    }
                                </td>
                                <td className="p-4">
                                    <div className="font-bold text-slate-900 dark:text-white">{msg.name}</div>
                                    <div className="text-slate-500 text-xs">{msg.email}</div>
                                    <div className="text-slate-500 text-xs">{msg.phone}</div>
                                </td>
                                <td className="p-4 text-slate-700 dark:text-slate-300">{msg.serviceType}</td>
                                <td className="p-4 max-w-xs truncate text-slate-600 dark:text-slate-400" title={msg.message}>
                                    {msg.message}
                                </td>
                                <td className="p-4 text-right flex justify-end gap-2">
                                    {msg.status === 'new' && (
                                        <Button size="icon" variant="ghost" onClick={() => handleMarkRead(msg.id)} title="Mark as Read">
                                            <CheckCircle className="w-4 h-4 text-green-600"/>
                                        </Button>
                                    )}
                                    <Button size="icon" variant="ghost" onClick={() => handleDelete(msg.id)} title="Delete">
                                        <Trash2 className="w-4 h-4 text-red-500"/>
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        )}
      </div>
    </div>
  );
};

export default AdminContact;