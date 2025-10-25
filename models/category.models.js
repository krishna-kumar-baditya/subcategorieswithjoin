const mongoose = require('mongoose')

const CategorySchema = new mongoose.Schema({
    name : {type : String , required : true},
    parentId : {
        type: mongoose.Schema.Types.ObjectId,
      ref:"category",
      default:null,
    },
    isDeleted : {type : Boolean,default : false}
},{
    versionKey : false,
    timestamps : true
})
const CategoryModel = new mongoose.model("category",CategorySchema)
module.exports = CategoryModel