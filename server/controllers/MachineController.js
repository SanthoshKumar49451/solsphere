// controllers/MachineController.js
import Machine from "../models/MachineModel.js";

const addMachineData = async (req, res) => {
  const { machineId, encryption, osUpdate, antivirus, sleepSettings, status, timestamp } = req.body;

  try {
    const existingMachine = await Machine.findOne({ machineId });

    if (existingMachine) {
      const updatedMachine = await Machine.findOneAndUpdate(
        { machineId },
        { encryption, osUpdate, antivirus, sleepSettings, status, timestamp },
        { new: true }
      );
      return res.status(200).json({ 
        success: true,
        message: "Machine updated", 
        data: updatedMachine 
      });
    } else {
      const newMachine = new Machine({
        machineId,
        encryption,
        osUpdate,
        antivirus,
        sleepSettings,
        status,
        timestamp
      });

      await newMachine.save();
      return res.status(201).json({ 
        success: true,
        message: "Machine added", 
        data: newMachine 
      });
    }
  } catch (error) {
    console.error("Error adding machine data:", error);
    return res.status(500).json({ 
      success: false,
      message: "Server error" 
    });
  }
};

const getMachineData = async (req, res) => {
  try {
    const { 
      status,
      encryption,
      antivirus,
      sleepSettings,
      sortBy,
      sortOrder
    } = req.query;

    // First, get ALL machines
    let machines = await Machine.find().sort({ timestamp: -1 });

    // If NO filters are provided, return all machines
    if (!status && !encryption && !antivirus && !sleepSettings && !sortBy) {
      return res.status(200).json({
        success: true,
        message: 'All machines data retrieved successfully',
        data: machines,
        total: machines.length,
        filters: 'none'
      });
    }

    // Apply filters only if they are specified
    if (status && status !== 'all') {
      machines = machines.filter(machine => machine.status === status);
    }
    if (encryption && encryption !== 'all') {
      machines = machines.filter(machine => machine.encryption === (encryption === 'true'));
    }
    if (antivirus && antivirus !== 'all') {
      machines = machines.filter(machine => machine.antivirus === (antivirus === 'true'));
    }
    if (sleepSettings && sleepSettings !== 'all') {
      machines = machines.filter(machine => machine.sleepSettings === (sleepSettings === 'true'));
    }

    // Apply sorting 
    if (sortBy) {
      machines.sort((a, b) => {
        const aValue = a[sortBy];
        const bValue = b[sortBy];
        
        if (sortOrder === 'asc') {
          return aValue > bValue ? 1 : -1;
        } else {
          return aValue < bValue ? 1 : -1;
        }
      });
    }

   

    return res.status(200).json({
      success: true,
      message: 'Filtered machines data retrieved successfully',
      data: machines,
      total: machines.length,
      filters: req.query
    });

  } catch (error) {
    console.error('Error fetching machine data:', error);
    return res.status(500).json({ 
      success: false,
      message: 'Failed to retrieve machine data'
    });
  }
};

export { addMachineData, getMachineData };
