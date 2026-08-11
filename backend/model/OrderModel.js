const {model} = require("mongoose");

const {OrderSchema} = require("../schemas/OrderSchema");

const OrderModel = new model("Order", OrderSchema);  //holding is collection name

module.exports = {OrderModel};