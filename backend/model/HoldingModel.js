const {model} = require("mongoose");

const {HoldingSchema} = require("../schemas/HoldingSchema");

const HoldingModel = model("Holding", HoldingSchema);  //holding is collection name

module.exports = {HoldingModel};