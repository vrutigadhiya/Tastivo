import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

// Place Order
const placeOrder = async (req, res) => {
  try {
    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: req.body.amount,
      address: req.body.address,
      payment: true,
      status: "Food Processing",
    });

    await newOrder.save();

    await userModel.findByIdAndUpdate(req.body.userId, {
      cartData: {},
    });

    res.json({
      success: true,
      message: "Order Placed Successfully",
    });
  } catch (err) {
    console.log(err);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

// User Orders
const userOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({
      userId: req.body.userId,
    });

    res.json({
      success: true,
      data: orders,
    });
  } catch (err) {
    console.log(err);
    res.json({
      success: false,
      message: "Error",
    });
  }
};

export { placeOrder, userOrders };