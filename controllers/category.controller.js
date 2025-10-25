const CategoryModel = require("../models/category.models");
class CategoryController {
    async add(req, res) {
        try {
            const { name } = req.body;
            if (!name) {
                return res.json({
                    statusCode: 400,
                    message: "please fill all the field",
                    data: {},
                });
            }
            let savedData = await CategoryModel.create(req.body);
            if (savedData) {
                return res.json({
                    statusCode: 201,
                    message: "Data is created successfully",
                    data: savedData,
                });
            } else {
                return res.json({
                    statusCode: 400,
                    message: "Data is failed to create",
                    data: {},
                });
            }
        } catch (error) {
            throw error;
        }
    }
    async list(req, res) {
        try {
            const category = await CategoryModel.aggregate([
                {
                  $match: {
                    $expr: {
                      $and: [
                        { $eq: ["$isDeleted", false] },
                        { $eq: ["$parentId", null] },
                      ],
                    },
                  },
                },
        
                {
                  $lookup: {
                    from: "categories",
                    let: {
                      p_Id: "$_id",
                    },
                    pipeline: [
                      {
                        $match: {
                          $expr: {
                            $and: [
                              {
                                $eq: ["$isDeleted", false],
                              },
                              {
                                $eq: ["$parentId", "$$p_Id"],
                              },
                            ],
                          },
                        },
                      },
        
                      {
                        $lookup: {
                          from: "categories",
                          let: {
                            p_Id: "$_id",
                          },
                          pipeline: [
                            {
                              $match: {
                                $expr: {
                                  $and: [
                                    {
                                      $eq: ["$isDeleted", false],
                                    },
                                    {
                                      $eq: ["$parentId", "$$p_Id"],
                                    },
                                  ],
                                },
                              },
                            },
                            {
                              $project: {
                                name: 1,
                                parentId: 1,
                              },
                            },
                          ],
                          as: "grandChildCategories",
                        },
                      },
        
                      {
                        $project: {
                          name: 1,
                          parentId: 1,
                          grandChildCategories: 1,
                        },
                      },
                    ],
                    as: "subCategories",
                  },
                },
                {
                  $project: {
                    categoryName: "$name",
                    totalSubcategory: {
                      $size: "$subCategories",
                    },
                    subcategoryDetails: {
                      $map: {
                        input: "$subCategories",
                        as: "sub",
                        in: {
                          name: "$$sub.name",
                          totalGrandChild: {
                            $size: "$$sub.grandChildCategories",
                          },
        
                          grandchildDetails: {
                            $map: {
                              input: "$$sub.grandChildCategories",
                              as: "grand",
                              in: {
                                name: "$$grand.name",
                              },
                            },
                          },
                        },
                      },
                    },
                  },
                },
              ]);
              if (category) {
                return res.status(200).json({
                  success: true,
                  categoryCount: category.length,
                  category,
                });
              }
        } catch (error) {
            throw error;
        }
    }
}
module.exports = new CategoryController();
