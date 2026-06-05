use('ecommerce');
/*
db.products.find({"name":"Laptop"});
db.products.find({"price":{$gt:1000}});

db.products.find().sort({"price":-1}).limit(5);

db.products.find().sort({price:-1}).skip(2).limit(3);

db.contacts.find({"newsletterSubscribed":true}).pretty();


db.products.find(
  {
    category: "Electronics",
    price: {$gt:100}
  },
  {
    price:1
  },
  {
    stock:1
  }).skip(2).limit(5);

*/

db.orders.find({totalAmount:{$gt:200}},{_id:0,orderNumber:1,customerName:1,totalAmount:1})
.sort({orderDate:-1});