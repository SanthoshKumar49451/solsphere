import dotenv from 'dotenv'
dotenv.config()



import cron from "node-cron";
import axios from "axios";
import os from "os";


import { 
  getAntivirusStatus,
  getDiskEncryptionStatus,
  getOSUpdateStatus,
  getSleepSettings,
  calculateSystemStatus 
} from "./utils/systemCheck.js";
import { initStorage, hasChanged } from "./utils/state.js";

(async () => {
  console.log("System monitor started");
  await initStorage();

  async function runChecks() {
    try {
      // Get all system checks
      const encryption = await getDiskEncryptionStatus();
      const osUpdate = await getOSUpdateStatus();
      const antivirus = await getAntivirusStatus();
      const sleepSettings = await getSleepSettings();
      
      // Calculate status based on checks
      const status = await calculateSystemStatus(encryption, antivirus, sleepSettings);

      const data = {
        machineId: os.hostname() + '-' + os.platform(), 
        encryption,
        osUpdate,
        antivirus,
        sleepSettings,
        status, // NEW: Add calculated status
        timestamp: new Date()
      };

      console.log("System check completed:", data);

      if (await hasChanged(data)) {
        const response = await axios.post('http://localhost:4000/api/machine-data', data);
        if (response.data.success) {
          console.log("Data sent successfully");
        }
      } else {
        console.log("No change detected");
      }
    } catch (error) {
      console.error("Error during system check:", error.message);
    }
  }

  await runChecks();
  cron.schedule("*/10 * * * *", runChecks);
})();