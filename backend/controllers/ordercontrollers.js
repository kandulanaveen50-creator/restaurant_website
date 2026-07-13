const Order = require("../models/Order");
const FoodItem = require("../models/Food");

exports.createOrder = async (req, res, next) => {
  try {
    const { items, total } = req.body;

    const orderItems = await Promise.all(
      items.map(async (item) => {
        const food = await FoodItem.findById(item.foodItem);
        return {
          foodItem: item.foodItem,
          name: food?.name || item.name,
          price: food?.price || item.price,
          quantity: item.quantity
        };
      })
    );

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      total,
      status: "Pending"
    });

    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};

exports.getOrders = async (req, res, next) => {
  try {
    if (req.user.role === "admin") {
      const orders = await Order.find()
        .populate("user", "name email")
        .populate("items.foodItem", "name price image");
      return res.json(orders);
    }

    const orders = await Order.find({ user: req.user.id }).populate(
      "items.foodItem",
      "name price image"
    );
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

exports.updateOrder = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      res.status(404);
      throw new Error("Order not found");
    }

    if (req.user.role !== "admin" && order.user.toString() !== req.user.id) {
      res.status(403);
      throw new Error("Not authorized to update this order");
    }

    order.status = status || order.status;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    next(error);
  }
};
