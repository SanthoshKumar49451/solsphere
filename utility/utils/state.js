import storage from "node-persist";

export async function initStorage() {
  await storage.init();
}

export async function hasChanged(newData) {
  const lastData = await storage.getItem("lastStatus");
  if (JSON.stringify(lastData) !== JSON.stringify(newData)) {
    await storage.setItem("lastStatus", newData);
    return true;
  }
  return false;
}
