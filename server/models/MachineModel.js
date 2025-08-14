import mongoose from "mongoose";

const machineSchema = new mongoose.Schema({
  machineId: {
    type: String,
    required: true
  },
  encryption: {
    type: Boolean,
    required: true
  },
  osUpdate: {
    type: Object,
    required: true
  },
  antivirus: {
    type: Boolean,
    required: true
  },
  sleepSettings: {
    type: Boolean,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  status:{
    type:String,
    enum:['critical','healthy','warning'],
    default:'critical',
    required:true
  }
});


const Machine = mongoose.models.Machine || mongoose.model("Machine", machineSchema);

export default Machine;
