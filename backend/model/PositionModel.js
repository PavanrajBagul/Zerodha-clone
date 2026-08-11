const {model} = require("mongoose");

const {PositionSchema} = require("../schemas/PositionSchema");

const PositionModel = new model("Position", PositionSchema);  //holding is collection name

module.exports = {PositionModel};