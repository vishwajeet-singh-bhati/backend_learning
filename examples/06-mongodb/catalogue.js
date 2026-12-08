const demo=db.getSiblingDB('backend_course_demo');
demo.products.createIndex({sku:1},{unique:true});
demo.products.updateOne({sku:'A1'},{$set:{name:'Laptop',attributes:{ramGB:16},pricePaise:5000000}},{upsert:true});
demo.products.updateOne({sku:'B1'},{$set:{name:'Notebook',attributes:{pages:100},pricePaise:15000}},{upsert:true});
printjson(demo.products.find({'attributes.ramGB':{$gte:8}}).toArray());
printjson(demo.products.aggregate([{$group:{_id:null,total:{$sum:'$pricePaise'}}}]).toArray());
