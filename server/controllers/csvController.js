import Machine from "../models/MachineModel.js";
import { AsyncParser } from "@json2csv/node";

const getCsv = async (req, res) => {
  try {
    const machines = await Machine.find().lean();

    const fields = [
      "machineId",
      "encryption",
      "osUpdate.currentVersion", 
      "antivirus",
      "sleepSettings",
      "timestamp",
      "status",
    ];

    
    const parser = new AsyncParser({ fields, withBOM: true });
    const csvStream = parser.parse(machines);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=machines.csv");

    csvStream.pipe(res);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating CSV");
  }
};

export default getCsv;
