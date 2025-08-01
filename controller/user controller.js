var userCollection = require("../model/user model");
var bcrypt = require("bcrypt");
var postUser = async (req, res) => {
  try {
    const { username, email, age, pass, phonenum } = req.body;
    if (!username || !email || !phonenum || !pass) {
      return res.status(400).send({ message: "please fill the requirements!" });
    }
    const extistingmail = await userCollection.findOne({ email });
    if (extistingmail) {
      return res.status(400).send({ message: "email is already exiting...." });
    }

    const extistingphonenum = await userCollection.findOne({ phonenum });
    if (extistingphonenum) {
      return res.status(400).send({ message: "already exiting...." });
    }
    var hashedpass = await bcrypt.hash(pass, 2);
    const newD = await userCollection({
      username,
      age,
      email,
      pass: hashedpass,
      phonenum,
    });
    newD.save();
    res.status(201).send({ message: "data added sucessfully!!", data: newD });
  } catch (err) {
    res.status(500).send("Internal server error");
  }
};
var login = async (req, res) => {
  try {
    const { email, pass } = req.body;
    if (!email || !pass) {
      return res.status(400).send({ message: "please fill pass&email!" });
    }
    const extistingmail = await userCollection.findOne({ email });
    if (!extistingmail) {
      return res.status(400).send({ message: "The Mail not existed..." });
    }
    var compare = bcrypt.compareSync(pass, extistingmail.pass);

    if (!compare) {
      return res.status(400).send({ message: "invalid pass..." });
    }
    res.status(200).send({ data: extistingmail, message: "login sucessfully" });
  } catch (err) {
    res.status(500).send("Internal server error");
  }
};

var getAlldata = async (req, res) => {
  try {
    var allData = await userCollection.find();
    res.status(200).send({ Data: allData, message: "sucessfully fetched" });
  } catch (err) {
    res.status(500).send("internal server issuse");
  }
};
var getDataById = async (req, res) => {
  try {
    var { _id } = req.params;
    var getdata = await userCollection.findById({ _id });
    res.status(200).send({ Data: getdata, message: "data visible" });
  } catch (err) {
    res.status(500).send("internal server error");
  }
};
var updateById = async (req, res) => {
  try {
    var { _id } = req.params;
    var { username, age, pass, phonenum, email } = req.body;
    var updateData = await userCollection.findByIdAndupdate(
      { _id },
      { username, age, pass, phonenum, email }
    );
    res.status(200).send({ data: updateData, message: "updated!!!!!" });
  } catch (err) {
    res.status(500).send("internal server error");
  }
};
var deleteDataById = async (req, res) => {
  try {
    var { _id } = req.params;
    var deleteData = await userCollection.findByIdAnddelete({ _id });
    res.status(200).send({ data: deleteData, message: "deleted!!!" });
  } catch (err) {
    res.status(500).send("internal server error");
  }
};
module.exports = {
  postUser,
  getAlldata,
  getDataById,
  updateById,
  deleteDataById,
  login
};
