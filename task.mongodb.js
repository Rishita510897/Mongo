use('ecommerce');

//db.products.insertOne({"name":"Wireless Earbuds","price":59.99,"category":"Electronics","stock":100});

//db.products.find({category:"Electronics"}).sort({price:-1});
//db.products.countDocuments()
//db.orders.find({status:"Processing"},{_id:0,orderNumber:1,customerName:1,totalAmount:1})
//db.contacts.find({newsletterSubscribed:true,"address.state":"OR"},{_id:0,name:1,email:1})
//db.products.find({price:{$gte:50,$lte:150}}).sort({"ratings":-1}).limit(5)
//db.orders.find({"items.productName":"Coffee Maker"})
/*
db.contacts.insertMany([
    {    
    name: "Sophia Williams",
        email: "sophia.williams@example.com",
        phone: "555-0201",
        address: {
            street: "55 Lake Road",
            city: "Austin",
            state: "TX",
            zip: "78702"
        },
        preferredContactMethod: "email",
        newsletterSubscribed: true,
        createdAt: new Date()
    },
    {
        name: "Ryan Johnson",
        email: "ryan.johnson@example.com",
        phone: "555-0202",
        address: {
            street: "90 Hill Street",
            city: "Austin",
            state: "TX",
            zip: "78703"
        }}
    ])
    */
//db.contacts.find({"address.city":"Austin"})
// 8. db.products.find()
// 9. db.products.find({"tags":"chair"},{_id:0,name:1,price:1})
// 10.db.orders.find({totalAmount:{$gt:200}},{items:0})

/*
Question: Insert a new order for the product "Gaming Chair" for the contact "David Patel". Quantity: 1, totalPrice = product price × quantity.
const product=db.products.findOne({"name":"Gaming Chair"});
const contact=db.contacts.findOne({"name":"David Patel"});
db.orders.insertOne({
orderNumber:"ORD1005",
customerName:contact.name,
customerEmail:contact.email,
quantity:1,
price:product.price,
totalAmount:product.price*1
});
*/
//db.orders.find();
const product=db.products.findOne({name:"USB-C Charger"});
const a=db.orders.findOne({orderNumber:product_id});
if(a)
{
    db.products.updateOne({name:"vaishnavi"},{$inc:{price:200}})
}




