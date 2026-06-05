use('ecommerce');
//db.orders.find();
//db.orders.deleteOne({status:"Delivered"});

//db.orders.find({"items.price":{$gt:280}},{_id:0,customerName:1,"items.productName":1});
//db.products.aggregate([{$match:{category:"Electronics"}}]);
// db.products.aggregate([
//     {$match:{category:"Electronics"}},
//     {$group:{category:"Fruits"}},
//     {price:1,tags:1,name:1}]);
// db.products.aggregate([{$group:{_id:
//     "$category",totalAmount:{$sum:{$multiply:["$price","$stock"]}}}},
//     {$sort:{totalAmount:-1}}
// ]);
/*
db.products.aggregate([
  {
    $group: {
      _id: "$category",
      averageRating: { $avg: "$rating" },
      productCount: { $sum: 1 }
    }
  },
  {
    $sort: {
      averageRating: -1
    }
  },
  {
    $limit: 5
  }
]);
*/
db.products.aggregate([
    {$sort:{price:-1}},
    {$group:{
        _id:"$category",
        productName:{$first:"$name"},
        highestPrice:{$first:"$price"}
    }}
]);






