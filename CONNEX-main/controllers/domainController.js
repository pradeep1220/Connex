const Domain = require("../models/Domain");

exports.createDomain = async (req, res) => {
  const { name, description } = req.body;
  const domain = await Domain.create({ name, description });
  res.json(domain);
};

exports.getDomains = async (req, res) => {
  const domains = await Domain.find();
  res.json(domains);
};