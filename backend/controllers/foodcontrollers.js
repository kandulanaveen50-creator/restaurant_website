const FoodItem = require("../models/Food");

exports.getFoods = async (req, res, next) => {
  try {
    const { search, category, minPrice, maxPrice, rating } = req.query;
    const query = {};

    if (search) {
      query.name = { $regex: search, $options: "i" };
    }
    if (category) {
      query.category = category;
    }
    if (rating) {
      query.rating = { $gte: Number(rating) };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const foods = await FoodItem.find(query).sort({ createdAt: -1 });
    res.json(foods);
  } catch (error) {
    next(error);
  }
};

exports.getFoodById = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id);
    if (!food) {
      res.status(404);
      throw new Error("Food item not found");
    }
    res.json(food);
  } catch (error) {
    next(error);
  }
};

exports.addFood = async (req, res, next) => {
  try {
    const food = await FoodItem.create(req.body);
    res.status(201).json(food);
  } catch (error) {
    next(error);
  }
};

exports.updateFood = async (req, res, next) => {
  try {
    const food = await FoodItem.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!food) {
      res.status(404);
      throw new Error("Food item not found");
    }
    res.json(food);
  } catch (error) {
    next(error);
  }
};

exports.deleteFood = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id);
    if (!food) {
      res.status(404);
      throw new Error("Food item not found");
    }
    await food.remove();
    res.json({ message: "Food item deleted" });
  } catch (error) {
    next(error);
  }
};
