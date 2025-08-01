var productCollection = require("../model/product model");
var postProduct = async (req, res) => {
  try {
    const { productname, description, price, exp_date, rating } = req.body;
    if (!productname || !price) {
      return res
        .status(400)
        .send({ message: "please fill the fields correctly!" });
    }

    const newData = await productCollection({
      productname,
      description,
      price,
      exp_date: new Date(exp_date),
      rating,
    });
    newData.save();
    res
      .status(201)
      .send({ message: "data added sucessfully!!", data: newData });
  } catch (err) {
    res.status(500).send("Internal server error");
  }
};

var getAllProduct = async (req, res) => {
  try {
    var allData = await productCollection.find();
    res.status(200).send({ Data: allData, message: "sucessfully fetched" });
  } catch (err) {
    res.status(500).send("internal server issuse");
  }
};
var getProductById = async (req, res) => {
  try {
    var { _id } = req.params;
    var getdata = await productCollection.findById({ _id });
    res.status(200).send({ Data: getdata, message: "data visible" });
  } catch (err) {
    res.status(500).send("internal server error");
  }
};
var updateProductById = async (req, res) => {
  try {
    var { _id } = req.params;
    var { productname, description, price, exp_date, rating } = req.body;
    var updateData = await productCollection.findByIdAndUpdate(
      { _id },
      { productname, description, price, exp_date, rating }
    );
    res.status(200).send({ data: updateData, message: "updated!!!!!" });
  } catch (err) {
    res.status(500).send("internal server error");
  }
};
var deleteProductById = async (req, res) => {
  try {
    var { _id } = req.params;
    var deleteData = await productCollection.findByIdAndDelete({ _id });
    res.status(200).send({ data: deleteData, message: "deleted!!!" });
  } catch (err) {
    res.status(500).send("internal server error");
  }
};
module.exports = {
  postProduct,
  getAllProduct,
  getProductById,
  updateProductById,
  deleteProductById,
};
