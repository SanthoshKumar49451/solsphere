import { platform } from "os";
import { execSync } from "child_process";
import si from "systeminformation";

//get disk data
export async function getDiskEncryptionStatus() {
  const platform = process.platform;
  try {
    if (platform === "win32") {
      return execSync("manage-bde -status").toString().includes("Percentage Encrypted: 100");
    }
    if (platform === "darwin") {
      return execSync("fdesetup status").toString().includes("On");
    }
    if (platform === "linux") {
      return execSync("lsblk -o NAME,TYPE,MOUNTPOINT | grep crypt").toString().length > 0;
    }
  } catch {
    return false;
  }
}

//get os version
export async function getOSUpdateStatus() {
  const osInfo = await si.osInfo();
  return { currentVersion: osInfo.release };
}

//get antivirus status
export async function getAntivirusStatus() {
  const platform = process.platform;
  try {
    if (platform === "win32") {
      return execSync(
        'powershell -command "Get-MpComputerStatus | Select-Object -Property AMServiceEnabled"'
      )
        .toString()
        .includes("True");
    }

    if (platform === "darwin") {
      try {
        const output = execSync("pgrep XProtect").toString().trim();
        return output.length > 0;
      } catch {
        return false;
      }
    }

    if (platform === "linux") {
      try {
        const output = execSync("pgrep clamd").toString().trim();
        return output.length > 0;
      } catch {
        return false;
      }
    }

    return false;
  } catch {
    return false;
  }
}

//get sleep status
export async function getSleepSettings() {
  const platform = process.platform;
  try {
    if (platform === "win32") {
      const output = execSync("powercfg /query").toString();
      return output.includes("600");
    }
    if (platform === "darwin" || platform === "linux") {
      const output = execSync("pmset -g").toString();
      return output.includes("10");
    }
  } catch {
    return false;
  }
}

// NEW: Calculate overall system status
export async function calculateSystemStatus(encryption, antivirus, sleepSettings) {
  const issues = [!encryption, !antivirus, !sleepSettings].filter(Boolean).length;
  
  if (issues === 0) return 'healthy';
  if (issues <= 1) return 'warning';
  return 'critical';
}
