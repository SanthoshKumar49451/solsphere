import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
const backendUrl = import.meta.env.VITE_BACKEND_URL;

const Dashboard = () => {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: "all",
    encryption: "all",
    antivirus: "all",
    sleepSettings: "all",
    sortBy: "timestamp",
    sortOrder: "desc",
  });
  const [csvLoading,setCsvLoading]=useState(false)

const handleDownloadCsv = async () => {
  console.log("hello");
  try {
    setCsvLoading(true);

    
    const token = localStorage.getItem("token");

   
    const res = await axios.get(`${backendUrl}/api/get-csv`, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: "blob", 
    });

   
    console.log(res.data)
    const blob = new Blob([res.data], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

  
    const a = document.createElement("a");
    a.href = url;
    a.download = "machines.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();

 
    window.URL.revokeObjectURL(url);
  } catch (error) {
    console.error("CSV download failed:", error);
    toast.error("Failed to download CSV");
  } finally {
    setCsvLoading(false);
  }
};

  useEffect(() => {
    fetchMachines();
  }, [filters]); 

  const fetchMachines = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      const { data } = await axios.get(`${backendUrl}/api/machine-data`, {
        headers: { Authorization: `Bearer ${token}` },
        params: filters,
      });
      console.log(data)

      if (data.success) {
        setMachines(data.data);
      } else {
        toast.error(data.message || "Failed to fetch machines");
      }
    } catch (error) {
      toast.error("Server error");
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const statusColurs={
    "critical":'bg-orange-400',
    "warning":'bg-yellow-400',
    "healthy":"bg-green-400"
  }

  return (
    <div className="p-4 sm:p-8">
      <h1 className="text-2xl font-bold mb-4 text-center text-gray-900 hover:text-gray-700">Machine Dashboard</h1>

      {/* Filters */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-4">
        <select name="status" value={filters.status} onChange={handleFilterChange} className="border p-2 rounded">
          <option value="all">All Status</option>
          <option value="critical">critical</option>
          <option value="healthy">healthy</option>
          <option value="warning">warning</option>
        </select>

        <select name="encryption" value={filters.encryption} onChange={handleFilterChange} className="border p-2 rounded">
          <option value="all">All Encryption</option>
          <option value="true">Encrypted</option>
          <option value="false">Not Encrypted</option>
        </select>

        <select name="antivirus" value={filters.antivirus} onChange={handleFilterChange} className="border p-2 rounded">
          <option value="all">All Antivirus</option>
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </select>

        <select name="sleepSettings" value={filters.sleepSettings} onChange={handleFilterChange} className="border p-2 rounded">
          <option value="all">All Sleep Settings</option>
          <option value="true">Enabled</option>
          <option value="false">Disabled</option>
        </select>

        <select name="sortBy" value={filters.sortBy} onChange={handleFilterChange} className="border p-2 rounded">
          <option value="timestamp">Last Check-in</option>
          <option value="machineId">Machine ID</option>
          <option value="status">Status</option>
        </select>

        <select name="sortOrder" value={filters.sortOrder} onChange={handleFilterChange} className="border p-2 rounded">
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left font-medium text-gray-700">Machine ID</th>
                <th className="px-4 py-2 text-left font-medium text-gray-700">Status</th>
                <th className="px-4 py-2 text-left font-medium text-gray-700">Encryption</th>
                <th className="px-4 py-2 text-left font-medium text-gray-700">OS Update</th>
                <th className="px-4 py-2 text-left font-medium text-gray-700">Antivirus</th>
                <th className="px-4 py-2 text-left font-medium text-gray-700">Sleep Settings</th>
                <th className="px-4 py-2 text-left font-medium text-gray-700">Last Check-in</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {machines.map((m) => (
                <tr key={m.machineId}>
                  <td className="px-4 py-2 font-medium">{m.machineId}</td>
                  <td className="px-4 py-2">
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded ${
                       statusColurs[m.status] 
                      } `}
                    >
                      {m.status}
                    </span>
                  </td>
                  <td className="px-4 py-2">{m.encryption ? "✅" : "❌"}</td>
                  <td className="px-4 py-2">{m.osUpdate?.currentVersion || "N/A"}</td>
                  <td className="px-4 py-2">{m.antivirus ? "✅" : "❌"}</td>
                  <td className="px-4 py-2">{m.sleepSettings ? "✅" : "❌"}</td>
                  <td className="px-4 py-2">
                    {new Date(m.timestamp).toLocaleString()}
                  </td>
                </tr>
              ))}
              {machines.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-gray-500">
                    No machines found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      <div>
        <button
        onClick={handleDownloadCsv}
        disabled={csvLoading}
         className="fixed bottom-4 w-full   max-w-xs md:max-w-sm  left-1/2 -translate-x-1/2 py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-gray-900 hover:bg-gray-700 focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 cursor-pointer transition duration-150 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed" >
          {csvLoading?<>
          <div role="status">
    <svg aria-hidden="true" class="w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-white" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
        <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
    </svg>
    <span class="sr-only">Exporting ....</span>
</div>
          </>:<>Export Csv</>}
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
