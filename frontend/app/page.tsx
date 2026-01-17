'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Home() {
  // State for the time entry form fields
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0], // Default to today's date
    project: 'Viso Internal',
    hours: '',
    description: ''
  });
  
  // State to store the list of time entries fetched from the server
  const [entries, setEntries] = useState([]);

  /**
   * Fetches all time entries from the backend API
   */
  const fetchEntries = async () => {
    try {
      const response = await axios.get('http://localhost:3001/time-entries');
      setEntries(response.data);
    } catch (error) {
      console.error("Failed to load data from API", error);
    }
  };

  // Fetch entries on initial component mount
  useEffect(() => {
    fetchEntries();
  }, []);

  /**
   * Handles form submission: sends data to the server and refreshes the list
   */
  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:3001/time-entries', {
        ...form,
        hours: parseFloat(form.hours) // Ensure hours are sent as a number
      });
      
      alert('Entry saved successfully!');
      
      // Reset numeric and text fields after successful save
      setForm({ ...form, hours: '', description: '' });
      
      // Refresh the history list to show the new entry
      fetchEntries();
    } catch (error: any) {
      // Display server-side validation error (e.g., > 24 hours per day)
      alert(error.response?.data?.message || "Error saving entry");
    }
  };

  return (
    <main className="p-10 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-black">My Time Tracker</h1>
      
      {/* Entry Input Form */}
      <div className="bg-gray-50 p-6 rounded-lg shadow-sm border mb-10 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Date</label>
            <input 
              type="date" 
              className="border p-2 rounded text-black" 
              value={form.date} 
              onChange={(e) => setForm({ ...form, date: e.target.value })} 
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-700">Project</label>
            <select 
              className="border p-2 rounded text-black" 
              value={form.project} 
              onChange={(e) => setForm({ ...form, project: e.target.value })}
            >
              <option value="Viso Internal">Viso Internal</option>
              <option value="Client A">Client A</option>
              <option value="Client B">Client B</option>
              <option value="Personal Development">Personal Development</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Hours spent</label>
          <input 
            type="number" 
            placeholder="e.g. 2.5" 
            className="border p-2 rounded text-black" 
            value={form.hours} 
            onChange={(e) => setForm({ ...form, hours: e.target.value })} 
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Description</label>
          <textarea 
            placeholder="What have you done?" 
            className="border p-2 rounded text-black" 
            value={form.description} 
            onChange={(e) => setForm({ ...form, description: e.target.value })} 
          />
        </div>

        <button 
          onClick={handleSubmit} 
          className="bg-blue-600 text-white p-2 rounded font-semibold hover:bg-blue-700 transition"
        >
          Save Entry
        </button>
      </div>

      {/* History Table Section */}
      <div className="mt-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-black">Logged History</h2>
          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
            Total Entries: {entries.length}
          </span>
        </div>
        
        <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
          <table className="w-full text-left text-black border-collapse">
            <thead className="bg-gray-100 border-b">
              <tr>
                <th className="p-3 text-sm font-semibold text-gray-700">Date</th>
                <th className="p-3 text-sm font-semibold text-gray-700">Project</th>
                <th className="p-3 text-sm font-semibold text-gray-700">Hours</th>
                <th className="p-3 text-sm font-semibold text-gray-700">Description</th>
              </tr>
            </thead>
            <tbody>
              {entries.length === 0 ? (
                <tr>
                  <td colSpan={4} className="p-10 text-center text-gray-400 italic">
                    No time entries found. Start by adding one above.
                  </td>
                </tr>
              ) : (
                entries.map((entry: any) => (
                  <tr key={entry.id} className="border-b hover:bg-gray-50 transition">
                    <td className="p-3 text-sm">{new Date(entry.date).toLocaleDateString()}</td>
                    <td className="p-3 text-sm font-medium">{entry.project}</td>
                    <td className="p-3 text-sm font-bold text-blue-600">{entry.hours}h</td>
                    <td className="p-3 text-gray-600 text-sm italic">{entry.description}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Grand Total Summary */}
        <div className="mt-4 flex justify-end">
           <div className="bg-gray-800 text-white px-4 py-2 rounded-lg font-bold">
              Grand Total: {entries.reduce((sum: number, entry: any) => sum + entry.hours, 0)}h
           </div>
        </div>
      </div>
    </main>
  );
}