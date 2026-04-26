const Connection = require("../models/Connection");

exports.sendRequest = async (req, res) => {
  const { receiver_id, domain_id } = req.body;

  const connection = await Connection.create({
    sender_id: req.user._id,
    receiver_id,
    domain_id
  });

  res.json(connection);
};

exports.updateStatus = async (req, res) => {
  const connection = await Connection.findById(req.params.id);
  connection.status = req.body.status;
  await connection.save();
  res.json(connection);
};